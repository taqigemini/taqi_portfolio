"use client"

import { useEffect, useRef } from "react"

export default function SoundEffects() {
  const hoverSound = useRef<HTMLAudioElement | null>(null)
  const clickSound = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    // Create audio elements
    hoverSound.current = new Audio("/hover.mp3")
    clickSound.current = new Audio("/click.mp3")

    // Set volume
    if (hoverSound.current) hoverSound.current.volume = 0.2
    if (clickSound.current) clickSound.current.volume = 0.3

    // Add event listeners
    const buttons = document.querySelectorAll("button, a")

    buttons.forEach((button) => {
      button.addEventListener("mouseenter", playHoverSound)
      button.addEventListener("click", playClickSound)
    })

    return () => {
      buttons.forEach((button) => {
        button.removeEventListener("mouseenter", playHoverSound)
        button.removeEventListener("click", playClickSound)
      })
    }
  }, [])

  const playHoverSound = () => {
    if (hoverSound.current) {
      hoverSound.current.currentTime = 0
      hoverSound.current.play().catch((e) => console.log("Audio play failed:", e))
    }
  }

  const playClickSound = () => {
    if (clickSound.current) {
      clickSound.current.currentTime = 0
      clickSound.current.play().catch((e) => console.log("Audio play failed:", e))
    }
  }

  return null
}

