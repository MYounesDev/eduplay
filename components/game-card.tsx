import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface GameCardProps {
  id: string
  title: string
  category: string
  image: string
  players: string
  description: string
}

export function GameCard({ id, title, category, image, players, description }: GameCardProps) {
  return (
    <Link href={`/games/${id}`} className="group h-full">
      <Card className="h-full overflow-hidden border-2 border-border/50 backdrop-blur-xl bg-card/80 transition-all duration-300 hover:scale-[1.02] hover:border-primary/50 hover:shadow-xl flex flex-col">
        <div className="relative aspect-video overflow-hidden shrink-0">
          <Image
            src={image || "/placeholder.svg"}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          <Badge 
            className="absolute top-2 left-2 bg-primary/90 text-[10px] text-primary-foreground backdrop-blur-sm border-0 font-bold px-2 py-0"
          >
            {category}
          </Badge>
        </div>
        <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-tight line-clamp-1">
              {title}
            </h3>
            <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">{players}</p>
            <p className="text-xs text-muted-foreground leading-snug line-clamp-2">
              {description}
            </p>
          </div>
          <Button 
            className="w-full h-8 text-xs bg-primary hover:bg-primary/90 text-primary-foreground font-bold transition-all mt-2"
          >
            Play Now
          </Button>
        </div>
      </Card>
    </Link>
  )
}
