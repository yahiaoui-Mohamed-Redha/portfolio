"use client"

import { useState } from "react"
import Image from "next/image"
import { useLanguage } from "@/components/language-provider"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChevronLeft, ChevronRight, ExternalLink, Github, Calendar, Briefcase } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import type { ProjectType } from "@/lib/project-data"

interface ProjectDetailsDialogProps {
  project: ProjectType | null
  isOpen: boolean
  onClose: () => void
}

export default function ProjectDetailsDialog({ project, isOpen, onClose }: ProjectDetailsDialogProps) {
  const { t, direction } = useLanguage()
  const [activeImageIndex, setActiveImageIndex] = useState(0)

  if (!project) return null

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev === 0 ? project.images.length - 1 : prev - 1))
  }

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev === project.images.length - 1 ? 0 : prev + 1))
  }

  // Format date to localized string
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString)
      return new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long" }).format(date)
    } catch (e) {
      return dateString
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className={`max-w-4xl w-[90vw] max-h-[90vh] overflow-y-auto ${direction === "rtl" ? "rtl-text-right" : ""}`}
      >
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gradient">{project.title}</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-8">
          {/* Image Gallery - Completely separate section */}
          <div className="w-full">
            <div className="relative rounded-lg overflow-hidden aspect-video bg-muted w-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeImageIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={project.images[activeImageIndex] || "/placeholder.svg"}
                    alt={`${project.title} - Image ${activeImageIndex + 1}`}
                    fill
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Navigation Arrows */}
              {project.images.length > 1 && (
                <>
                  <Button
                    variant="secondary"
                    size="icon"
                    className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background"
                    onClick={handlePrevImage}
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="secondary"
                    size="icon"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background"
                    onClick={handleNextImage}
                  >
                    <ChevronRight className="h-5 w-5" />
                  </Button>

                  {/* Image Indicators */}
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {project.images.map((_, index) => (
                      <button
                        key={index}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === activeImageIndex ? "bg-primary w-4" : "bg-background/80"
                        }`}
                        onClick={() => setActiveImageIndex(index)}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Description - Clearly separated from images */}
          <div className="w-full">
            <p className="text-lg text-foreground/90">{project.description}</p>
          </div>

          {/* Action Buttons - Below description */}
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="gap-2 bg-gradient-to-r from-primary to-accent hover:opacity-90" asChild>
              <a href={project.link} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-5 w-5" />
                Live Demo
              </a>
            </Button>
            <Button size="lg" variant="outline" className="gap-2 border-primary hover:bg-primary/10" asChild>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <Github className="h-5 w-5" />
                See in GitHub
              </a>
            </Button>
          </div>

          {/* Tabs - Further below */}
          <div className="w-full">
            <Tabs defaultValue="details">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="details">{t("portfolio.projectDetails.features")}</TabsTrigger>
                <TabsTrigger value="tech">{t("portfolio.projectDetails.technologies")}</TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="mt-4 space-y-4">
                <p className="text-foreground/90">{project.longDescription}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  {/* Client Info */}
                  {project.client && (
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">{t("portfolio.projectDetails.client")}</p>
                        <p className="font-medium">{project.client}</p>
                      </div>
                    </div>
                  )}

                  {/* Date Info */}
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">{t("portfolio.projectDetails.date")}</p>
                      <p className="font-medium">{formatDate(project.date)}</p>
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div className="mt-6">
                  <h3 className="text-lg font-semibold mb-2">{t("portfolio.projectDetails.features")}</h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2">
                    {project.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TabsContent>

              <TabsContent value="tech" className="mt-4">
                <h3 className="text-lg font-semibold mb-4">{t("portfolio.projectDetails.technologies")}</h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, index) => (
                    <Badge key={index} variant="secondary" className="text-sm py-1">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
