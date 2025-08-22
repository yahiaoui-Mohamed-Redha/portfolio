"use client"

import { useEffect } from "react"
import { useTheme } from "next-themes"

export function useThemeEffect() {
  const { theme, resolvedTheme } = useTheme()

  useEffect(() => {
    // Add transition class to enable smooth transitions
    const handleTransitionStart = () => {
      document.documentElement.classList.add("theme-transition")

      // Remove the transition class after transitions complete
      const timeout = setTimeout(() => {
        document.documentElement.classList.remove("theme-transition")
      }, 500)

      return () => clearTimeout(timeout)
    }

    // Call the transition handler when theme changes
    if (resolvedTheme) {
      handleTransitionStart()
    }
  }, [theme, resolvedTheme])

  return { theme, resolvedTheme }
}
