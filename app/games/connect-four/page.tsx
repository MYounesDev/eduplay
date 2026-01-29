"use client"

import { useState, useEffect } from "react"
import { GameLayout } from "@/components/game-layout"
import { Button } from "@/components/ui/button"
import { ConfettiCelebration } from "@/components/confetti-celebration"

type Player = "Red" | "Blue"
type Board = (Player | null)[][]

const ROWS = 6
const COLS = 7

export default function ConnectFourPage() {
  const [board, setBoard] = useState<Board>(
    Array(ROWS)
      .fill(null)
      .map(() => Array(COLS).fill(null))
  )
  const [currentPlayer, setCurrentPlayer] = useState<Player>("Red")
  const [winner, setWinner] = useState<string | null>(null)
  const [showCelebration, setShowCelebration] = useState(false)
  const [lastDroppedCell, setLastDroppedCell] = useState<{row: number, col: number} | null>(null)

  const checkWinner = (board: Board, row: number, col: number, player: Player): boolean => {
    // Check horizontal
    let count = 0
    for (let c = 0; c < COLS; c++) {
      if (board[row][c] === player) {
        count++
        if (count === 4) return true
      } else {
        count = 0
      }
    }

    // Check vertical
    count = 0
    for (let r = 0; r < ROWS; r++) {
      if (board[r][col] === player) {
        count++
        if (count === 4) return true
      } else {
        count = 0
      }
    }

    // Check diagonal (down-right)
    count = 0
    const startRow1 = row - Math.min(row, col)
    const startCol1 = col - Math.min(row, col)
    for (let i = 0; startRow1 + i < ROWS && startCol1 + i < COLS; i++) {
      if (board[startRow1 + i][startCol1 + i] === player) {
        count++
        if (count === 4) return true
      } else {
        count = 0
      }
    }

    // Check diagonal (down-left)
    count = 0
    const startRow2 = row - Math.min(row, COLS - 1 - col)
    const startCol2 = col + Math.min(row, COLS - 1 - col)
    for (let i = 0; startRow2 + i < ROWS && startCol2 - i >= 0; i++) {
      if (board[startRow2 + i][startCol2 - i] === player) {
        count++
        if (count === 4) return true
      } else {
        count = 0
      }
    }

    return false
  }

  const handleDrop = (col: number) => {
    if (winner) return

    // Find the lowest empty row in this column
    let row = -1
    for (let r = ROWS - 1; r >= 0; r--) {
      if (!board[r][col]) {
        row = r
        break
      }
    }

    if (row === -1) return // Column is full

    const newBoard = board.map((row) => [...row])
    newBoard[row][col] = currentPlayer

    setBoard(newBoard)
    setLastDroppedCell({ row, col })

    if (checkWinner(newBoard, row, col, currentPlayer)) {
      setWinner(`Player ${currentPlayer}`)
      setShowCelebration(true)
      setTimeout(() => setShowCelebration(false), 3000)
    } else if (newBoard.every((row) => row.every((cell) => cell !== null))) {
      setWinner("Draw")
    } else {
      setCurrentPlayer(currentPlayer === "Red" ? "Blue" : "Red")
    }
  }

  const resetGame = () => {
    setBoard(
      Array(ROWS)
        .fill(null)
        .map(() => Array(COLS).fill(null))
    )
    setCurrentPlayer("Red")
    setWinner(null)
    setShowCelebration(false)
    setLastDroppedCell(null)
  }

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      const num = parseInt(e.key)
      if (num >= 1 && num <= COLS) {
        handleDrop(num - 1)
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [board, winner])

  return (
    <GameLayout
      title="Connect Four"
      currentPlayer={`Player ${currentPlayer}`}
      playerColor={currentPlayer === "Red" ? "red" : "blue"}
      winner={winner}
      onReset={resetGame}
      onNewGame={resetGame}
    >
      {showCelebration && <ConfettiCelebration />}
      <div className="h-full w-full flex items-center justify-center p-2 overflow-hidden">
        {/* Main Game Container - Width is limited by Height to stay on screen */}
        <div className="h-full max-h-full aspect-[7/7.5] flex flex-col gap-3 md:gap-4">
            
            {/* Drop buttons - Directly aligned with columns */}
            <div className="grid grid-cols-7 gap-2 md:gap-3 shrink-0 px-2 md:px-4">
                {Array.from({ length: COLS }).map((_, col) => (
                    <Button
                    key={col}
                    onClick={() => handleDrop(col)}
                    disabled={!!winner || board[0][col] !== null}
                    className="aspect-square h-auto w-full bg-primary/20 hover:bg-primary/40 hover:scale-110 border-2 md:border-4 border-primary/50 text-primary-foreground font-black backdrop-blur-xl transition-all duration-300 relative group hover:shadow-2xl hover:shadow-primary/40 flex flex-col items-center justify-center p-0"
                    >
                        <span className="text-[8px] md:text-xs absolute top-1 left-1 md:left-2 text-primary-foreground/60">#{col + 1}</span>
                        <span className="text-xl md:text-3xl">↓</span>
                    </Button>
                ))}
            </div>

            {/* Board */}
            <div className="flex-1 min-h-0 backdrop-blur-xl bg-card/60 p-2 md:p-4 rounded-xl md:rounded-3xl border-4 border-border/50 shadow-2xl relative">
                <div className="w-full h-full grid grid-rows-6 gap-2 md:gap-3">
                    {board.map((row, rowIndex) => (
                        <div key={rowIndex} className="grid grid-cols-7 gap-2 md:gap-3 h-full">
                        {row.map((cell, colIndex) => {
                            const isLastDropped = lastDroppedCell?.row === rowIndex && lastDroppedCell?.col === colIndex
                            return (
                                <div key={colIndex} className="w-full h-full flex items-center justify-center">
                                    <div
                                        className={`
                                        aspect-square h-full rounded-full border-2 md:border-4 transition-all duration-500
                                        ${
                                            cell === "Red"
                                            ? "bg-destructive border-destructive shadow-lg shadow-destructive/60 animate-bounce-in"
                                            : cell === "Blue"
                                                ? "bg-blue-500 border-blue-500 shadow-lg shadow-blue-500/60 animate-bounce-in"
                                                : "bg-background/40 border-border/30"
                                        }
                                        ${isLastDropped ? "animate-pulse-glow" : ""}
                                        `}
                                    />
                                </div>
                            )
                        })}
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </GameLayout>
  )
}
