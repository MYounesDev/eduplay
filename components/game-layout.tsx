"use client"

import React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { ArrowLeft, Maximize, RotateCcw, Users, Trophy, Play } from "lucide-react"

interface GameLayoutProps {
  title: string
  currentPlayer?: string
  playerColor?: "red" | "blue" | "purple" | "cyan"
  onReset: () => void
  onNewGame?: () => void
  children: React.ReactNode
  winner?: string | null
}

export function GameLayout({ title, currentPlayer, playerColor = "purple", onReset, onNewGame, children, winner }: GameLayoutProps) {
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
    } else {
      document.exitFullscreen()
    }
  }

  return (
    <div className="h-screen w-screen bg-background flex flex-col md:flex-row overflow-hidden fixed inset-0">
      {/* Main Game Area */}
      <main className="flex-1 relative flex flex-col bg-muted/10 min-h-0">
        <div className="absolute top-4 left-4 z-10 md:hidden">
            <Link href="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="h-4 w-4" /> Back
              </Button>
            </Link>
        </div>
        
        <div className="flex-1 flex items-center justify-center">
          <div className="h-full w-full max-w-4xl mx-auto flex items-center justify-center overflow-hidden">
            {children}
          </div>
        </div>
      </main>

      {/* Sidebar Controls */}
      <aside className="w-full md:w-80 lg:w-96 bg-card border-l border-border/50 flex flex-col shadow-xl z-20 h-auto md:h-full min-h-0">
        {/* Header Section */}
        <div className="p-4 md:p-6 space-y-4 md:space-y-6">
          <div className="flex items-center justify-between">
            <Link href="/">
              <Button variant="ghost" size="sm" className="hidden md:flex gap-2 text-muted-foreground hover:text-foreground">
                <ArrowLeft className="h-4 w-4" /> Back
              </Button>
            </Link>
            <Button variant="ghost" size="icon" onClick={toggleFullscreen} title="Toggle Fullscreen">
              <Maximize className="h-4 w-4" />
            </Button>
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground line-clamp-1">{title}</h1>
            <p className="text-xs md:text-sm text-muted-foreground">Classroom Mode</p>
          </div>
        </div>

        <Separator />

        {/* Status Section */}
        <div className="flex-1 p-4 md:p-6 flex flex-col justify-center space-y-4 md:space-y-6 min-h-0 overflow-y-auto">
            {winner ? (
                <Card className="bg-primary/5 border-primary/20 p-4 md:p-6 text-center space-y-3 md:space-y-4 animate-in fade-in zoom-in duration-300">
                    <Trophy className="w-10 h-10 md:w-12 md:h-12 mx-auto text-yellow-500 animate-bounce" />
                    <div>
                        <h3 className="text-sm md:text-lg font-medium text-muted-foreground">Winner</h3>
                        <p className="text-2xl md:text-3xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                             {winner === "Draw" ? "It's a Draw!" : `${winner} Wins!`}
                        </p>
                    </div>
                </Card>
            ) : currentPlayer ? (
                <Card className="p-4 md:p-6 space-y-3 md:space-y-4 border-2 border-border/50 shadow-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <Play className="w-3 h-3 md:w-4 md:h-4" />
                        <span className="text-[10px] md:text-sm font-medium uppercase tracking-wider">Current Turn</span>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        <div
                            className={`
                                w-3 h-10 md:w-4 md:h-12 rounded-full
                                ${
                                    playerColor === "red"
                                    ? "bg-destructive shadow-[0_0_15px_rgba(239,68,68,0.5)]"
                                    : playerColor === "blue"
                                    ? "bg-secondary shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                                    : "bg-primary shadow-[0_0_15px_rgba(168,85,247,0.5)]"
                                }
                            `}
                        />
                        <div>
                             <p 
                                className={`
                                    text-3xl md:text-4xl font-black tracking-tight uppercase
                                    ${
                                        playerColor === "red"
                                        ? "text-destructive"
                                        : playerColor === "blue"
                                        ? "text-secondary"
                                        : "text-primary"
                                    }
                                `}
                             >
                                {currentPlayer}
                             </p>
                        </div>
                    </div>
                </Card>
            ) : null}
        </div>

        <Separator />

        {/* Actions Footer */}
        <div className="p-4 md:p-6 space-y-2 md:space-y-3 bg-muted/5">
            <Button 
                onClick={onReset} 
                variant="outline" 
                size="lg" 
                className="w-full gap-2 font-semibold hover:bg-background text-sm md:text-base h-11 md:h-12"
            >
                <RotateCcw className="w-4 h-4" />
                Reset Board
            </Button>
            
            {onNewGame && (
                <Button 
                    onClick={onNewGame} 
                    size="lg" 
                    className="w-full gap-2 font-semibold shadow-lg shadow-primary/20 text-sm md:text-base h-11 md:h-12"
                >
                    <Users className="w-4 h-4" />
                    New Opponents
                </Button>
            )}
        </div>
      </aside>
    </div>
  )
}
