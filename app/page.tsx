import { Header } from "@/components/header"
import { ProjectCarousel } from "@/components/project-carousel"

export default function Page() {
  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      <Header />
      <main className="flex-1 min-h-0">
        <ProjectCarousel />
      </main>
    </div>
  )
}
