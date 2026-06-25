'use client';

import styles from './ProductImage.module.css';

/**
 * Renders an on-brand artwork tile for a product.
 * - If `src` is given, shows the real photo (object-fit: cover).
 * - Otherwise draws a themed gradient + folk motif placeholder so the
 *   store looks polished on first deploy with zero broken images.
 *
 * Swap in real photos later: add `image: "/products/name.jpg"` to a product
 * (file goes in /public/products) and pass it as `src`.
 */
export default function ProductImage({
  src,
  alt = '',
  theme = 'cream',
  motif = 'floral',
  label,
  className = '',
}) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={alt} className={`${styles.photo} ${className}`} loading="lazy" />
    );
  }

  return (
    <div className={`${styles.art} theme-${theme} ${className}`} role="img" aria-label={alt || label}>
      <Motif motif={motif} />
      {label && <span className={styles.label}>{label}</span>}
      <span className={styles.grain} aria-hidden="true" />
    </div>
  );
}

function Motif({ motif }) {
  if (motif === 'paisley') {
    return (
      <svg className={styles.motif} viewBox="0 0 200 240" fill="none" aria-hidden="true">
        <g stroke="var(--tink)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.85">
          <path d="M100 30 C 150 40 165 110 120 150 C 95 172 70 160 72 130 C 74 108 96 104 104 120" />
          <path d="M100 46 C 138 56 150 110 116 142" opacity="0.6" />
          {[60, 120, 180].map((y) => (
            <g key={y} transform={`translate(${(y % 80) + 30} ${y + 30})`} opacity="0.7">
              <circle cx="0" cy="0" r="3" fill="var(--tink)" stroke="none" />
              <path d="M0 -10 q 7 -8 0 -18 q -7 10 0 18" />
            </g>
          ))}
        </g>
      </svg>
    );
  }

  if (motif === 'lines') {
    return (
      <svg className={styles.motif} viewBox="0 0 200 240" fill="none" aria-hidden="true">
        <g stroke="var(--tink)" strokeWidth="1.5" opacity="0.6">
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={i} x1={20 + i * 20} y1="20" x2={20 + i * 20} y2="220" />
          ))}
          {Array.from({ length: 5 }).map((_, i) => (
            <line key={`h${i}`} x1="20" y1={40 + i * 40} x2="180" y2={40 + i * 40} opacity="0.4" />
          ))}
        </g>
      </svg>
    );
  }

  // floral (default) — scattered blooms
  return (
    <svg className={styles.motif} viewBox="0 0 200 240" fill="none" aria-hidden="true">
      <g stroke="var(--tink)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.8">
        {[
          [60, 70, 1],
          [140, 120, 0.85],
          [85, 180, 0.7],
        ].map(([cx, cy, s], idx) => (
          <g key={idx} transform={`translate(${cx} ${cy}) scale(${s})`}>
            {[0, 72, 144, 216, 288].map((a) => (
              <path key={a} d="M0 -6 q 9 -10 0 -22 q -9 12 0 22" transform={`rotate(${a})`} />
            ))}
            <circle cx="0" cy="0" r="3.4" fill="var(--tink)" stroke="none" />
          </g>
        ))}
        <path d="M30 210 q 40 -30 80 -8 q 30 16 60 -6" opacity="0.4" />
      </g>
    </svg>
  );
}
