"use client"

import { useState, useRef, useEffect } from "react"
import { projects, type Project } from "@/lib/projects"
import { ArrowUpRight, Github, ExternalLink, X, ChevronLeft, ChevronRight } from "lucide-react"

export function ProjectGallery() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [filter, setFilter] = useState<string>("All")
  const containerRef = useRef<HTMLDivElement>(null)

  const allTags = ["All", ...Array.from(new Set(projects.flatMap((p) => p.tags))).sort()]

  const filteredProjects =
    filter === "All" ? projects : projects.filter((p) => p.tags.includes(filter))

  const years = Array.from(new Set(filteredProjects.map((p) => p.year))).sort((a, b) => b.localeCompare(a))

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (!selectedProject) return
      if (e.key === "Escape") setSelectedProject(null)
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const currentIndex = filteredProjects.findIndex(p => p.id === selectedProject.id)
        if (e.key === "ArrowRight" && currentIndex < filteredProjects.length - 1) {
          setSelectedProject(filteredProjects[currentIndex + 1])
        }
        if (e.key === "ArrowLeft" && currentIndex > 0) {
          setSelectedProject(filteredProjects[currentIndex - 1])
        }
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedProject, filteredProjects])

  return (
    <>
      {/* Filter Bar */}
      <div className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="px-6 py-4 flex gap-3 overflow-x-auto no-scrollbar">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setFilter(tag)}
              className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-mono transition-all duration-300 cursor-pointer ${
                filter === tag
                  ? "bg-foreground text-background"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Project Grid */}
      <div ref={containerRef} className="px-4 md:px-6 pb-24">
        {years.map((year) => {
          const yearProjects = filteredProjects.filter((p) => p.year === year)
          return (
            <div key={year} className="mt-12 first:mt-8">
              <div className="flex items-center gap-4 mb-6 px-2">
                <span className="font-mono text-sm text-muted-foreground">{year}</span>
                <div className="flex-1 h-px bg-border" />
                <span className="font-mono text-sm text-muted-foreground">
                  {yearProjects.length} projects
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {yearProjects.map((project) => {
                  const globalIndex = projects.findIndex((p) => p.id === project.id)
                  return (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={globalIndex}
                      isHovered={hoveredIndex === globalIndex}
                      anyHovered={hoveredIndex !== null}
                      onHover={() => setHoveredIndex(globalIndex)}
                      onLeave={() => setHoveredIndex(null)}
                      onClick={() => setSelectedProject(project)}
                    />
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>

      {/* Detail Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          projects={filteredProjects}
          onClose={() => setSelectedProject(null)}
          onNavigate={setSelectedProject}
        />
      )}
    </>
  )
}

function ProjectCard({
  project,
  index,
  isHovered,
  anyHovered,
  onHover,
  onLeave,
  onClick,
}: {
  project: Project
  index: number
  isHovered: boolean
  anyHovered: boolean
  onHover: () => void
  onLeave: () => void
  onClick: () => void
}) {
  return (
    <button
      className={`group relative rounded-xl overflow-hidden cursor-pointer transition-all duration-500 aspect-[4/3] w-full text-left ${
        anyHovered && !isHovered ? "opacity-40 scale-[0.98]" : "opacity-100 scale-100"
      }`}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onClick={onClick}
      aria-label={`View project: ${project.title}`}
    >
      {/* Thumbnail */}
      <img
        src={project.thumbnail}
        alt={project.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

      {/* Index number */}
      <div className="absolute top-4 left-4 font-mono text-xs text-foreground/40">
        {String(index + 1).padStart(2, "0")}
      </div>

      {/* Arrow */}
      <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-foreground/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
        <ArrowUpRight className="w-4 h-4 text-foreground" />
      </div>

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
        <h3 className="text-lg font-semibold text-foreground mb-2 text-balance">
          {project.title}
        </h3>
        <div className="flex flex-wrap gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-md bg-foreground/10 backdrop-blur-sm text-xs font-mono text-foreground/80"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span className="px-2 py-0.5 rounded-md bg-foreground/10 backdrop-blur-sm text-xs font-mono text-foreground/80">
              +{project.tags.length - 3}
            </span>
          )}
        </div>
      </div>
    </button>
  )
}

function ProjectModal({
  project,
  projects: projectsList,
  onClose,
  onNavigate,
}: {
  project: Project
  projects: Project[]
  onClose: () => void
  onNavigate: (p: Project) => void
}) {
  const currentIndex = projectsList.findIndex((p) => p.id === project.id)
  const hasPrev = currentIndex > 0
  const hasNext = currentIndex < projectsList.length - 1

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md animate-in fade-in duration-300" />

      {/* Navigation arrows */}
      {hasPrev && (
        <button
          className="absolute left-4 md:left-8 z-10 w-10 h-10 rounded-full bg-secondary/80 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-secondary transition-colors cursor-pointer"
          onClick={(e) => {
            e.stopPropagation()
            onNavigate(projectsList[currentIndex - 1])
          }}
          aria-label="Previous project"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      )}
      {hasNext && (
        <button
          className="absolute right-4 md:right-8 z-10 w-10 h-10 rounded-full bg-secondary/80 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-secondary transition-colors cursor-pointer"
          onClick={(e) => {
            e.stopPropagation()
            onNavigate(projectsList[currentIndex + 1])
          }}
          aria-label="Next project"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      )}

      {/* Modal Content */}
      <div
        className="relative w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-2xl bg-card border border-border animate-in zoom-in-95 fade-in duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-secondary/80 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-secondary transition-colors cursor-pointer"
          onClick={onClose}
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Hero image */}
        <div className="relative aspect-video w-full overflow-hidden rounded-t-2xl">
          <img
            src={project.thumbnail}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 -mt-16 relative">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <span className="font-mono text-xs text-accent mb-2 block">{project.year}</span>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground text-balance">
                {project.title}
              </h2>
            </div>
            <span className="font-mono text-sm text-muted-foreground shrink-0">
              {String(currentIndex + 1).padStart(2, "0")}/{String(projectsList.length).padStart(2, "0")}
            </span>
          </div>

          <p className="text-muted-foreground leading-relaxed mb-6 max-w-2xl">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-lg bg-secondary text-secondary-foreground text-sm font-mono"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-foreground text-background text-sm font-medium hover:opacity-90 transition-opacity"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium hover:bg-secondary/80 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
