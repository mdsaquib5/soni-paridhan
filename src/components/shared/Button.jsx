'use client';

import Link from 'next/link';
import styles from './Button.module.css';

/**
 * Button / Link with a girly shimmer-sweep on hover.
 * variant: 'primary' | 'outline' | 'maroon' | 'ghost'
 * size: 'sm' | 'md' | 'lg'
 */
export default function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  full = false,
  className = '',
  shimmer = true,
  ...rest
}) {
  const cls = [
    styles.btn,
    styles[variant],
    styles[size],
    full ? styles.full : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const inner = (
    <>
      {shimmer && <span className={styles.shine} aria-hidden="true" />}
      <span className={styles.label}>{children}</span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={cls} {...rest}>
        {inner}
      </Link>
    );
  }
  return (
    <button className={cls} {...rest}>
      {inner}
    </button>
  );
}
