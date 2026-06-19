import { AboutSection } from './components/AboutSection'
import { CtaSection, ToolsSection } from './components/CtaSection'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { MarqueeSection } from './components/MarqueeSection'
import { ProjectsSection } from './components/ProjectsSection'
import { ServicesSection } from './components/ServicesSection'

export default function App() {
  return (
    <div className="overflow-x-clip bg-[#0C0C0C]">
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <CtaSection />
      <ToolsSection />
      <Footer />
    </div>
  )
}
