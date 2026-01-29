import { Header } from "@/components/header"
import { GameCard } from "@/components/game-card"
import { Brain, Hash, MessageSquare, Zap } from "lucide-react"

const games = [
  {
    id: "tic-tac-toe",
    title: "Tic-Tac-Toe",
    category: "Logic",
    image: "/games/tic-tac-toe.jpg",
    players: "2 Players",
    description: "Classic strategy game perfect for quick thinking and pattern recognition. Students compete to get three in a row on a 3x3 grid.",
  },
  {
    id: "connect-four",
    title: "Connect Four",
    category: "Strategy",
    image: "/games/connect-four.jpg",
    players: "2 Players",
    description: "Drop colored discs into a vertical grid and be the first to connect four pieces horizontally, vertically, or diagonally.",
  },
  {
    id: "word-puzzle",
    title: "Word Builder",
    category: "Word Games",
    image: "/games/word-puzzle.jpg",
    players: "2-4 Players",
    description: "Create words from letter tiles to score points. Perfect for vocabulary building and spelling practice in a competitive format.",
  },
  {
    id: "memory-match",
    title: "Memory Match",
    category: "Speed",
    image: "/games/memory-match.jpg",
    players: "2-4 Players",
    description: "Flip cards to find matching pairs. Train memory skills and concentration while competing against classmates.",
  },
]

export default function HomePage() {
  return (
    <div className="h-screen bg-background font-sans antialiased flex flex-col overflow-hidden fixed inset-0">
      <Header />

      <main className="flex-1 container mx-auto px-6 py-4 overflow-hidden">
        <div className="h-full max-w-7xl mx-auto flex flex-col gap-4">
          <div className="space-y-1 shrink-0">
            <h1 className="text-2xl font-bold tracking-tight">Game Library</h1>
            <p className="text-sm text-muted-foreground">Select a game to launch the classroom activity.</p>
          </div>

          <div className="flex-1 min-h-0 flex items-center">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
              {games.map((game) => (
                <div key={game.id} className="h-full">
                    <GameCard {...game} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t py-4 bg-muted/20 shrink-0">
        <div className="container flex flex-col items-center justify-between gap-2 md:flex-row mx-auto px-6">
          <p className="text-center text-xs text-muted-foreground md:text-left">
            &copy; {new Date().getFullYear()} EduPlay. Built for educators and students.
          </p>
        </div>
      </footer>
    </div>
  )
}
