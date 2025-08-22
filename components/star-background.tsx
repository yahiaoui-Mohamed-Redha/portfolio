"use client"

import { useEffect, useRef } from "react"

export default function StarBackground() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Clear any existing stars
    container.innerHTML = ""

    // Create regular falling stars - increased density
    const starCount = 150
    for (let i = 0; i < starCount; i++) {
      const star = document.createElement("div")
      star.classList.add("star")

      // Random position
      star.style.left = `${Math.random() * 100}%`

      // Varied sizes for more depth
      const size = Math.random() * 3 + 0.5
      star.style.width = `${size}px`
      star.style.height = `${size}px`

      // Random brightness
      const brightness = Math.random() * 0.7 + 0.3
      star.style.opacity = `${brightness}`

      // Add subtle color variation to some stars
      if (Math.random() > 0.85) {
        const hue = Math.floor(Math.random() * 60)
        star.style.backgroundColor = `hsla(${hue + 220}, 100%, 80%, ${brightness})`
      }

      // Faster animation duration (reduced from 30-45s to 15-25s)
      const duration = Math.random() * 10 + 15
      star.style.animationDuration = `${duration}s`

      // Shorter delay (reduced from 30s to 15s)
      const delay = Math.random() * 15
      star.style.animationDelay = `${delay}s`

      container.appendChild(star)
    }

    // Create shooting stars - only trails without glowing head
    const shootingStarCount = 4
    for (let i = 0; i < shootingStarCount; i++) {
      createShootingStar(container, i * 4) // Reduced initial delay between shooting stars
    }

    // Function to create a shooting star with only a trail (no glowing head)
    function createShootingStar(container: HTMLDivElement, initialDelay = 0) {
      // Create only the trail element (no shooting star head)
      const trail = document.createElement("div")
      trail.classList.add("shooting-trail")

      // Random position (start from anywhere in the top half)
      const startTop = Math.random() * 50
      const startLeft = Math.random() * 70
      trail.style.top = `${startTop}%`
      trail.style.left = `${startLeft}%`

      // Faster animation duration (reduced from 3-5s to 1.5-2.5s)
      const duration = Math.random() * 1 + 1.5
      trail.style.animationDuration = `${duration}s`

      // Shorter delay between appearances (reduced from 15-25s to 7-12s)
      const delay = Math.random() * 5 + 7 + initialDelay
      trail.style.animationDelay = `${delay}s`

      // Random trail length
      const trailLength = Math.random() * 60 + 80
      trail.style.width = `${trailLength}px`

      container.appendChild(trail)

      // Remove and recreate shooting star after animation completes
      setTimeout(
        () => {
          trail.remove()
          createShootingStar(container)
        },
        (delay + duration) * 1000,
      )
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
