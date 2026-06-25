'use client';

import Link from 'next/link';
import Alpona from './Alpona';
import { SITE } from '@/lib/site';
import styles from './Logo.module.css';

export default function Logo({ light = false, compact = false }) {
  return (
    <Link href="/" className={`${styles.logo} ${light ? styles.light : ''}`} aria-label={`${SITE.name} — home`}>
      <span className={styles.mark}>
        <Alpona type="bloom" strokeWidth={2} />
      </span>
      <span className={styles.words}>
        <span className={styles.name}>{SITE.name}</span>
        {!compact && <span className={styles.sub}>Designer Kurti</span>}
      </span>
    </Link>
  );
}
