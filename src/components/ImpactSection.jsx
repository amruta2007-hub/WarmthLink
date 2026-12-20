import { useEffect, useRef, useState } from 'react'

/**
 * Sample DEMO statistics displayed on the landing page.
 * These are illustrative placeholder values for the hackathon prototype.
 */
const DEMO_STATS = [
  {
    id: 'essentials',
    target: 12480,
    suffix: '+',
    label: 'Winter essentials collected',
    detail: 'Sample count of coats, blankets, scarves, and thermal kits.',
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23Z" />
      </svg>
    ),
  },
  {
    id: 'requests',
    target: 1840,
    suffix: '',
    label: 'Community requests',
    detail: 'Sample neighborhood requests logged by local relief teams.',
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    id: 'partners',
    target: 38,
    suffix: '',
    label: 'NGO partners',
    detail: 'Sample count of organizations coordinating winter relief.',
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m11 17 2 2a1 1 0 1 0 3-3" />
        <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
        <path d="m21 3 1 11h-2" />
        <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
        <path d="M3 4h8" />
      </svg>
    ),
  },
]

function StatCard({ stat, shouldAnimate }) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (!shouldAnimate) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const duration = prefersReduced ? 0 : 1100
    const startTime = performance.now()
    let frameId

    const step = (now) => {
      if (duration === 0) {
        setDisplayValue(stat.target)
        return
      }

      const progress = Math.min((now - startTime) / duration, 1)
      // Ease-out curve so the count slows gracefully at the end
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayValue(Math.round(stat.target * eased))

      if (progress < 1) {
        frameId = requestAnimationFrame(step)
      }
    }

    frameId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frameId)
  }, [shouldAnimate, stat.target])

  return (
    <article className="stat-card">
      <div className="stat-card__top">
        <span className="stat-card__icon">{stat.icon}</span>
        <span className="demo-badge">DEMO DATA</span>
      </div>

      <p className="stat-card__value">
        {displayValue.toLocaleString()}
        <span className="stat-card__suffix">{stat.suffix}</span>
      </p>

      <h3 className="stat-card__label">{stat.label}</h3>
      <p className="stat-card__detail">{stat.detail}</p>
    </article>
  )
}

function ImpactSection() {
  const sectionRef = useRef(null)
  const [hasEntered, setHasEntered] = useState(false)

  // Start count-up when the Impact section enters the viewport
  useEffect(() => {
    const node = sectionRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasEntered(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="impact" className="section impact" ref={sectionRef}>
      <div className="container">
        <div className="section-header section-header--center reveal">
          <span className="demo-banner-pill">
            <span className="demo-banner-pill__dot" aria-hidden="true" />
            Demo Statistics · Sample Data Only
          </span>

          <h2 className="section-title">Designed to Measure Real Winter Relief</h2>
          <p className="section-subtitle">
            Below is a preview of the key metrics NGOs can monitor once connected.
            All numbers shown are illustrative sample values for this prototype.
          </p>
        </div>

        <div className="impact__grid reveal">
          {DEMO_STATS.map((stat) => (
            <StatCard key={stat.id} stat={stat} shouldAnimate={hasEntered} />
          ))}
        </div>

        <p className="impact__disclaimer reveal">
          <strong>Note:</strong> These figures are sample demo data created for the
          WarmthLink hackathon showcase and do not represent live or verified donations.
        </p>
      </div>
    </section>
  )
}

export default ImpactSection
