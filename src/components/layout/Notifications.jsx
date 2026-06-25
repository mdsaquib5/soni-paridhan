'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { FaCheck } from 'react-icons/fa6';
import { HiOutlineShoppingBag } from 'react-icons/hi2';
import { FaHeart } from 'react-icons/fa6';
import { HiXMark } from 'react-icons/hi2';
import { useUIStore } from '@/store/uiStore';
import styles from './Notifications.module.css';

const ICONS = {
  cart: <HiOutlineShoppingBag />,
  wish: <FaHeart />,
  success: <FaCheck />,
};

export default function Notifications() {
  const notifications = useUIStore((s) => s.notifications);
  const dismiss = useUIStore((s) => s.dismiss);

  return (
    <div className={styles.stack} role="status" aria-live="polite">
      <AnimatePresence>
        {notifications.map((n) => (
          <motion.div
            key={n.id}
            className={`${styles.toast} ${styles[n.type] || ''}`}
            initial={{ opacity: 0, x: 60, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 60, scale: 0.9 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            layout
          >
            <span className={styles.iconWrap}>
              {/* sonar rings */}
              <span className={styles.ring} aria-hidden="true" />
              <span className={`${styles.ring} ${styles.ringDelay}`} aria-hidden="true" />
              <span className={styles.icon}>{ICONS[n.type] || ICONS.success}</span>
            </span>
            <span className={styles.text}>
              <strong>{n.title}</strong>
              {n.message && <span className={styles.msg}>{n.message}</span>}
            </span>
            <button className={styles.close} onClick={() => dismiss(n.id)} aria-label="Dismiss">
              <HiXMark />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
