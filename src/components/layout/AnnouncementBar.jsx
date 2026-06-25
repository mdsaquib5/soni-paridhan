'use client';

import { SITE } from '@/lib/site';
import styles from './AnnouncementBar.module.css';

const messages = [
  '✦ Free Pan-India Shipping on every order',
  '✦ Every kurti under ₹1000',
  `✦ Weekly Giveaway — win ${SITE.giveaway.prize}`,
  '✦ Premium Cotton · Muslin · Chinon · Designer',
  '✦ Order easily on WhatsApp',
];

export default function AnnouncementBar() {
  // Duplicated track for a seamless loop.
  const track = [...messages, ...messages];
  return (
    <div className={styles.bar} role="region" aria-label="Announcements">
      <div className={styles.track}>
        {track.map((m, i) => (
          <span key={i} className={styles.item}>{m}</span>
        ))}
      </div>
    </div>
  );
}
