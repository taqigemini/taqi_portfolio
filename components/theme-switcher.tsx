"use client"

import { useState } from "react"
import { useTheme } from "next-themes"
import { Palette } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { motion } from "framer-motion"

type ColorTheme = "red" | "blue" | "green" | "purple" | "orange"

export function ThemeSwitcher() {
  const { setTheme } = useTheme()
  const [currentColorTheme, setCurrentColorTheme] = useState<ColorTheme>("red")

  const handleThemeChange = (colorTheme: ColorTheme) => {
    setCurrentColorTheme(colorTheme)
    document.documentElement.style.setProperty(
      "--primary-hue",
      colorTheme === "red"
        ? "0"
        : colorTheme === "blue"
          ? "210"
          : colorTheme === "green"
            ? "142"
            : colorTheme === "purple"
              ? "270"
              : "30",
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full">
          <motion.div whileHover={{ rotate: 90 }} transition={{ duration: 0.2 }}>
            <Palette className="h-[1.2rem] w-[1.2rem]" />
          </motion.div>
          <span className="sr-only">Change color theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => handleThemeChange("red")}>
          <div className="w-4 h-4 rounded-full bg-red-500 mr-2"></div>
          Red Theme
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleThemeChange("blue")}>
          <div className="w-4 h-4 rounded-full bg-blue-500 mr-2"></div>
          Blue Theme
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleThemeChange("green")}>
          <div className="w-4 h-4 rounded-full bg-green-500 mr-2"></div>
          Green Theme
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleThemeChange("purple")}>
          <div className="w-4 h-4 rounded-full bg-purple-500 mr-2"></div>
          Purple Theme
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleThemeChange("orange")}>
          <div className="w-4 h-4 rounded-full bg-orange-500 mr-2"></div>
          Orange Theme
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

