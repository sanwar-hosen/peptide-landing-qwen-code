// Reusable Vial SVG component
export function VialSVG({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="capGrad2" x1="40" y1="0" x2="120" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4a4a5a" />
          <stop offset="0.5" stopColor="#6a6a7a" />
          <stop offset="1" stopColor="#3a3a4a" />
        </linearGradient>
        <linearGradient id="glassGrad2" x1="50" y1="60" x2="110" y2="280" gradientUnits="userSpaceOnUse">
          <stop stopColor="rgba(255,255,255,0.15)" />
          <stop offset="0.3" stopColor="rgba(255,255,255,0.08)" />
          <stop offset="0.7" stopColor="rgba(255,255,255,0.05)" />
          <stop offset="1" stopColor="rgba(255,255,255,0.1)" />
        </linearGradient>
        <linearGradient id="powderGrad2" x1="65" y1="180" x2="95" y2="270" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e8e8f0" />
          <stop offset="1" stopColor="#c8c8d8" />
        </linearGradient>
        <linearGradient id="labelGrad2" x1="55" y1="100" x2="105" y2="170" gradientUnits="userSpaceOnUse">
          <stop stopColor="rgba(0,212,255,0.9)" />
          <stop offset="1" stopColor="rgba(167,139,250,0.9)" />
        </linearGradient>
        <filter id="glow2">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      {/* Glass body */}
      <path
        d="M55 60 L55 30 Q55 15 65 15 L95 15 Q105 15 105 30 L105 60 L115 280 Q115 305 95 305 L65 305 Q45 305 45 280 L55 60Z"
        fill="url(#glassGrad2)"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="1"
      />

      {/* Glass reflection */}
      <path
        d="M60 65 L60 280 Q60 295 70 295"
        stroke="rgba(255,255,255,0.15)"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />

      {/* Cap */}
      <rect x="52" y="8" width="56" height="22" rx="4" fill="url(#capGrad2)" />
      <rect x="55" y="12" width="50" height="4" rx="2" fill="rgba(255,255,255,0.1)" />

      {/* Label background */}
      <rect x="58" y="100" width="44" height="60" rx="4" fill="rgba(0,0,0,0.4)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />

      {/* Label - Brand name */}
      <text x="80" y="120" textAnchor="middle" fill="url(#labelGrad2)" fontSize="10" fontWeight="bold" fontFamily="system-ui">
        PepZen
      </text>

      {/* Label - Product name */}
      <text x="80" y="138" textAnchor="middle" fill="white" fontSize="13" fontWeight="bold" fontFamily="system-ui">
        BPC-157
      </text>

      {/* Label - Dosage */}
      <text x="80" y="153" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="8" fontFamily="system-ui">
        10 mg
      </text>

      {/* Label - decorative line */}
      <line x1="65" y1="160" x2="95" y2="160" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />

      {/* Powder inside */}
      <ellipse cx="80" cy="260" rx="25" ry="35" fill="url(#powderGrad2)" opacity="0.7" />

      {/* Small glowing particles around vial */}
      <circle cx="40" cy="150" r="2" fill="#00d4ff" opacity="0.6" filter="url(#glow2)" />
      <circle cx="120" cy="120" r="1.5" fill="#a78bfa" opacity="0.5" filter="url(#glow2)" />
      <circle cx="35" cy="200" r="1" fill="#00d4ff" opacity="0.4" filter="url(#glow2)" />
      <circle cx="125" cy="180" r="2" fill="#a78bfa" opacity="0.4" filter="url(#glow2)" />
      <circle cx="45" cy="100" r="1.5" fill="#00d4ff" opacity="0.5" filter="url(#glow2)" />
    </svg>
  );
}
