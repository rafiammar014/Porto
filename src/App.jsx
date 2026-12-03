import { useState } from 'react'

import BackgroundLayers from './components/background/BackgroundLayers'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Projects from './components/sections/Projects'
import Experience from './components/sections/Experience'
import Contact from './components/sections/Contact'
import ProjectModal from './components/modals/ProjectModal'
import CVModal from './components/modals/CVModal'

import { navLinks } from './data/portfolioData'
import { useScrollSpy } from './hooks/useScrollSpy'

const SECTION_IDS = navLinks.map((l) => l.id)

export default function App() {
  const activeId = useScrollSpy(SECTION_IDS)

  const [cvOpen, setCvOpen] = useState(false)
  const [activeProject, setActiveProject] = useState(null)

  return (
    <div className="relative min-h-screen">
      {/* Latar parallax berlapis */}
      <BackgroundLayers />

      <Navbar activeId={activeId} onOpenCV={() => setCvOpen(true)} />

      <main>
        <Hero onOpenCV={() => setCvOpen(true)} />
        <About />
        <Projects onOpenProject={setActiveProject} />
        <Experience onOpenCV={() => setCvOpen(true)} />
        <Contact />
      </main>

      <Footer />

      {/* Modals */}
      <ProjectModal
        project={activeProject}
        open={Boolean(activeProject)}
        onClose={() => setActiveProject(null)}
      />

      <CVModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  )
}
