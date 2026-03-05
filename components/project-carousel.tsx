"use client"

import { useState, useCallback, useEffect, useRef } from "react"
import { projects, type Project } from "@/lib/projects"
import { Github, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react"

function ProjectCard({
  project,
  index,
  offset,
  isActive,
  total,
  onClick,
}: {
  project: Project
  index: number
  offset: number
  isActive: boolean
  total: number
  onClick: () => void
}) {
  const [isHovered, setIsHovered] = useState(false)
  const showDetails = isActive && isHovered

  // Fan spread: each card rotates based on offset from active
  // Cards fan out from a central pivot point at the bottom center
  const angle = offset * 6
  const translateX = offset * 110
  const translateY = Math.abs(offset) * 18
  const scale = isActive ? 1 : Math.max(0.75, 1 - Math.abs(offset) * 0.05)
  const zIndex = total - Math.abs(offset)
  const brightness = isActive ? (isHovered ? 0.7 : 0.35) : Math.max(0.15, 0.3 - Math.abs(offset) * 0.03)
  const cardOpacity = Math.abs(offset) > 6 ? 0 : Math.max(0.4, 1 - Math.abs(offset) * 0.1)

  return (
    <div
      className="absolute left-1/2 bottom-[8%] md:bottom-[10%]"
      style={{
        zIndex,
        transform: `
          translateX(calc(-50% + ${translateX}px))
          translateY(${translateY}px)
          rotate(${angle}deg)
          scale(${scale})
        `,
        opacity: cardOpacity,
        transformOrigin: "bottom center",
        transition: "all 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
        pointerEvents: Math.abs(offset) <= 2 ? "auto" : "none",
      }}
    >
      <div
        className={`
          relative w-[220px] h-[310px] md:w-[300px] md:h-[420px] lg:w-[340px] lg:h-[470px]
          rounded-2xl overflow-hidden border shadow-2xl shadow-black/50
          ${isActive ? "border-foreground/15 cursor-default" : "border-border/20 cursor-pointer"}
        `}
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        role="article"
        aria-label={`Project: ${project.title}`}
      >
        {/* Thumbnail */}
        <img
          src={project.thumbnail}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out"
          style={{
            filter: `brightness(${brightness})`,
            transform: showDetails ? "scale(1.08)" : "scale(1)",
          }}
          draggable={false}
        />

        {/* Dark overlay gradient */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-500"
          style={{
            background:
              "linear-gradient(to top, oklch(0.04 0 0) 0%, oklch(0.04 0 0 / 0.6) 40%, transparent 100%)",
            opacity: isActive ? (isHovered ? 0.5 : 0.9) : 1,
          }}
        />

        {/* Index number */}
        <div className="absolute top-4 left-5 z-10">
          <span className="font-mono text-[10px] md:text-xs text-foreground/30">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Year - show on hover */}
        <div
          className="absolute top-4 right-5 z-10 transition-all duration-400"
          style={{
            opacity: showDetails ? 1 : 0,
            transform: showDetails ? "translateY(0)" : "translateY(-6px)",
          }}
        >
          <span className="font-mono text-[10px] md:text-xs text-accent">
            {project.year}
          </span>
        </div>

        {/* Bottom content */}
        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5 z-10">
          {/* Title - always visible */}
          <h3
            className="text-sm md:text-base lg:text-lg font-bold text-foreground leading-tight text-balance transition-transform duration-400"
            style={{
              transform: showDetails ? "translateY(-4px)" : "translateY(0)",
            }}
          >
            {project.title}
          </h3>

          {/* Tags - on hover */}
          <div
            className="flex flex-wrap gap-1 mt-2 transition-all duration-400 overflow-hidden"
            style={{
              opacity: showDetails ? 1 : 0,
              maxHeight: showDetails ? "60px" : "0px",
              transform: showDetails ? "translateY(0)" : "translateY(8px)",
            }}
          >
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-1.5 py-0.5 rounded bg-foreground/10 backdrop-blur-sm text-[9px] md:text-[10px] font-mono text-foreground/50"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Description - on hover */}
          <div
            className="transition-all duration-500 overflow-hidden"
            style={{
              opacity: showDetails ? 1 : 0,
              maxHeight: showDetails ? "80px" : "0px",
              marginTop: showDetails ? "8px" : "0px",
              transform: showDetails ? "translateY(0)" : "translateY(10px)",
            }}
          >
            <p className="text-[10px] md:text-xs text-foreground/40 leading-relaxed line-clamp-2 md:line-clamp-3">
              {project.description}
            </p>
          </div>

          {/* Links - on hover */}
          <div
            className="flex gap-1.5 transition-all duration-500 overflow-hidden"
            style={{
              opacity: showDetails ? 1 : 0,
              maxHeight: showDetails ? "40px" : "0px",
              marginTop: showDetails ? "10px" : "0px",
              transform: showDetails ? "translateY(0)" : "translateY(10px)",
            }}
          >
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-foreground/10 backdrop-blur-sm text-foreground/70 text-[10px] md:text-xs font-medium hover:bg-foreground/20 transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <Github className="w-3 h-3" />
                <span className="hidden md:inline">Code</span>
              </a>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-foreground/10 backdrop-blur-sm text-foreground/70 text-[10px] md:text-xs font-medium hover:bg-foreground/20 transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <ExternalLink className="w-3 h-3" />
                <span className="hidden md:inline">Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export function ProjectCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  const goTo = useCallback(
    (dir: number) => {
      setActiveIndex((prev) => {
        const next = prev + dir
        if (next < 0) return projects.length - 1
        if (next >= projects.length) return 0
        return next
      })
    },
    []
  )

  const goToIndex = useCallback((idx: number) => {
    setActiveIndex(idx)
  }, [])

  // Keyboard
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault()
        goTo(1)
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault()
        goTo(-1)
      }
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [goTo])

  // Wheel / trackpad
  const wheelTimeout = useRef<NodeJS.Timeout | null>(null)
  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      if (wheelTimeout.current) return
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
      if (Math.abs(delta) < 10) return
      const dir = delta > 0 ? 1 : -1
      goTo(dir)
      wheelTimeout.current = setTimeout(() => {
        wheelTimeout.current = null
      }, 400)
    },
    [goTo]
  )

  // Touch swipe
  const touchStartX = useRef(0)
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }
  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(diff) > 50) {
      goTo(diff < 0 ? 1 : -1)
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col h-full select-none overflow-hidden"
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Card fan area */}
      <div className="flex-1 relative">
        {projects.map((project, i) => {
          // Circular offset calculation
          let offset = i - activeIndex
          const half = Math.floor(projects.length / 2)
          if (offset > half) offset -= projects.length
          if (offset < -half) offset += projects.length
          // Only render cards within visible range
          if (Math.abs(offset) > 7) return null

          return (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              offset={offset}
              isActive={i === activeIndex}
              total={projects.length}
              onClick={() => goToIndex(i)}
            />
          )
        })}
      </div>

      {/* Bottom controls */}
      <div className="shrink-0 px-4 md:px-10 py-4 md:py-5 flex items-center justify-between">
        {/* Counter */}
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm text-foreground tabular-nums">
            {String(activeIndex + 1).padStart(2, "0")}
          </span>
          <div className="w-16 md:w-24 h-px bg-border relative overflow-hidden rounded-full">
            <div
              className="absolute top-0 left-0 h-full bg-accent rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${((activeIndex) / (projects.length - 1)) * 100}%`,
              }}
            />
          </div>
          <span className="font-mono text-sm text-muted-foreground tabular-nums">
            {String(projects.length).padStart(2, "0")}
          </span>
        </div>

        {/* Current project title */}
        <div className="hidden md:block">
          <p className="font-mono text-xs text-muted-foreground truncate max-w-[300px]">
            {projects[activeIndex].title}
          </p>
        </div>

        {/* Navigation arrows */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => goTo(-1)}
            className="w-10 h-10 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all cursor-pointer"
            aria-label="Previous project"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => goTo(1)}
            className="w-10 h-10 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all cursor-pointer"
            aria-label="Next project"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
