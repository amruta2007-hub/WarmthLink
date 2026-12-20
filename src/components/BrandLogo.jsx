import { useId } from 'react'

/**
 * Custom WarmthLink brand icon (lantern flame + interlocking warmth core).
 * Uses useId() so gradient IDs stay unique when rendered in both Navbar and Footer.
 */
function BrandLogo({ showWordmark = true, size = 34 }) {
  const uniqueId = useId()
  const bgId = `wl-bg-${uniqueId}`
  const flameId = `wl-flame-${uniqueId}`

  return (
    <span className="brand-logo">
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="brand-logo__mark"
      >
        <defs>
          <linearGradient id={bgId} x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#231c16" />
            <stop offset="100%" stopColor="#12100d" />
          </linearGradient>
          <linearGradient id={flameId} x1="12" y1="10" x2="28" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f9dcab" />
            <stop offset="50%" stopColor="#e89c4a" />
            <stop offset="100%" stopColor="#c96838" />
          </linearGradient>
        </defs>

        {/* Rounded warm charcoal frame */}
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="11"
          fill={`url(#${bgId})`}
          stroke="rgba(232, 156, 74, 0.38)"
          strokeWidth="1.2"
        />

        {/* Outer flame / shelter silhouette */}
        <path
          d="M20 8.5C16.2 13 12 16.9 12 22.1C12 26.6 15.6 30.2 20 30.2C24.4 30.2 28 26.6 28 22.1C28 16.9 23.8 13 20 8.5Z"
          fill={`url(#${flameId})`}
        />

        {/* Inner linking arch */}
        <path
          d="M15.8 22.8C15.8 25.1 17.7 27 20 27C22.3 27 24.2 25.1 24.2 22.8C24.2 20.8 22.1 18.7 20 16.5C17.9 18.7 15.8 20.8 15.8 22.8Z"
          fill="#171310"
          fillOpacity="0.82"
        />

        {/* Soft glowing spark core */}
        <circle cx="20" cy="23.1" r="2.2" fill="#f7e8d0" />
      </svg>

      {showWordmark && (
        <span className="brand-logo__text">
          Warmth<span className="brand-logo__accent">Link</span>
        </span>
      )}
    </span>
  )
}

export default BrandLogo
