"use client"

import { useEffect, useRef, useState } from "react"
import { projects } from "@/lib/projects"

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0)
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleScroll() {
      setScrollY(window.scrollY)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const opacity = Math.max(0, 1 - scrollY / 400)
  const translateY = scrollY * 0.3

  return (
    <section
      ref={heroRef}
      className="relative px-6 pt-12 pb-16 md:pt-20 md:pb-24 overflow-hidden"
    >
      {/* Floating thumbnails in background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {projects.slice(0, 6).map((project, i) => {
          const positions = [
            { top: "5%", left: "65%", width: "180px", rotate: "6deg", delay: 0 },
            { top: "15%", left: "80%", width: "140px", rotate: "-4deg", delay: 0.5 },
            { top: "55%", left: "70%", width: "160px", rotate: "3deg", delay: 1 },
            { top: "40%", left: "85%", width: "120px", rotate: "-7deg", delay: 1.5 },
            { top: "70%", left: "60%", width: "150px", rotate: "5deg", delay: 2 },
            { top: "10%", left: "55%", width: "130px", rotate: "-3deg", delay: 2.5 },
          ]
          const pos = positions[i]
          return (
            <div
              key={project.id}
              className="absolute rounded-lg overflow-hidden shadow-2xl hidden lg:block"
              style={{
                top: pos.top,
                left: pos.left,
                width: pos.width,
                transform: `rotate(${pos.rotate}) translateY(${translateY * (0.1 + i * 0.05)}px)`,
                opacity: opacity * (0.15 + i * 0.03),
                animationDelay: `${pos.delay}s`,
              }}
            >
              <img
                src={project.thumbnail}
                alt=""
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          )
        })}
      </div>

      {/* Hero Content */}
      <div
        className="relative max-w-3xl"
        style={{
          opacity,
          transform: `translateY(${translateY * 0.2}px)`,
        }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="font-mono text-xs text-accent uppercase tracking-widest">
            Available for work
          </span>
        </div>

        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-foreground mb-6 text-balance">
          Building
          <br />
          <span className="text-muted-foreground">Digital Products</span>
        </h2>

        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl mb-8">
          {"프로젝트로 말하는 포트폴리오."}
          <br className="hidden md:block" />
          {"코드 한 줄 한 줄에 담긴 고민과 성장의 기록들."}
        </p>

        <div className="flex items-center gap-6 font-mono text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="text-foreground font-bold text-2xl">{projects.length}</span>
            <span>Projects</span>
          </div>
          <div className="w-px h-6 bg-border" />
          <div className="flex items-center gap-2">
            <span className="text-foreground font-bold text-2xl">
              {new Set(projects.flatMap((p) => p.tags)).size}
            </span>
            <span>Technologies</span>
          </div>
          <div className="w-px h-6 bg-border" />
          <div className="flex items-center gap-2">
            <span className="text-foreground font-bold text-2xl">
              {new Set(projects.map((p) => p.year)).size}
            </span>
            <span>Years</span>
          </div>
        </div>
      </div>
    </section>
  )
}
