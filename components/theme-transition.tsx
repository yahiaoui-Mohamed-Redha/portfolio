"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"

export function ThemeTransition() {
  const { theme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [previousTheme, setPreviousTheme] = useState<string | undefined>(undefined)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted && resolvedTheme) {
      if (previousTheme && previousTheme !== resolvedTheme) {
        // Theme has changed - but we won't add any overlay
      }
      setPreviousTheme(resolvedTheme)
    }
  }, [resolvedTheme, mounted, previousTheme])

  // لا نقوم بإضافة أي طبقات شفافة أو تأثيرات بصرية هنا
  return null
}
