'use client';

import { FaMinus, FaPlus } from 'react-icons/fa6';
import styles from './QuantityStepper.module.css';

export default function QuantityStepper({ value, onChange, min = 1, max = 10, size = 'md' }) {
  const dec = () => onChange(Math.max(min, value - 1));
  const inc = () => onChange(Math.min(max, value + 1));

  return (
    <div className={`${styles.stepper} ${styles[size]}`}>
      <button type="button" onClick={dec} aria-label="Decrease quantity" disabled={value <= min}>
        <FaMinus />
      </button>
      <span className={styles.value} aria-live="polite">{value}</span>
      <button type="button" onClick={inc} aria-label="Increase quantity" disabled={value >= max}>
        <FaPlus />
      </button>
    </div>
  );
}
