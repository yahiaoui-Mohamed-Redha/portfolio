"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { useLanguage } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Github, Linkedin, Instagram, Twitter, Download, Check, Facebook } from "lucide-react"
import ThemeBackground from "@/components/theme-background"
import { useToast } from "@/hooks/use-toast"

export default function HeroSection() {
  const { t, language } = useLanguage()
  const { toast } = useToast()
  const [isHovered, setIsHovered] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)
  const [autoRotate, setAutoRotate] = useState(false)

  // Use a ref to track the current auto rotation state
  const autoRotateRef = useRef(autoRotate)

  // Update the ref whenever autoRotate changes
  useEffect(() => {
    autoRotateRef.current = autoRotate
  }, [autoRotate])

  // Set up automatic rotation at intervals (temporarily disabled)
  useEffect(() => {
    setIsLoaded(true)

    // Temporarily disabled auto rotation
    // const rotationInterval = setInterval(() => {
    //   // Toggle the autoRotate state every 15 seconds
    //   setAutoRotate((prevState) => !prevState)
    // }, 15000) // 15 seconds on each side

    // return () => {
    //   clearInterval(rotationInterval)
    // }
  }, [])

  const socialLinks = [
    { icon: <Github className="h-5 w-5" />, name: "GitHub", url: "https://github.com" },
    { icon: <Facebook className="h-5 w-5" />, name: "Facebook", url: "https://facebook.com" },
    { icon: <Linkedin className="h-5 w-5" />, name: "LinkedIn", url: "https://linkedin.com" },
    { icon: <Instagram className="h-5 w-5" />, name: "Instagram", url: "https://instagram.com" },
    { icon: <Twitter className="h-5 w-5" />, name: "Twitter", url: "https://twitter.com" },
  ]

  const handleDownloadCV = () => {
    // Set downloading state to show loading indicator
    setIsDownloading(true)

    // Get the appropriate resume file based on current language
    const resumeFile = `/resume-${language}.pdf`

    // Create a link element
    const link = document.createElement("a")
    link.href = resumeFile
    link.download = `john-doe-resume-${language}.pdf`

    // Append to the document, click it, and remove it
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    // Show success toast
    toast({
      title: t("hero.downloadSuccess"),
      description: t("hero.downloadDescription"),
    })

    // Reset downloading state after a short delay
    setTimeout(() => {
      setIsDownloading(false)
    }, 1000)
  }

  // Handle mouse enter - show the back side
  const handleMouseEnter = () => {
    setIsHovered(true)
  }

  // Handle mouse leave - return to the current auto rotation state
  const handleMouseLeave = () => {
    setIsHovered(false)
  }

  // Scroll to contact section
  const scrollToContact = () => {
    const contactSection = document.getElementById("contact")
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  // Determine if we should show the back side (either from hover or auto rotation)
  const showBackSide = isHovered || autoRotate

  return (
    <section id="home" className="relative min-h-screen pt-20 overflow-hidden">
      <ThemeBackground />

      <div className="container mx-auto px-4 py-20 md:pb-32 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Left Side - Profile Image with Auto-Rotation */}
          <motion.div
            className="w-full md:w-1/2 flex justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="relative w-64 h-64 md:w-80 md:h-80 perspective-1000"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              {/* Front image (visible when not showing back side) */}
              <motion.div
                className="rounded-full overflow-hidden absolute w-full h-full"
                animate={{
                  rotateY: showBackSide ? 180 : 0,
                  opacity: showBackSide ? 0 : 1,
                  scale: showBackSide ? 0.95 : 1,
                }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 15,
                }}
              >
                <Image
                  src="/photo_2025-08-22_16-31-30.jpg"
                  alt="Profile"
                  width={320}
                  height={320}
                  className="rounded-full object-cover animate-float"
                  priority
                />
              </motion.div>

              {/* Back image (visible when showing back side) */}
              <motion.div
                className="rounded-full overflow-hidden absolute w-full h-full backface-hidden"
                animate={{
                  rotateY: showBackSide ? 0 : -180,
                  opacity: showBackSide ? 1 : 0,
                  scale: showBackSide ? 1 : 0.9,
                }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 15,
                }}
              >
                <div className="w-full h-full flex items-center justify-center bg-primary/20 rounded-full">
                  <div className="animate-float">
                    <Image
                      src="/photo_2025-08-22_16-31-30.jpg"
                      alt="Profile"
                      width={300}
                      height={300}
                      className="rounded-full object-cover"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side - Text Content */}
          <motion.div
            className="w-full md:w-1/2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-xl md:text-2xl text-primary mb-2">{t("hero.greeting")}</h2>
            <h1 className="text-4xl md:text-6xl font-bold mb-4 text-gradient">{t("hero.name")}</h1>
            <h3 className="text-2xl md:text-3xl font-semibold mb-6 text-muted-foreground">{t("hero.title")}</h3>
            <p className="text-lg mb-8 max-w-lg">{t("hero.description")}</p>

            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="gap-2 bg-gradient-to-r from-primary to-accent hover:opacity-90"
                onClick={scrollToContact}
              >
                {t("hero.contactBtn")}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 border-primary hover:bg-primary/10"
                onClick={handleDownloadCV}
                disabled={isDownloading}
                aria-label={t("hero.downloadCV")}
              >
                {isDownloading ? (
                  <>
                    <Check className="h-4 w-4 animate-bounce" />
                    {t("hero.downloading")}
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" />
                    {t("hero.downloadCV")}
                  </>
                )}
              </Button>
            </div>

            {/* Social Media Links */}
            <div className="mt-12">
              <div className="flex flex-wrap gap-4 md:gap-6">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative group"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
                    transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
                  >
                    <div className="p-3 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors duration-300">
                      {social.icon}
                    </div>
                    <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap text-sm">
                      {social.name}
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
