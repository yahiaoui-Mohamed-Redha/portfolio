"use client"

import { useRef, useState, useEffect } from "react"
import { useLanguage } from "@/components/language-provider"
import { Badge } from "@/components/ui/badge"
import { motion, useInView } from "framer-motion"

export default function AboutSection() {
  const { t, direction } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })
  const [currentLine, setCurrentLine] = useState(0)
  const [displayedText, setDisplayedText] = useState("")

  const terminalLines = [
    { text: "> Initializing system...", color: "text-blue-400" },
    { text: "> Loading data analysis modules...", color: "text-purple-400" },
    { text: "> Connecting to database...", color: "text-blue-400" },
    { text: "> Analyzing user patterns...", color: "text-purple-400" },
    { text: "> Processing algorithms...", color: "text-blue-400" },
    { text: "> Generating insights...", color: "text-purple-400" },
    { text: "> System ready ✓", color: "text-blue-500 font-bold" },
    { text: "> Welcome to my portfolio!", color: "text-purple-500 font-bold" },
  ]

  useEffect(() => {
    if (!isInView) return

    const interval = setInterval(() => {
      if (currentLine < terminalLines.length) {
        const line = terminalLines[currentLine]
        setDisplayedText(line.text)
        setCurrentLine(prev => prev + 1)
      }
    }, 800)

    return () => clearInterval(interval)
  }, [currentLine, isInView, terminalLines.length])

  const skills = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Flutter",
    "React Native",
    "Laravel",
    "PHP",
    "Tailwind CSS",
    "Framer Motion",
    "Git",
    "Docker",
  ]

  return (
    <section id="about" ref={sectionRef} className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 ${direction === "rtl" ? "rtl-text-right" : ""}`}>
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            {t("about.title")}
          </motion.h2>
          <motion.p
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {t("about.subtitle")}
          </motion.p>
        </div>

        <div
          className={`flex flex-col md:flex-row ${direction === "rtl" ? "rtl-flip" : ""} items-center gap-12 mobile-stack`}
        >
          <motion.div
            className="w-full md:w-1/2"
            initial={{ opacity: 0, x: direction === "rtl" ? 50 : -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: direction === "rtl" ? 50 : -50 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative h-[400px] bg-black rounded-lg overflow-hidden border border-blue-500/30 shadow-2xl">
              {/* Terminal Header */}
              <div className="bg-gray-900 px-4 py-2 border-b border-blue-500/30 flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <div className="text-gray-400 text-sm ml-4">Terminal - Data Analysis</div>
              </div>
              
              {/* Terminal Content */}
              <div className="p-6 h-full flex flex-col">
                <div className="flex-1 space-y-2">
                  {terminalLines.slice(0, currentLine).map((line, index) => (
                    <motion.div
                      key={index}
                      className={`font-mono text-sm ${line.color}`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {line.text}
                    </motion.div>
                  ))}
                  
                  {/* Cursor */}
                  {isInView && currentLine < terminalLines.length && (
                    <motion.div
                      className="inline-block w-2 h-4 bg-blue-400 ml-1"
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    />
                  )}
                </div>
                
                {/* Data Visualization Bars */}
                <div className="mt-6 space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-blue-400 text-xs font-mono">CPU:</span>
                    <div className="flex-1 bg-gray-800 rounded-full h-2">
                      <motion.div
                        className="bg-blue-500 h-2 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: "85%" }}
                        transition={{ duration: 2, delay: 1 }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-purple-400 text-xs font-mono">RAM:</span>
                    <div className="flex-1 bg-gray-800 rounded-full h-2">
                      <motion.div
                        className="bg-purple-500 h-2 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: "72%" }}
                        transition={{ duration: 2, delay: 1.5 }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-blue-400 text-xs font-mono">NET:</span>
                    <div className="flex-1 bg-gray-800 rounded-full h-2">
                      <motion.div
                        className="bg-blue-400 h-2 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: "93%" }}
                        transition={{ duration: 2, delay: 2 }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className={`w-full md:w-1/2 ${direction === "rtl" ? "rtl-text-right" : ""}`}
            initial={{ opacity: 0, x: direction === "rtl" ? -50 : 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: direction === "rtl" ? -50 : 50 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-lg mb-8">{t("about.bio")}</p>

            <h3 className="text-xl font-semibold mb-4">{t("about.skills")}</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.3, delay: 0.7 + index * 0.05 }}
                >
                  <Badge variant="secondary" className="text-sm py-1.5">
                    {skill}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
