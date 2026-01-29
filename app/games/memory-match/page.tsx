"use client"

import { useState, useEffect } from "react"
import { GameLayout } from "@/components/game-layout"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ConfettiCelebration } from "@/components/confetti-celebration"
import { Label } from "@/components/ui/label"
import { Minus, Plus } from "lucide-react"

interface MemoryCard {
  id: number
  symbol: string
  isFlipped: boolean
  isMatched: boolean
}

const symbols = ["🎮", "🎯", "🎨", "🎭", "🎪", "🎸", "🎺", "🎲", "🎹", "🎬", "🎤", "🎧", "🎼", "🎵", "🎶", "🎻", "🥁", "🎰"]

export default function MemoryMatchPage() {
  const [cards, setCards] = useState<MemoryCard[]>([])
  const [flippedCards, setFlippedCards] = useState<number[]>([])
  const [moves, setMoves] = useState(0)
  const [winner, setWinner] = useState<string | null>(null)
  const [showCelebration, setShowCelebration] = useState(false)
  const [rows, setRows] = useState(4)
  const [cols, setCols] = useState(4)
  
  // Multiplayer State
  const [currentPlayer, setCurrentPlayer] = useState<"Player 1" | "Player 2">("Player 1")
  const [scores, setScores] = useState({ "Player 1": 0, "Player 2": 0 })

  useEffect(() => {
    startNewGame()
  }, [rows, cols])

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      const num = parseInt(e.key)
      if (num >= 1 && num <= cards.length) {
        handleCardClick(num - 1)
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [cards, flippedCards, winner, currentPlayer])

  useEffect(() => {
    if (flippedCards.length === 2) {
      const [first, second] = flippedCards
      const firstCard = cards.find((c) => c.id === first)
      const secondCard = cards.find((c) => c.id === second)

      setMoves((m) => m + 1)

      if (firstCard?.symbol === secondCard?.symbol) {
        // Match found
        setTimeout(() => {
          setCards((prevCards) =>
            prevCards.map((card) =>
              card.id === first || card.id === second ? { ...card, isMatched: true } : card
            )
          )
          setFlippedCards([])
          
          // Increment score for current player and keep turn
          setScores(prev => ({ ...prev, [currentPlayer]: prev[currentPlayer] + 1 }))
          
          checkWinner()
        }, 1000)
      } else {
        // No match
        setTimeout(() => {
          setCards((prevCards) =>
            prevCards.map((card) =>
              card.id === first || card.id === second ? { ...card, isFlipped: false } : card
            )
          )
          setFlippedCards([])
          
          // Switch turn
          setCurrentPlayer(prev => prev === "Player 1" ? "Player 2" : "Player 1")
        }, 1000)
      }
    }
  }, [flippedCards])

  const checkWinner = () => {
    setTimeout(() => {
      setCards((prevCards) => {
        if (prevCards.every((card) => card.isMatched)) {
            // Determine winner based on scores
            setScores(currentScores => {
                if (currentScores["Player 1"] > currentScores["Player 2"]) {
                    setWinner("Player 1")
                } else if (currentScores["Player 2"] > currentScores["Player 1"]) {
                    setWinner("Player 2")
                } else {
                    setWinner("Draw")
                }
                return currentScores
            })
          setShowCelebration(true)
          setTimeout(() => setShowCelebration(false), 3000)
        }
        return prevCards
      })
    }, 1100)
  }

  const startNewGame = () => {
    const totalPairs = (rows * cols) / 2
    const selectedSymbols = symbols.slice(0, totalPairs)
    const shuffled = [...selectedSymbols, ...selectedSymbols]
      .sort(() => Math.random() - 0.5)
      .map((symbol, index) => ({
        id: index,
        symbol,
        isFlipped: false,
        isMatched: false,
      }))
    setCards(shuffled)
    setFlippedCards([])
    setMoves(0)
    setWinner(null)
    setShowCelebration(false)
    setCurrentPlayer("Player 1")
    setScores({ "Player 1": 0, "Player 2": 0 })
  }

  const updateRows = (delta: number) => {
    const newRows = Math.max(3, Math.min(6, rows + delta))
    const newTotal = newRows * cols
    if (newTotal % 2 === 0 && newTotal / 2 <= symbols.length) {
      setRows(newRows)
    }
  }

  const updateCols = (delta: number) => {
    const newCols = Math.max(3, Math.min(6, cols + delta))
    const newTotal = rows * newCols
    if (newTotal % 2 === 0 && newTotal / 2 <= symbols.length) {
      setCols(newCols)
    }
  }

  const handleCardClick = (id: number) => {
    if (flippedCards.length >= 2 || winner) return

    const card = cards.find((c) => c.id === id)
    if (!card || card.isFlipped || card.isMatched) return

    setCards((prevCards) =>
      prevCards.map((c) => (c.id === id ? { ...c, isFlipped: true } : c))
    )
    setFlippedCards((prev) => [...prev, id])
  }

  return (
    <GameLayout
      title="Memory Match"
      currentPlayer={currentPlayer}
      playerColor={currentPlayer === "Player 1" ? "red" : "blue"}
      winner={winner}
      onReset={startNewGame}
      onNewGame={startNewGame}
    >
      {showCelebration && <ConfettiCelebration />}
      <div className="h-full w-full max-w-5xl mx-auto flex flex-col justify-between gap-2 p-2 overflow-hidden">
        {/* Controls and Stats Row */}
        <div className="shrink-0 flex flex-col md:flex-row gap-2 justify-between items-center bg-card/40 backdrop-blur-xl border border-border/50 p-2 rounded-xl">
            {/* Grid Controls */}
            <div className="flex items-center gap-4 md:gap-8">
                <div className="flex items-center gap-2">
                <Label className="text-xs md:text-sm font-bold text-muted-foreground">Rows</Label>
                <div className="flex items-center gap-1">
                    <Button
                    onClick={() => updateRows(-1)}
                    disabled={rows <= 3 || !!winner || moves > 0}
                    size="sm"
                    variant="outline"
                    className="h-6 w-6 md:h-8 md:w-8 border-2 border-primary/50 hover:bg-primary/20 p-0"
                    >
                    <Minus className="h-3 w-3" />
                    </Button>
                    <span className="text-lg md:text-xl font-black text-primary w-6 text-center">{rows}</span>
                    <Button
                    onClick={() => updateRows(1)}
                    disabled={rows >= 6 || !!winner || moves > 0 || (rows + 1) * cols > symbols.length * 2}
                    size="sm"
                    variant="outline"
                    className="h-6 w-6 md:h-8 md:w-8 border-2 border-primary/50 hover:bg-primary/20 p-0"
                    >
                    <Plus className="h-3 w-3" />
                    </Button>
                </div>
                </div>

                <div className="flex items-center gap-2">
                <Label className="text-xs md:text-sm font-bold text-muted-foreground">Cols</Label>
                <div className="flex items-center gap-1">
                    <Button
                    onClick={() => updateCols(-1)}
                    disabled={cols <= 3 || !!winner || moves > 0}
                    size="sm"
                    variant="outline"
                    className="h-6 w-6 md:h-8 md:w-8 border-2 border-secondary/50 hover:bg-secondary/20 p-0"
                    >
                    <Minus className="h-3 w-3" />
                    </Button>
                    <span className="text-lg md:text-xl font-black text-secondary w-6 text-center">{cols}</span>
                    <Button
                    onClick={() => updateCols(1)}
                    disabled={cols >= 6 || !!winner || moves > 0 || rows * (cols + 1) > symbols.length * 2}
                    size="sm"
                    variant="outline"
                    className="h-6 w-6 md:h-8 md:w-8 border-2 border-secondary/50 hover:bg-secondary/20 p-0"
                    >
                    <Plus className="h-3 w-3" />
                    </Button>
                </div>
                </div>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6 md:gap-12 text-center border-t md:border-t-0 md:border-l border-border/50 pt-1 md:pt-0 md:pl-4 w-full md:w-auto justify-center">
                <div className={`transition-opacity duration-300 ${currentPlayer === "Player 1" ? "opacity-100 scale-110" : "opacity-60"}`}>
                    <p className="text-[10px] text-destructive uppercase tracking-wider font-bold">Player 1</p>
                    <p className="text-xl md:text-3xl font-black text-destructive">{scores["Player 1"]}</p>
                </div>
                <div className={`transition-opacity duration-300 ${currentPlayer === "Player 2" ? "opacity-100 scale-110" : "opacity-60"}`}>
                    <p className="text-[10px] text-secondary uppercase tracking-wider font-bold">Player 2</p>
                    <p className="text-xl md:text-3xl font-black text-secondary">{scores["Player 2"]}</p>
                </div>
            </div>
        </div>

        {/* Cards Grid */}
        <div className="flex-1 min-h-0 flex items-center justify-center w-full">
            <div 
                className={`grid gap-2 w-full h-full max-w-full max-h-full aspect-square md:aspect-auto place-content-center`} 
                style={{ 
                    gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
                    gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`
                }}
            >
            {cards.map((card) => (
                <Button
                key={card.id}
                onClick={() => handleCardClick(card.id)}
                disabled={card.isFlipped || card.isMatched || flippedCards.length >= 2 || !!winner}
                className={`
                    w-full h-full text-2xl md:text-5xl relative p-0
                    backdrop-blur-xl border-2 md:border-4 transition-all duration-500
                    ${
                    card.isMatched
                        ? "bg-primary/40 border-primary text-foreground scale-95 opacity-70 animate-bounce-in"
                        : card.isFlipped
                        ? currentPlayer === "Player 1" 
                            ? "bg-destructive/40 border-destructive text-foreground animate-bounce-in" 
                            : "bg-secondary/40 border-secondary text-foreground animate-bounce-in"
                        : "bg-card/60 border-border/50 hover:border-primary/50 hover:bg-card/80 text-transparent"
                    }
                    ${!card.isFlipped && !card.isMatched && !winner ? "cursor-pointer hover:scale-105 hover:shadow-xl hover:shadow-primary/30" : "cursor-not-allowed"}
                    shadow-lg
                `}
                >
                <span className="absolute top-1 left-1 text-[8px] md:text-[10px] font-bold text-foreground/40">
                    #{card.id + 1}
                </span>
                {card.isFlipped || card.isMatched ? card.symbol : "?"}
                </Button>
            ))}
            </div>
        </div>
      </div>
    </GameLayout>
  )
}
