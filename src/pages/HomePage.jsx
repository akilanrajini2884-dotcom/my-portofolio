import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { profile } from '../data/profile.js'
import { useDocumentMeta } from '../hooks/useDocumentMeta.js'
import { AboutSection } from '../sections/AboutSection.jsx'
import { AchievementsSection } from '../sections/AchievementsSection.jsx'
import { ContactSection } from '../sections/ContactSection.jsx'
import { HeroSection } from '../sections/HeroSection.jsx'
import { ProjectsSection } from '../sections/ProjectsSection.jsx'
import { ResumeSection } from '../sections/ResumeSection.jsx'
import { SkillsSection } from '../sections/SkillsSection.jsx'

export default function HomePage() {
  useDocumentMeta({
    description: profile.bio,
  })

  const location = useLocation()

  // Handle cross-route hash navigation (e.g., /projects/:slug -> /#projects)
  useEffect(() => {
    if (!location.hash) return
    const id = location.hash.replace('#', '')
    const target = document.getElementById(id)
    if (target) {
      window.setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 80)
    }
  }, [location.hash])

  return (
    <main id="main-content" className="relative">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <AchievementsSection />
      <ResumeSection />
      <ContactSection />
    </main>
  )
}
