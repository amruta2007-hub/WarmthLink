import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import ImpactSection from './components/ImpactSection'
import HowItWorksSection from './components/HowItWorksSection'
import AboutSection from './components/AboutSection'
import Footer from './components/Footer'
import NgoDashboard from './components/dashboard/NgoDashboard'
import './App.css'

function App() {
  // Simple state-based navigation: 'home' (landing page) or 'dashboard' (NGO dashboard)
  const [view, setView] = useState('home')

  const openDashboard = () => {
    setView('dashboard')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const backToHome = () => {
    setView('home')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  // Fade landing page sections in gently whenever the home view is active
  useEffect(() => {
    if (view !== 'home') return

    const revealItems = document.querySelectorAll('.reveal')
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('reveal--visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal--visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14, rootMargin: '0px 0px -32px 0px' }
    )

    revealItems.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [view])

  if (view === 'dashboard') {
    return <NgoDashboard onBackHome={backToHome} />
  }

  return (
    <div className="page-shell">
      {/* Subtle film-grain overlay for warmth and texture */}
      <div className="page-grain" aria-hidden="true" />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar onOpenLogin={openDashboard} />

      <main id="main-content">
        <HeroSection onGetStarted={openDashboard} />
        <ImpactSection />
        <HowItWorksSection />
        <AboutSection onGetStarted={openDashboard} />
      </main>

      <Footer />
    </div>
  )
}

export default App
