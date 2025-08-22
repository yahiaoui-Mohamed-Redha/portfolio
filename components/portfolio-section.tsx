"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import { useLanguage } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { motion, useInView } from "framer-motion"
import { ExternalLink, Plus } from "lucide-react"
import ProjectDetailsDialog from "@/components/project-details-dialog"
import { projects, type ProjectType } from "@/lib/project-data"

export default function PortfolioSection() {
  const { t, direction } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })
  const [activeFilter, setActiveFilter] = useState("all")
  const [selectedProject, setSelectedProject] = useState<ProjectType | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const filters = [
    { id: "all", name: t("portfolio.filters.all") },
    { id: "web", name: t("portfolio.filters.web") },
    { id: "mobile", name: t("portfolio.filters.mobile") },
    { id: "design", name: t("portfolio.filters.design") },
  ]

  const filteredProjects =
    activeFilter === "all" ? projects : projects.filter((project) => project.category === activeFilter)

  const handleOpenProjectDetails = (project: ProjectType) => {
    setSelectedProject(project)
    setIsDialogOpen(true)
  }

  const handleCloseProjectDetails = () => {
    setIsDialogOpen(false)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <section id="portfolio" ref={sectionRef} className="py-20">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 ${direction === "rtl" ? "rtl-text-right" : ""}`}>
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            {t("portfolio.title")}
          </motion.h2>
          <motion.p
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {t("portfolio.subtitle")}
          </motion.p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <Button
              key={filter.id}
              variant={activeFilter === filter.id ? "default" : "outline"}
              onClick={() => setActiveFilter(filter.id)}
              className="min-w-[100px]"
            >
              {filter.name}
            </Button>
          ))}
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {filteredProjects.map((project) => (
            <motion.div key={project.id} variants={itemVariants}>
              <Card className="overflow-hidden group h-full">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <Button
                      size="icon"
                      className="rounded-full bg-primary hover:bg-primary/90 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                      onClick={() => handleOpenProjectDetails(project)}
                    >
                      <Plus className="h-5 w-5" />
                    </Button>
                    <Button
                      size="icon"
                      className="rounded-full bg-primary hover:bg-primary/90 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                      asChild
                    >
                      <a href={project.link} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-5 w-5" />
                      </a>
                    </Button>
                  </div>
                </div>
                <CardContent
                  className={`p-6 ${direction === "rtl" ? "rtl-text-right" : ""} cursor-pointer`}
                  onClick={() => handleOpenProjectDetails(project)}
                >
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider">
                    {filters.find((f) => f.id === project.category)?.name}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Project Details Dialog */}
      <ProjectDetailsDialog project={selectedProject} isOpen={isDialogOpen} onClose={handleCloseProjectDetails} />
    </section>
  )
}
