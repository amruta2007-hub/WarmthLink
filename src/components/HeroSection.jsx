import WinterVisual from './WinterVisual'

function HeroSection({ onGetStarted }) {
  return (
    <section id="home" className="hero">
      {/* Soft ambient light pools */}
      <div className="hero__glow hero__glow--left" aria-hidden="true" />
      <div className="hero__glow hero__glow--right" aria-hidden="true" />

      <div className="container hero__grid">
        {/* Left column: copy & primary actions */}
        <div className="hero__content">
          <div className="eyebrow">
            <span className="eyebrow__dot" aria-hidden="true" />
            <span>Connecting Winter Donations with People Who Need Them</span>
          </div>

          <h1 className="hero__title">
            A Little <span className="hero__title-accent">Warmth</span> Can Change a Winter.
          </h1>

          <p className="hero__description">
            Helping NGOs connect winter donations with communities that need warmth,
            through smarter donation management and meaningful distribution.
          </p>

          <div className="hero__actions">
            <button type="button" className="btn btn--primary" onClick={onGetStarted}>
              <span>Get Started</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>

            <a href="#how-it-works" className="btn btn--secondary">
              Explore How It Works
            </a>
          </div>

          <div className="hero__meta">
            <span className="hero__meta-item">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </svg>
              Hackathon prototype for NGO coordination
            </span>
            <span className="hero__meta-divider" aria-hidden="true" />
            <span className="hero__meta-item">Demo metrics clearly labelled</span>
          </div>
        </div>

        {/* Right column: atmospheric winter illustration */}
        <div className="hero__visual">
          <WinterVisual />
        </div>
      </div>
    </section>
  )
}

export default HeroSection
