"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle } from "lucide-react"
import confetti from "canvas-confetti"

// Type declaration for canvas-confetti
declare module 'canvas-confetti' {
  const confetti: any;
  export default confetti;
}

interface FormSuccessAnimationProps {
  show: boolean
  message: string
  onComplete?: () => void
}

export default function FormSuccessAnimation({ show, message, onComplete }: FormSuccessAnimationProps) {
  const [particles, setParticles] = useState<React.ReactElement[]>([])

  console.log('FormSuccessAnimation render - show:', show, 'message:', message)

  useEffect(() => {
    console.log('FormSuccessAnimation useEffect - show changed to:', show)
    if (show) {
      console.log('Starting success animation...')
      // Trigger confetti effect
      const duration = 2000
      const end = Date.now() + duration

      const colors = ["#5D3FD3", "#9D4EDD", "#C77DFF", "#E0AAFF"]

      // Launch confetti from the center of the screen
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6, x: 0.5 },
        colors,
        disableForReducedMotion: true,
      })

      // Create random particles for additional effect
      const newParticles = []
      for (let i = 0; i < 20; i++) {
        const size = Math.random() * 10 + 5
        newParticles.push(
          <motion.div
            key={i}
            className="absolute rounded-full bg-primary"
            initial={{
              x: 0,
              y: 0,
              opacity: 1,
              scale: 0,
            }}
            animate={{
              x: (Math.random() - 0.5) * 200,
              y: (Math.random() - 0.5) * 200,
              opacity: 0,
              scale: Math.random() * 1.5,
            }}
            transition={{
              duration: Math.random() * 1 + 0.5,
              ease: "easeOut",
            }}
            style={{
              width: size,
              height: size,
            }}
          />,
        )
      }
      setParticles(newParticles)

      // Call onComplete after animation finishes
      if (onComplete) {
        const timer = setTimeout(() => {
          console.log('Animation complete, calling onComplete')
          onComplete()
        }, 3000)
        return () => clearTimeout(timer)
      }
    }
  }, [show, onComplete])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="relative">
            {/* Particles */}
            {particles}

            {/* Success icon */}
            <motion.div
              className="flex flex-col items-center"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 10 }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              >
                <CheckCircle className="h-24 w-24 text-green-500" strokeWidth={1.5} />
              </motion.div>

              <motion.p
                className="mt-6 text-2xl font-medium text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                {message}
              </motion.p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
