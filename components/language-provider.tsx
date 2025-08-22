"use client"

import type React from "react"

import { createContext, useContext, useState, useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"
import { translations } from "@/lib/translations"

type Language = "en" | "fr" | "ar"
type Direction = "ltr" | "rtl"

interface LanguageContextType {
  language: Language
  direction: Direction
  t: (key: string) => string
  changeLanguage: (lang: Language) => void
}

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  direction: "ltr",
  t: (key: string) => key,
  changeLanguage: () => {},
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")
  const [direction, setDirection] = useState<Direction>("ltr")
  const [mounted, setMounted] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    setMounted(true)
    // Check for stored language preference or browser language
    const storedLang = localStorage.getItem("language") as Language | null
    const browserLang = navigator.language.split("-")[0] as Language

    const initialLang = storedLang || (browserLang === "ar" || browserLang === "fr" ? browserLang : "en")

    setLanguage(initialLang)
    // Always set direction to LTR as requested, even for Arabic
    setDirection("ltr")

    // Set HTML dir attribute to always be LTR
    document.documentElement.dir = "ltr"
    document.documentElement.lang = initialLang
  }, [])

  const changeLanguage = (lang: Language) => {
    setLanguage(lang)
    // Always keep direction as LTR, even for Arabic
    setDirection("ltr")
    localStorage.setItem("language", lang)

    // Always keep HTML dir attribute as LTR
    document.documentElement.dir = "ltr"
    document.documentElement.lang = lang

    // Refresh the current page to apply language changes
    router.refresh()
  }

  const t = (key: string): string => {
    const keys = key.split(".")
    let value: any = translations[language]

    for (const k of keys) {
      if (value && value[k]) {
        value = value[k]
      } else {
        return key // Fallback to key if translation not found
      }
    }

    return typeof value === "string" ? value : key
  }

  // Prevent hydration mismatch by not rendering until mounted
  if (!mounted) {
    return null
  }

  return (
    <LanguageContext.Provider value={{ language, direction, t, changeLanguage }}>{children}</LanguageContext.Provider>
  )
}

export const useLanguage = () => useContext(LanguageContext)
