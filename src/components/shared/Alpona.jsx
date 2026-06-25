'use client';

/**
 * Alpona — the brand's signature element.
 * Bengali folk floor-art rendered as gold line-art. Used as section
 * dividers, hero decoration and corner flourishes.
 *
 * type: 'divider' | 'bloom' | 'corner'
 */
export default function Alpona({ type = 'bloom', className = '', strokeWidth = 1.4, ...rest }) {
  const stroke = 'currentColor';

  if (type === 'divider') {
    return (
      <svg
        className={className}
        viewBox="0 0 320 40"
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        aria-hidden="true"
        {...rest}
      >
        <path d="M0 20h120" strokeLinecap="round" opacity="0.55" />
        <path d="M200 20h120" strokeLinecap="round" opacity="0.55" />
        <g strokeLinecap="round" strokeLinejoin="round">
          <circle cx="160" cy="20" r="6" />
          <circle cx="160" cy="20" r="11" opacity="0.6" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <path
              key={a}
              d="M160 20 q 8 -8 0 -17 q -8 9 0 17"
              transform={`rotate(${a} 160 20)`}
              opacity="0.85"
            />
          ))}
          <circle cx="138" cy="20" r="2.2" fill="currentColor" stroke="none" />
          <circle cx="182" cy="20" r="2.2" fill="currentColor" stroke="none" />
        </g>
      </svg>
    );
  }

  if (type === 'corner') {
    return (
      <svg
        className={className}
        viewBox="0 0 120 120"
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        {...rest}
      >
        <path d="M6 114 C 6 60 60 6 114 6" opacity="0.5" />
        <path d="M18 114 C 18 70 70 18 114 18" opacity="0.35" />
        <path d="M10 70 q 18 -6 24 -24 q 6 18 24 24 q -18 6 -24 24 q -6 -18 -24 -24Z" />
        <circle cx="34" cy="70" r="3" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  // bloom — circular floral mandala
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      <circle cx="60" cy="60" r="8" />
      <circle cx="60" cy="60" r="15" opacity="0.6" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <g key={a} transform={`rotate(${a} 60 60)`}>
          <path d="M60 52 q 12 -14 0 -34 q -12 20 0 34" opacity="0.9" />
          <circle cx="60" cy="20" r="2.4" fill="currentColor" stroke="none" />
        </g>
      ))}
      {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((a) => (
        <path
          key={a}
          d="M60 45 q 5 -8 0 -16 q -5 8 0 16"
          transform={`rotate(${a} 60 60)`}
          opacity="0.55"
        />
      ))}
    </svg>
  );
}
