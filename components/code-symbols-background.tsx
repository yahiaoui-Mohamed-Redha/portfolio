"use client"

import { useEffect, useRef } from "react"

// Programming languages, symbols, and code snippets
const programmingElements = [
  "JavaScript",
  "Python",
  "React",
  "TypeScript",
  "HTML5",
  "CSS3",
  "Node.js",
  "Angular",
  "Vue.js",
  "PHP",
  "Ruby",
  "Java",
  "C++",
  "C#",
  "Swift",
  "Kotlin",
  "MongoDB",
  "SQL",
  "GraphQL",
  "REST API",
  "Docker",
  "Git",
  "AWS",
  "Firebase",
  "{}",
  "[]",
  "()",
  "=>",
  "function()",
  "import",
  "export",
  "const",
  "let",
  "var",
  "<div>",
  "<span>",
  "<p>",
  "<h1>",
  "<a>",
  "<button>",
  "<input>",
  "<form>",
  "useState",
  "useEffect",
  "useContext",
  "useRef",
  "useMemo",
  "useCallback",
  "async",
  "await",
  "Promise",
  "then",
  "catch",
  "try",
  "if",
  "else",
  "for",
  "while",
  "map",
  "filter",
  "reduce",
  "forEach",
  "find",
  "some",
  "every",
  "includes",
  "/* */",
  "//",
  "#",
  "<!---->",
  "```",
  "===",
  "!==",
  "&&",
  "||",
  "?:",
  "...",
  "@media",
  "@keyframes",
  "@import",
  "@font-face",
  "@supports",
  "@layer",
  "@apply",
  "tailwind",
  "bootstrap",
  "material-ui",
  "styled-components",
  "sass",
  "less",
]

export default function CodeSymbolsBackground() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Clear any existing elements
    container.innerHTML = ""

    // Create code symbols
    const symbolCount = 60
    for (let i = 0; i < symbolCount; i++) {
      const symbol = document.createElement("div")
      symbol.classList.add("code-symbol")

      // Random programming element
      const randomElement = programmingElements[Math.floor(Math.random() * programmingElements.length)]
      symbol.textContent = randomElement

      // Random position
      symbol.style.top = `${Math.random() * 100}%`
      symbol.style.left = `${Math.random() * -100}%` // Start from left (outside)

      // Random size
      const size = Math.random() * 0.5 + 0.7 // Between 0.7 and 1.2em
      symbol.style.fontSize = `${size}em`

      // Random opacity
      const opacity = Math.random() * 0.5 + 0.1 // Between 0.1 and 0.6
      symbol.style.opacity = `${opacity}`

      // Random color - purple shades and other colors
      const colors = [
        "rgba(147, 51, 234, 0.7)", // Purple
        "rgba(168, 85, 247, 0.6)", // Light purple
        "rgba(126, 34, 206, 0.6)", // Dark purple
        "rgba(79, 70, 229, 0.5)", // Indigo
        "rgba(236, 72, 153, 0.5)", // Pink
        "rgba(59, 130, 246, 0.4)", // Blue
      ]
      const colorIndex = Math.floor(Math.random() * colors.length)
      symbol.style.color = colors[colorIndex]

      // Faster animation duration (reduced from 30-90s to 15-45s)
      const duration = Math.random() * 30 + 15
      symbol.style.animationDuration = `${duration}s`

      // Shorter delay (reduced from 30s to 15s)
      const delay = Math.random() * 15
      symbol.style.animationDelay = `${delay}s`

      container.appendChild(symbol)
    }

    // Cleanup function
    return () => {
      if (container) {
        container.innerHTML = ""
      }
    }
  }, [])

  return <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true" />
}
