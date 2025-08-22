"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import StarBackground from "@/components/star-background"
import CodeSymbolsBackground from "@/components/code-symbols-background"

export default function ThemeBackground() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return <>{resolvedTheme === "dark" ? <StarBackground /> : <CodeSymbolsBackground />}</>
}
