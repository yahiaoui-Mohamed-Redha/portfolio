"use client"

import { useEffect, useState } from "react"
import { useLanguage } from "@/components/language-provider"

export default function VisitorCounter() {
  const [count, setCount] = useState<number>(0)
  const { t } = useLanguage()

  useEffect(() => {
    const incrementVisitor = async () => {
      // Check if this session has already been counted
      const hasVisited = sessionStorage.getItem('hasVisited')
      if (!hasVisited) {
        try {
          // Increment the counter
          const response = await fetch('/api/visitors', {
            method: 'POST',
          })
          const data = await response.json()
          setCount(data.count)
          // Mark this session as counted
          sessionStorage.setItem('hasVisited', 'true')
        } catch (error) {
          console.error('Error incrementing visitor count:', error)
        }
      } else {
        // Just fetch the current count
        try {
          const response = await fetch('/api/visitors')
          const data = await response.json()
          setCount(data.count)
        } catch (error) {
          console.error('Error fetching visitor count:', error)
        }
      }
    }

    incrementVisitor()
  }, [])

  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <span>👥</span>
      <span>{t("footer.visitors", "Total Visitors")}: {count.toLocaleString()}</span>
    </div>
  )
} 