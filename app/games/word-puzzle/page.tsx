"use client"

import React from "react"

import { useState, useEffect } from "react"
import { GameLayout } from "@/components/game-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { ConfettiCelebration } from "@/components/confetti-celebration"

const words = [
  "EDUCATION",
  "LEARNING",
  "CLASSROOM",
  "TEACHER",
  "STUDENT",
  "KNOWLEDGE",
  "CREATIVE",
  "THINKING",
]

export default function WordPuzzlePage() {
  const [targetWord, setTargetWord] = useState("")
  const [shuffledLetters, setShuffledLetters] = useState<string[]>([])
  const [currentGuess, setCurrentGuess] = useState("")
  const [guesses, setGuesses] = useState<string[]>([])
  const [winner, setWinner] = useState<string | null>(null)
  const [showCelebration, setShowCelebration] = useState(false)

  useEffect(() => {
    startNewGame()
  }, [])

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      const num = parseInt(e.key)
      if (num >= 1 && num <= shuffledLetters.length) {
        addLetter(shuffledLetters[num - 1])
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [shuffledLetters, currentGuess, winner])

  const startNewGame = () => {
    const word = words[Math.floor(Math.random() * words.length)]
    setTargetWord(word)
    setShuffledLetters(word.split("").sort(() => Math.random() - 0.5))
    setCurrentGuess("")
    setGuesses([])
    setWinner(null)
    setShowCelebration(false)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const guess = currentGuess.toUpperCase()

    if (guess.length !== targetWord.length) {
      return
    }

    setGuesses([...guesses, guess])

    if (guess === targetWord) {
      setWinner(`Solved in ${guesses.length + 1} ${guesses.length === 0 ? "try" : "tries"}!`)
      setShowCelebration(true)
      setTimeout(() => setShowCelebration(false), 3000)
    }

    setCurrentGuess("")
  }

  const addLetter = (letter: string) => {
    if (currentGuess.length < targetWord.length) {
      setCurrentGuess(currentGuess + letter)
    }
  }

  const removeLetter = () => {
    setCurrentGuess(currentGuess.slice(0, -1))
  }

  return (
    <GameLayout
      title="Word Builder"
      winner={winner}
      onReset={startNewGame}
      onNewGame={startNewGame}
    >
      {showCelebration && <ConfettiCelebration />}
      <div className="w-full max-w-3xl mx-auto space-y-8">
        {/* Instructions */}
        <Card className="backdrop-blur-xl bg-card/60 border-2 border-border/50 p-6 text-center animate-bounce-in">
          <p className="text-lg text-muted-foreground">
            Unscramble the letters to form a word with <span className="text-primary font-bold text-2xl">{targetWord.length} letters</span>
          </p>
        </Card>

        {/* Letter tiles */}
        <div className="flex flex-wrap gap-4 justify-center">
          {shuffledLetters.map((letter, index) => (
            <Button
              key={index}
              onClick={() => addLetter(letter)}
              disabled={!!winner}
              className="h-24 w-24 text-5xl font-black bg-gradient-to-br from-primary/30 to-secondary/30 hover:from-primary/50 hover:to-secondary/50 hover:scale-110 border-4 border-primary/60 backdrop-blur-xl text-foreground shadow-2xl transition-all duration-300 relative group"
            >
              <span className="absolute top-1 left-2 text-sm md:text-base text-foreground/50 font-bold">#{index + 1}</span>
              {letter}
            </Button>
          ))}
        </div>

        {/* Current guess */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Input
              value={currentGuess}
              onChange={(e) => setCurrentGuess(e.target.value.toUpperCase())}
              placeholder="Type your answer..."
              disabled={!!winner}
              maxLength={targetWord.length}
              className="h-32 text-center !text-7xl font-black tracking-widest uppercase bg-input/50 backdrop-blur-xl border-4 border-border/50 focus:border-primary/50 focus:shadow-2xl focus:shadow-primary/30 text-foreground transition-all duration-300"
              style={{ fontSize: '4.5rem' }}
            />
          </div>
          <div className="flex gap-4 justify-center">
            <Button
              type="button"
              onClick={removeLetter}
              disabled={!!winner || currentGuess.length === 0}
              variant="outline"
              size="lg"
              className="border-2 border-border/50 hover:border-destructive/50 hover:scale-105 bg-muted/30 text-foreground text-lg font-bold transition-all duration-300"
            >
              Remove Letter
            </Button>
            <Button
              type="submit"
              disabled={!!winner || currentGuess.length !== targetWord.length}
              size="lg"
              className="bg-primary hover:bg-primary/90 hover:scale-105 text-primary-foreground shadow-2xl shadow-primary/40 text-lg font-bold transition-all duration-300"
            >
              Submit Answer
            </Button>
          </div>
        </form>

        {/* Previous guesses */}
        {guesses.length > 0 && (
          <Card className="backdrop-blur-xl bg-card/60 border-2 border-border/50 p-6">
            <h3 className="text-lg font-semibold mb-4 text-foreground">Previous Attempts:</h3>
            <div className="space-y-2">
              {guesses.map((guess, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg text-center text-2xl font-bold tracking-widest ${
                    guess === targetWord
                      ? "bg-primary/20 text-primary border-2 border-primary"
                      : "bg-muted/50 text-muted-foreground border-2 border-border/30"
                  }`}
                >
                  {guess}
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </GameLayout>
  )
}
