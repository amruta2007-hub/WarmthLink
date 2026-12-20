import { useEffect, useRef } from 'react'

/**
 * Accessible native <dialog> modal used for honest prototype notices.
 * Does NOT implement fake login or submit any credentials.
 */
function InfoModal({ mode, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (mode && !dialog.open) {
      dialog.showModal()
    } else if (!mode && dialog.open) {
      dialog.close()
    }
  }, [mode])

  // Close dialog when clicking on the dark backdrop outside the card
  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      onClose()
    }
  }

  const handleJump = (sectionId) => {
    onClose()
    const target = document.getElementById(sectionId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const isLogin = mode === 'login'

  return (
    <dialog
      ref={dialogRef}
      className="info-modal"
      aria-labelledby="info-modal-title"
      onCancel={onClose}
      onClick={handleBackdropClick}
    >
      <div className="info-modal__card">
        <button
          type="button"
          className="info-modal__close"
          onClick={onClose}
          aria-label="Close dialog"
        >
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
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        <span className="demo-badge">
          {isLogin ? 'PLANNED FEATURE' : 'HACKATHON PROTOTYPE'}
        </span>

        <h2 id="info-modal-title" className="info-modal__title">
          {isLogin
            ? 'NGO Portal Login Is Coming Next'
            : 'Welcome to the WarmthLink Concept'}
        </h2>

        <p className="info-modal__text">
          {isLogin
            ? 'This landing page is a frontend prototype for the WarmthLink hackathon project. Real authentication and NGO dashboards are not connected yet, so no fake login or credentials are collected here.'
            : 'WarmthLink helps NGOs coordinate winter relief in three simple steps: Donate, Match, and Distribute. Feel free to explore the sample demo metrics and workflow overview below.'}
        </p>

        <div className="info-modal__actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => handleJump('how-it-works')}
          >
            Explore How It Works
          </button>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => handleJump('impact')}
          >
            See Demo Metrics
          </button>
        </div>
      </div>
    </dialog>
  )
}

export default InfoModal
