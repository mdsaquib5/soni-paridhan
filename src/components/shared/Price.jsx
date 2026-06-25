'use client';

import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import { formatINR, discountPercent } from '@/lib/format';
import styles from './Price.module.css';

export function Price({ price, mrp, size = 'md' }) {
  const off = discountPercent(mrp, price);
  return (
    <div className={`${styles.price} ${styles[size]}`}>
      <span className={styles.now}>{formatINR(price)}</span>
      {mrp && mrp > price && <span className={styles.mrp}>{formatINR(mrp)}</span>}
      {off > 0 && <span className={styles.off}>{off}% off</span>}
    </div>
  );
}

export function Rating({ value = 0, reviews, size = 'md' }) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (value >= i) stars.push(<FaStar key={i} />);
    else if (value >= i - 0.5) stars.push(<FaStarHalfAlt key={i} />);
    else stars.push(<FaRegStar key={i} />);
  }
  return (
    <div className={`${styles.rating} ${styles[size]}`} aria-label={`Rated ${value} out of 5`}>
      <span className={styles.stars}>{stars}</span>
      <span className={styles.value}>{value.toFixed(1)}</span>
      {reviews != null && <span className={styles.reviews}>({reviews})</span>}
    </div>
  );
}
