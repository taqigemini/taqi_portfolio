"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"

export default function Logo() {
  return (
    <Link href="/">
      <motion.div
        className="relative w-10 h-10 cursor-pointer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, rotate: -10 }}
        animate={{ opacity: 1, rotate: 0 }}
        transition={{
          duration: 0.5,
          rotate: { type: "spring", stiffness: 100 },
        }}
      >
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Berserker.jpg-Pje79KCVWTJM7iO3ZWnPcl398gJgrL.jpeg"
          alt="Berserker Logo"
          fill
          className="object-contain"
          priority
        />
      </motion.div>
    </Link>
  )
}

