"use client"

import { useEffect } from "react"

export function ConfettiCelebration() {
  useEffect(() => {
    const duration = 3000
    const animationEnd = Date.now() + duration
    const colors = ["#BB86FC", "#03DAC6", "#CF6679", "#3700B3"]

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min
    }

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now()

      if (timeLeft <= 0) {
        clearInterval(interval)
        return
      }

      const particleCount = 3

      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement("div")
        particle.className = "confetti-particle"
        particle.style.cssText = `
          position: fixed;
          width: ${randomInRange(10, 20)}px;
          height: ${randomInRange(10, 20)}px;
          background-color: ${colors[Math.floor(Math.random() * colors.length)]};
          left: ${randomInRange(0, 100)}vw;
          top: -20px;
          border-radius: ${Math.random() > 0.5 ? "50%" : "0"};
          pointer-events: none;
          z-index: 9999;
          animation: confetti-fall ${randomInRange(2, 4)}s linear forwards;
          transform: rotate(${randomInRange(0, 360)}deg);
          opacity: ${randomInRange(0.6, 1)};
        `
        document.body.appendChild(particle)

        setTimeout(() => particle.remove(), 4000)
      }
    }, 50)

    return () => clearInterval(interval)
  }, [])

  return null
}
