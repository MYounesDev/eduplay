"use client"

interface PlayerIndicatorProps {
  player: string
  color: "red" | "blue" | "purple" | "cyan"
}

export function PlayerIndicator({ player, color }: PlayerIndicatorProps) {
  const colorClasses = {
    red: {
      bg: "bg-destructive/30",
      border: "border-destructive",
      text: "text-destructive",
      shadow: "shadow-destructive/60",
      glow: "shadow-2xl shadow-destructive/80",
    },
    blue: {
      bg: "bg-secondary/30",
      border: "border-secondary",
      text: "text-secondary",
      shadow: "shadow-secondary/60",
      glow: "shadow-2xl shadow-secondary/80",
    },
    purple: {
      bg: "bg-primary/30",
      border: "border-primary",
      text: "text-primary",
      shadow: "shadow-primary/60",
      glow: "shadow-2xl shadow-primary/80",
    },
    cyan: {
      bg: "bg-secondary/30",
      border: "border-secondary",
      text: "text-secondary",
      shadow: "shadow-secondary/60",
      glow: "shadow-2xl shadow-secondary/80",
    },
  }

  const colors = colorClasses[color]

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-center gap-6 animate-bounce-in">
        <div
          className={`
            w-24 h-24 rounded-full ${colors.bg} ${colors.border} border-8
            ${colors.glow} animate-pulse-glow
          `}
        />
        <div>
          <p className={`text-5xl font-black ${colors.text} tracking-wider animate-pulse`}>
            {player}
          </p>
          <p className="text-xl text-muted-foreground font-bold mt-2 tracking-widest uppercase">
            Make Your Move!
          </p>
        </div>
      </div>
    </div>
  )
}
