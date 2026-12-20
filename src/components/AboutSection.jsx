const PILLARS = [
  {
    title: 'Centralized winter inventory',
    text: 'Replace scattered spreadsheets and group chats with one calm, structured view of coats, blankets, and thermal essentials.',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    title: 'Need-first matching',
    text: 'Understand what each neighborhood actually needs before dispatch, helping teams send the right items to the right communities faster.',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Clear distribution tracking',
    text: 'Keep volunteers and partner NGOs aligned with transparent status updates from donation intake to completed handoff.',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
]

function AboutSection({ onGetStarted }) {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="about__grid">
          {/* Left story column */}
          <div className="about__story reveal">
            <span className="section-kicker">About WarmthLink</span>
            <h2 className="section-title">
              Warmth shouldn&apos;t wait behind messy coordination.
            </h2>

            <p className="about__paragraph">
              Every winter, generous people donate thousands of coats, blankets, and
              warm essentials — yet NGOs often struggle to sort what is available,
              match it to urgent neighborhood requests, and track where supplies end up.
            </p>

            <p className="about__paragraph">
              <strong>WarmthLink</strong> exists to close that gap. Designed as a
              focused coordination layer for winter relief, it helps NGOs manage
              donations more efficiently, reduce unnecessary delays, and ensure warmth
              reaches the communities that need it most.
            </p>

            <div className="about__callout">
              <p className="about__quote">
                &ldquo;A thoughtful workflow turns seasonal generosity into reliable,
                dignified winter support.&rdquo;
              </p>
              <span className="about__quote-note">WarmthLink Hackathon Mission</span>
            </div>
          </div>

          {/* Right pillars panel */}
          <div className="about__panel reveal">
            <div className="about__panel-header">
              <span className="about__panel-label">How it helps NGOs</span>
              <span className="about__panel-tag">Efficiency &amp; Care</span>
            </div>

            <div className="about__pillars">
              {PILLARS.map((pillar) => (
                <div key={pillar.title} className="pillar">
                  <span className="pillar__icon">{pillar.icon}</span>
                  <div className="pillar__body">
                    <h3 className="pillar__title">{pillar.title}</h3>
                    <p className="pillar__text">{pillar.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Soft closing call-to-action strip */}
        <div className="cta-strip reveal">
          <div className="cta-strip__glow" aria-hidden="true" />
          <div className="cta-strip__content">
            <h2 className="cta-strip__title">
              Ready to explore how WarmthLink connects care with need?
            </h2>
            <p className="cta-strip__text">
              Review the concept workflow and see how NGOs could coordinate winter
              relief from one unified space.
            </p>
          </div>
          <div className="cta-strip__actions">
            <button type="button" className="btn btn--primary" onClick={onGetStarted}>
              View Concept Preview
            </button>
            <a href="#how-it-works" className="btn btn--secondary">
              Back to Steps
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
