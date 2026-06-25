'use client';

import { motion } from 'framer-motion';
import Alpona from './Alpona';
import styles from './SectionTitle.module.css';

/**
 * Reusable section heading.
 * eyebrow: small uppercase label (optional)
 * bn: Bengali word shown alongside the eyebrow (optional)
 * align: 'center' | 'left'
 */
export default function SectionTitle({
  eyebrow,
  bn,
  title,
  subtitle,
  align = 'center',
  divider = true,
}) {
  return (
    <motion.header
      className={`${styles.head} ${align === 'left' ? styles.left : styles.center}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {(eyebrow || bn) && (
        <p className={styles.eyebrow}>
          {bn && <span className="bn">{bn}</span>}
          {bn && eyebrow && <span className={styles.dot} aria-hidden="true">•</span>}
          {eyebrow && <span>{eyebrow}</span>}
        </p>
      )}
      <h2 className={styles.title}>{title}</h2>
      {divider && <Alpona type="divider" className={styles.divider} />}
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </motion.header>
  );
}
