"use client"

import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const categories = ["All Games", "Logic", "Strategy", "Speed", "Word Games"]

export function Header() {
  return (
    <header className="z-50 backdrop-blur-2xl bg-background/80 border-b border-border/50 shrink-0">
      <div className="container mx-auto px-6 py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <h1 className="text-xl md:text-2xl font-bold text-foreground shrink-0">
              <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                EduPlay
              </span>
            </h1>
            <div className="hidden md:block h-6 w-px bg-border/50" />
            <p className="hidden md:block text-xs text-muted-foreground uppercase tracking-wider font-medium">Interactive Gaming Platform</p>
          </div>

          <div className="flex items-center gap-4 flex-1 max-w-md justify-end">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search games..." 
                className="pl-9 h-9 bg-input/50 border-border/50 text-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
