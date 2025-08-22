import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider } from "@/components/language-provider"
import PusherClient from "@/components/pusher-client"
import { cn } from "@/lib/utils"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Portfolio | Professional Developer",
  description: "Personal portfolio website showcasing my projects and services",
  generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script src="https://js.pusher.com/8.4.0/pusher.min.js"></script>
      </head>
      <body className={cn(inter.className, "antialiased")} suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="dark">
          <LanguageProvider>
            <PusherClient />
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
