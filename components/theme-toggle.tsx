"use client"

import { useState } from "react"
import { useTheme } from "next-themes"
import { motion } from "framer-motion"
import { Sun, Moon, SunMoon } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [isHovered, setIsHovered] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)

  const toggleTheme = () => {
    setIsAnimating(true)
    const newTheme = theme === "dark" ? "light" : "dark"

    // Delay theme change slightly to allow animation to play
    setTimeout(() => {
      setTheme(newTheme)
      setTimeout(() => setIsAnimating(false), 300)
    }, 150)
  }

  const isDark = theme === "dark"

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative overflow-hidden"
      disabled={isAnimating}
    >
      <div className="relative z-10">
        {isAnimating ? (
          <motion.div initial={{ rotate: 0 }} animate={{ rotate: 180 }} transition={{ duration: 0.5 }}>
            <SunMoon className="h-5 w-5" />
          </motion.div>
        ) : isDark ? (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Moon className="h-5 w-5" />
          </motion.div>
        ) : (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Sun className="h-5 w-5" />
          </motion.div>
        )}
      </div>

      {/* Ripple effect */}
      {isAnimating && (
        <motion.div
          className={`absolute inset-0 rounded-full ${isDark ? "bg-yellow-300" : "bg-indigo-900"}`}
          initial={{ scale: 0, opacity: 0.8 }}
          animate={{ scale: 4, opacity: 0 }}
          transition={{ duration: 0.8 }}
        />
      )}

      {/* Hover glow */}
      {isHovered && !isAnimating && (
        <motion.div
          className={`absolute inset-0 rounded-full ${isDark ? "bg-yellow-500/20" : "bg-indigo-500/20"}`}
          initial={{ scale: 0 }}
          animate={{ scale: 1.8 }}
          transition={{ duration: 0.2 }}
        />
      )}
    </Button>
  )
}
