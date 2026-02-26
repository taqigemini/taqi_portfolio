"use client"

import { useEffect, useState, useRef } from "react"
import { motion, useMotionValue } from "framer-motion"

export default function CursorEffect() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const [cursorVariant, setCursorVariant] = useState<"default" | "link">("default")
  const rafId = useRef<number | null>(null)
  const pos = useRef({ x: 0, y: 0 })
  const variantRef = useRef(cursorVariant)
  variantRef.current = cursorVariant

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY }
      if (rafId.current === null) {
        rafId.current = requestAnimationFrame(function tick() {
          rafId.current = null
          const size = variantRef.current === "link" ? 24 : 16
          x.set(pos.current.x - size)
          y.set(pos.current.y - size)
        })
      }
    }

    window.addEventListener("mousemove", onMouseMove)

    const onEnter = () => setCursorVariant("link")
    const onLeave = () => setCursorVariant("default")
    const links = document.querySelectorAll("a, button")
    links.forEach((el) => {
      el.addEventListener("mouseenter", onEnter)
      el.addEventListener("mouseleave", onLeave)
    })

    return () => {
      window.removeEventListener("mousemove", onMouseMove)
      links.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter)
        el.removeEventListener("mouseleave", onLeave)
      })
      if (rafId.current !== null) cancelAnimationFrame(rafId.current)
    }
  }, [x, y])

  const size = cursorVariant === "link" ? 48 : 32
  const border = cursorVariant === "link"
    ? "2px solid rgba(255, 0, 0, 0.7)"
    : "2px solid rgba(255, 0, 0, 0.5)"
  const bg = cursorVariant === "link"
    ? "rgba(255, 0, 0, 0.1)"
    : "rgba(255, 0, 0, 0)"

  return (
    <motion.div
      className="fixed top-0 left-0 rounded-full pointer-events-none z-50 hidden md:block"
      style={{
        x,
        y,
        width: size,
        height: size,
        border,
        backgroundColor: bg,
      }}
      transition={{ type: "spring", stiffness: 500, damping: 28 }}
    />
  )
}

