import { useCallback, useRef, useState } from 'react'
import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { PlatformSection } from './components/PlatformSection'
import { HowItWorksSection } from './components/HowItWorksSection'
import { PricingSection } from './components/PricingSection'
import { FaqSection } from './components/FaqSection'
import { Footer } from './components/Footer'
import { PilotDialog } from './components/PilotDialog'

export function App() {
  const [pilotOpen, setPilotOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  const handleOpenPilot = useCallback((trigger: HTMLButtonElement | null) => {
    triggerRef.current = trigger
    setPilotOpen(true)
  }, [])

  const handleClosePilot = useCallback(() => {
    setPilotOpen(false)
  }, [])

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Header onOpenPilot={handleOpenPilot} />

      <main id="main-content">
        <HeroSection onOpenPilot={handleOpenPilot} />
        <AboutSection />
        <PlatformSection />
        <HowItWorksSection />
        <PricingSection onOpenPilot={handleOpenPilot} />
        <FaqSection />
      </main>

      <Footer onOpenPilot={handleOpenPilot} />

      <PilotDialog
        isOpen={pilotOpen}
        onClose={handleClosePilot}
        triggerRef={triggerRef}
      />
    </div>
  )
}

export default App
