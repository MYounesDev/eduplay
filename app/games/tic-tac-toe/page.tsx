"use client"

import { useState, useEffect } from "react"
import { GameLayout } from "@/components/game-layout"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { ConfettiCelebration } from "@/components/confetti-celebration"

type Player = "X" | "O"
type Board = (Player | null)[]
type MoveHistory = { player: Player; index: number }[]

export default function TicTacToePage() {
  const [board, setBoard] = useState<Board>(Array(9).fill(null))
  const [currentPlayer, setCurrentPlayer] = useState<Player>("X")
  const [winner, setWinner] = useState<string | null>(null)
  const [infiniteMode, setInfiniteMode] = useState(false)
  const [moveHistory, setMoveHistory] = useState<MoveHistory>([])
  const [showCelebration, setShowCelebration] = useState(false)

  const checkWinner = (squares: Board): Player | "Draw" | null => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ]

    for (const [a, b, c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a]
      }
    }

    if (squares.every((square) => square !== null)) {
      return "Draw"
    }

    return null
  }

  const handleClick = (index: number) => {
    if (board[index] || winner) return

    const newBoard = [...board]
    newBoard[index] = currentPlayer
    
    let newMoveHistory = [...moveHistory, { player: currentPlayer, index }]
    
    // Infinite mode: remove oldest move after 4th move per player
    if (infiniteMode) {
      const playerMoves = newMoveHistory.filter(m => m.player === currentPlayer)
      if (playerMoves.length > 3) {
        const oldestMove = playerMoves[0]
        newBoard[oldestMove.index] = null
        newMoveHistory = newMoveHistory.filter(m => m !== oldestMove)
      }
    }
    
    setBoard(newBoard)
    setMoveHistory(newMoveHistory)

    const gameWinner = checkWinner(newBoard)
    if (gameWinner) {
      setWinner(gameWinner === "Draw" ? "Draw" : `Player ${gameWinner}`)
      setShowCelebration(true)
      setTimeout(() => setShowCelebration(false), 3000)
    } else {
      setCurrentPlayer(currentPlayer === "X" ? "O" : "X")
    }
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setCurrentPlayer("X")
    setWinner(null)
    setMoveHistory([])
    setShowCelebration(false)
  }

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      const num = parseInt(e.key)
      if (num >= 1 && num <= 9) {
        handleClick(num - 1)
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [board, winner])

  return (
    <GameLayout
      title="Tic-Tac-Toe"
      currentPlayer={`Player ${currentPlayer}`}
      playerColor={currentPlayer === "X" ? "red" : "blue"}
      winner={winner}
      onReset={resetGame}
      onNewGame={resetGame}
    >
      {showCelebration && <ConfettiCelebration />}
      <div className="h-full w-full max-w-[min(100%,70vh)] flex flex-col items-center justify-center gap-4 md:gap-6 overflow-hidden">
        {/* Infinite Mode Toggle */}
        <div className="flex items-center justify-center gap-3 md:gap-4 backdrop-blur-xl bg-card/60 border-2 border-border/50 p-3 md:p-4 rounded-xl w-full shrink-0">
          <Switch
            id="infinite-mode"
            checked={infiniteMode}
            onCheckedChange={setInfiniteMode}
            disabled={!!winner || moveHistory.length > 0}
          />
          <div className="flex flex-col">
            <Label htmlFor="infinite-mode" className="text-sm md:text-base font-bold cursor-pointer">
              Infinite Mode {infiniteMode && '(Active)'}
            </Label>
            <span className="text-[10px] md:text-xs text-muted-foreground line-clamp-1">
              {infiniteMode ? 'Oldest piece disappears!' : 'Enable before starting'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 md:gap-4 w-full aspect-square max-h-[calc(100%-100px)]">
          {board.map((cell, index) => (
            <Button
              key={index}
              onClick={() => handleClick(index)}
              className={`
                aspect-square h-full w-full text-4xl md:text-6xl lg:text-7xl font-black relative
                backdrop-blur-xl border-2 md:border-4 transition-all duration-300
                ${
                  cell === "X"
                    ? "bg-destructive/30 border-destructive text-destructive hover:bg-destructive/40 animate-bounce-in"
                    : cell === "O"
                      ? "bg-secondary/30 border-secondary text-secondary hover:bg-secondary/40 animate-bounce-in"
                      : "bg-card/60 border-border/50 hover:border-primary/50 hover:bg-card/80 hover:scale-[1.02] text-transparent"
                }
                ${!cell && !winner ? "cursor-pointer hover:shadow-xl hover:shadow-primary/20" : "cursor-not-allowed"}
                shadow-lg group
              `}
              disabled={!!cell || !!winner}
            >
              <span className="absolute top-1 right-1 text-[8px] md:text-xs font-bold text-muted-foreground/40 group-hover:text-primary/60 transition-colors">
                #{index + 1}
              </span>
              {cell}
              {!cell && !winner && (
                <span className="absolute inset-0 flex items-center justify-center text-primary/10 text-3xl md:text-5xl opacity-0 group-hover:opacity-100 transition-opacity">
                  +
                </span>
              )}
            </Button>
          ))}
        </div>
      </div>
    </GameLayout>
  )
}
