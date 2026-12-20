const STEPS = [
  {
    number: '01',
    title: 'Donate',
    summary: 'NGOs manage available winter essentials.',
    description:
      'Log jackets, blankets, gloves, and thermal wear with clear quantities, sizes, and condition so every team sees what is ready to share.',
    accent: 'amber',
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5" />
        <path d="M12 22V12" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Match',
    summary: 'Connect available donations with community requirements.',
    description:
      'Align stored supplies with community requests based on urgency, item type, and location — reducing waste and speeding up decisions.',
    accent: 'cream',
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Distribute',
    summary: 'Track allocations and distribution progress.',
    description:
      'Follow every allocation from packed bundle to neighborhood handoff, keeping volunteers and partner teams aligned through the coldest nights.',
    accent: 'ember',
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
        <path d="M15 18H9" />
        <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
        <circle cx="17" cy="18" r="2" />
        <circle cx="7" cy="18" r="2" />
      </svg>
    ),
  },
]

function HowItWorksSection() {
  return (
    <section id="how-it-works" className="section how-it-works">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-kicker">How It Works</span>
          <h2 className="section-title">From Surplus to Shelter in Three Clear Steps</h2>
          <p className="section-subtitle">
            WarmthLink turns scattered winter drives into a thoughtful, traceable flow
            built around how NGOs actually operate on the ground.
          </p>
        </div>

        <div className="steps-wrapper reveal">
          {/* Decorative connecting line across desktop cards */}
          <div className="steps-connector" aria-hidden="true" />

          <div className="steps-grid">
            {STEPS.map((step) => (
              <article
                key={step.number}
                className={`step-card step-card--${step.accent}`}
              >
                <div className="step-card__header">
                  <span className="step-card__icon">{step.icon}</span>
                  <span className="step-card__number">{step.number}</span>
                </div>

                <h3 className="step-card__title">{step.title}</h3>
                <p className="step-card__summary">{step.summary}</p>
                <p className="step-card__description">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorksSection
