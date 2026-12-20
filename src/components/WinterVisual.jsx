/**
 * Decorative winter-night scene rendered with inline SVG and CSS animations.
 * Depicts a quiet snowy valley warmed by a glowing community shelter lantern,
 * linked by three subtle warmth nodes representing Donate -> Match -> Distribute.
 */
const SNOWFLAKES = [
  { id: 1, left: '8%', size: 3, duration: '11s', delay: '0s', opacity: 0.5 },
  { id: 2, left: '19%', size: 4, duration: '14s', delay: '-3s', opacity: 0.35 },
  { id: 3, left: '31%', size: 2.5, duration: '9.5s', delay: '-5s', opacity: 0.55 },
  { id: 4, left: '44%', size: 3.5, duration: '13s', delay: '-1.5s', opacity: 0.38 },
  { id: 5, left: '57%', size: 2.5, duration: '10.5s', delay: '-7s', opacity: 0.45 },
  { id: 6, left: '68%', size: 4, duration: '15s', delay: '-4s', opacity: 0.32 },
  { id: 7, left: '79%', size: 3, duration: '12s', delay: '-8.5s', opacity: 0.48 },
  { id: 8, left: '90%', size: 2.5, duration: '10s', delay: '-2s', opacity: 0.4 },
  { id: 9, left: '25%', size: 2, duration: '16s', delay: '-10s', opacity: 0.3 },
  { id: 10, left: '74%', size: 2, duration: '13.5s', delay: '-6s', opacity: 0.42 },
  { id: 11, left: '52%', size: 3, duration: '12.5s', delay: '-9s', opacity: 0.28 },
  { id: 12, left: '14%', size: 2.5, duration: '11.8s', delay: '-4.8s', opacity: 0.36 },
]

function WinterVisual() {
  return (
    <div className="winter-visual" aria-hidden="true">
      {/* Ambient background aura behind the frame */}
      <div className="winter-visual__aura" />

      {/* Main art frame */}
      <div className="winter-visual__frame">
        {/* Drifting CSS snowflakes */}
        <div className="winter-visual__snow">
          {SNOWFLAKES.map((flake) => (
            <span
              key={flake.id}
              className="snowflake"
              style={{
                left: flake.left,
                width: `${flake.size}px`,
                height: `${flake.size}px`,
                opacity: flake.opacity,
                animationDuration: flake.duration,
                animationDelay: flake.delay,
              }}
            />
          ))}
        </div>

        {/* Layered winter landscape SVG */}
        <svg
          viewBox="0 0 520 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="winter-visual__svg"
        >
          <defs>
            {/* Winter night sky gradient */}
            <linearGradient id="wv-sky" x1="260" y1="0" x2="260" y2="500" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#12100e" />
              <stop offset="52%" stopColor="#1b1511" />
              <stop offset="100%" stopColor="#100e0c" />
            </linearGradient>

            {/* Warm amber horizon glow behind the shelter */}
            <radialGradient id="wv-horizon-glow" cx="52%" cy="62%" r="48%">
              <stop offset="0%" stopColor="#e89c4a" stopOpacity="0.42" />
              <stop offset="42%" stopColor="#cf6f3e" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#14110f" stopOpacity="0" />
            </radialGradient>

            {/* Moon soft halo */}
            <radialGradient id="wv-moon-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f5e6cf" stopOpacity="0.28" />
              <stop offset="55%" stopColor="#e89c4a" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#12100e" stopOpacity="0" />
            </radialGradient>

            {/* Warm snow reflection under the shelter */}
            <radialGradient id="wv-snow-light" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f4be75" stopOpacity="0.34" />
              <stop offset="55%" stopColor="#cf6f3e" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#191613" stopOpacity="0" />
            </radialGradient>

            {/* Soft cream-charcoal distant hill */}
            <linearGradient id="wv-hill-far" x1="260" y1="240" x2="260" y2="390" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2a241f" />
              <stop offset="100%" stopColor="#161310" />
            </linearGradient>

            {/* Mid hill */}
            <linearGradient id="wv-hill-mid" x1="260" y1="295" x2="260" y2="430" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#231e19" />
              <stop offset="100%" stopColor="#110f0d" />
            </linearGradient>

            {/* Foreground snowdrift */}
            <linearGradient id="wv-snow-front" x1="260" y1="365" x2="260" y2="500" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#352d25" />
              <stop offset="45%" stopColor="#211c17" />
              <stop offset="100%" stopColor="#100e0c" />
            </linearGradient>

            {/* Window warm glow */}
            <linearGradient id="wv-window" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fce4b8" />
              <stop offset="100%" stopColor="#e89c4a" />
            </linearGradient>
          </defs>

          {/* Night sky */}
          <rect width="520" height="500" fill="url(#wv-sky)" />
          <rect width="520" height="500" fill="url(#wv-horizon-glow)" />

          {/* Subtle winter stars */}
          <g fill="#f5efe6">
            <circle cx="72" cy="68" r="1.3" opacity="0.55" />
            <circle cx="140" cy="46" r="1" opacity="0.4" />
            <circle cx="204" cy="92" r="1.2" opacity="0.5" />
            <circle cx="288" cy="54" r="1.5" opacity="0.6" />
            <circle cx="348" cy="108" r="1" opacity="0.35" />
            <circle cx="446" cy="76" r="1.2" opacity="0.45" />
            <circle cx="478" cy="152" r="1" opacity="0.32" />
            <circle cx="48" cy="166" r="1.1" opacity="0.38" />
            <circle cx="164" cy="148" r="0.9" opacity="0.3" />
          </g>

          {/* Soft crescent winter moon */}
          <circle cx="384" cy="102" r="76" fill="url(#wv-moon-halo)" />
          <circle cx="384" cy="102" r="24" fill="#f5e6cf" opacity="0.92" />
          <circle cx="394" cy="95" r="21" fill="#171310" />

          {/* Subtle constellation arc linking 3 warmth nodes */}
          <path
            d="M118 228 Q260 118 408 214"
            stroke="#e89c4a"
            strokeOpacity="0.28"
            strokeWidth="1.2"
            strokeDasharray="4 7"
            fill="none"
          />

          {/* Three glowing nodes along the arc */}
          <g className="winter-visual__nodes">
            <circle cx="118" cy="228" r="11" fill="#e89c4a" fillOpacity="0.14" />
            <circle cx="118" cy="228" r="4" fill="#f4be75" />

            <circle cx="262" cy="166" r="14" fill="#e89c4a" fillOpacity="0.18" />
            <circle cx="262" cy="166" r="5" fill="#f7e8d0" />

            <circle cx="408" cy="214" r="11" fill="#cf6f3e" fillOpacity="0.16" />
            <circle cx="408" cy="214" r="4" fill="#e89c4a" />
          </g>

          {/* Distant winter mountains */}
          <path
            d="M0 320 L84 242 L156 286 L248 212 L342 278 L428 224 L520 296 L520 500 L0 500 Z"
            fill="url(#wv-hill-far)"
          />

          {/* Subtle snow ridges on far peaks */}
          <path
            d="M248 212 L276 232 L259 236 L242 224 L224 234 Z"
            fill="#f5efe6"
            fillOpacity="0.18"
          />
          <path
            d="M428 224 L452 242 L434 244 L416 236 Z"
            fill="#f5efe6"
            fillOpacity="0.14"
          />
          <path
            d="M84 242 L106 260 L90 262 L70 256 Z"
            fill="#f5efe6"
            fillOpacity="0.12"
          />

          {/* Rolling mid-ground slope */}
          <path
            d="M0 356 Q130 292 268 338 T520 324 L520 500 L0 500 Z"
            fill="url(#wv-hill-mid)"
          />

          {/* Silhouette pine trees on left */}
          <g fill="#120f0c">
            <path d="M58 344 L76 290 L94 344 Z" />
            <path d="M62 322 L76 276 L90 322 Z" />
            <path d="M98 354 L112 310 L126 354 Z" />
            <path d="M101 335 L112 299 L123 335 Z" />
            <path d="M22 362 L38 312 L54 362 Z" />
          </g>

          {/* Silhouette pine trees on right */}
          <g fill="#120f0c">
            <path d="M402 350 L418 296 L434 350 Z" />
            <path d="M406 326 L418 282 L430 326 Z" />
            <path d="M446 358 L464 298 L482 358 Z" />
            <path d="M451 334 L464 286 L477 334 Z" />
            <path d="M372 352 L384 316 L396 352 Z" />
          </g>

          {/* Ground glow spilled from the warm shelter */}
          <ellipse cx="268" cy="396" rx="146" ry="38" fill="url(#wv-snow-light)" />

          {/* Cozy community winter shelter / lodge */}
          <g className="winter-visual__cabin">
            {/* Chimney with gentle smoke curl */}
            <rect x="298" y="280" width="14" height="32" rx="2" fill="#181411" />
            <path
              className="cabin-smoke"
              d="M305 275 C301 262 314 256 310 242 C307 232 318 224 314 214"
              stroke="#f5efe6"
              strokeOpacity="0.22"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
            />

            {/* Main structure */}
            <rect x="202" y="318" width="132" height="72" rx="4" fill="#1a1512" stroke="#3c3024" strokeWidth="1" />

            {/* Sloped roof with soft cream snow cap */}
            <path d="M182 326 L268 270 L354 326 L342 332 L268 284 L194 332 Z" fill="#282019" />
            <path
              d="M185 324 L268 270 L351 324"
              stroke="#f5efe6"
              strokeOpacity="0.65"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Warm glowing doorway */}
            <path d="M256 390 V356 C256 349.4 261.4 344 268 344 C274.6 344 280 349.4 280 356 V390 Z" fill="url(#wv-window)" />
            <path d="M256 390 V356 C256 349.4 261.4 344 268 344 C274.6 344 280 349.4 280 356 V390 Z" fill="#f7e8d0" opacity="0.24" />

            {/* Glowing side windows */}
            <rect x="218" y="346" width="22" height="22" rx="3" fill="url(#wv-window)" />
            <line x1="229" y1="346" x2="229" y2="368" stroke="#1a1512" strokeWidth="2" />
            <line x1="218" y1="357" x2="240" y2="357" stroke="#1a1512" strokeWidth="2" />

            <rect x="296" y="346" width="22" height="22" rx="3" fill="url(#wv-window)" />
            <line x1="307" y1="346" x2="307" y2="368" stroke="#1a1512" strokeWidth="2" />
            <line x1="296" y1="357" x2="318" y2="357" stroke="#1a1512" strokeWidth="2" />

            {/* Small hanging porch lantern */}
            <circle className="lantern-glow" cx="268" cy="336" r="10" fill="#f4be75" fillOpacity="0.28" />
            <circle cx="268" cy="336" r="2.8" fill="#fff1d6" />
          </g>

          {/* Soft foreground snowdrift */}
          <path
            d="M0 402 Q116 376 268 394 T520 388 L520 500 L0 500 Z"
            fill="url(#wv-snow-front)"
          />
          <path
            d="M0 402 Q116 376 268 394 T520 388"
            stroke="#f5efe6"
            strokeOpacity="0.16"
            strokeWidth="1.5"
            fill="none"
          />

          {/* Winding warm path from shelter door into foreground */}
          <path
            d="M258 393 C248 418 228 438 242 462 C250 476 264 488 270 500 L296 500 C288 482 268 468 264 452 C260 436 274 416 278 393 Z"
            fill="#e89c4a"
            fillOpacity="0.14"
          />

          {/* Very subtle second frost line */}
          <path
            d="M0 448 Q160 426 310 446 T520 438"
            stroke="#f5efe6"
            strokeOpacity="0.06"
            strokeWidth="1.2"
            fill="none"
          />
        </svg>

        {/* Subtle editorial frame caption */}
        <div className="winter-visual__caption">
          <span className="winter-visual__dot" />
          <span>Donate · Match · Distribute</span>
        </div>
      </div>

      {/* Tiny decorative floating corner pill */}
      <div className="winter-visual__tag">
        <span className="winter-visual__tag-label">Winter Coordination</span>
        <span className="winter-visual__tag-sub">Prototype preview</span>
      </div>
    </div>
  )
}

export default WinterVisual
