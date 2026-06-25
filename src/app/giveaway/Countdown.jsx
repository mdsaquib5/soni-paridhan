'use client';

import { useEffect, useState } from 'react';
import styles from './Giveaway.module.css';

// The brand runs a *weekly* giveaway, so instead of counting down to a single
// fixed date (which would soon be in the past), we count down to the end of
// the current week's draw — the upcoming Sunday at 8pm IST. Always valid,
// always a little bit of urgency. Computed on the client to avoid any
// server/client hydration mismatch.
function nextDrawDate() {
  const now = new Date();
  const d = new Date(now);
  const day = d.getDay(); // 0 = Sun
  const daysUntilSun = (7 - day) % 7;
  d.setDate(d.getDate() + daysUntilSun);
  d.setHours(20, 0, 0, 0);
  if (d.getTime() <= now.getTime()) d.setDate(d.getDate() + 7);
  return d;
}

function diff(target) {
  const ms = Math.max(0, target.getTime() - Date.now());
  const total = Math.floor(ms / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

export default function Countdown() {
  const [mounted, setMounted] = useState(false);
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    setMounted(true);
    const target = nextDrawDate();
    const tick = () => setTime(diff(target));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: 'Days', bn: 'দিন', value: time.days },
    { label: 'Hrs', bn: 'ঘণ্টা', value: time.hours },
    { label: 'Min', bn: 'মিনিট', value: time.minutes },
    { label: 'Sec', bn: 'সেকেন্ড', value: time.seconds },
  ];

  return (
    <div className={styles.countdown} aria-label="Time left for this week's draw">
      {units.map((u) => (
        <div key={u.label} className={styles.unit}>
          <span className={styles.num}>
            {mounted ? String(u.value).padStart(2, '0') : '--'}
          </span>
          <span className={styles.unitLabel}>{u.label}</span>
        </div>
      ))}
    </div>
  );
}
