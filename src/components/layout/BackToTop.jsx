'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiArrowUp } from 'react-icons/hi2';
import { FaWhatsapp } from 'react-icons/fa6';
import { whatsappChatLink } from '@/lib/whatsapp';
import styles from './BackToTop.module.css';

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toTop = () =>
    window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className={styles.dock}>
      <a
        href={whatsappChatLink()}
        target="_blank"
        rel="noopener noreferrer"
        className={`${styles.fab} ${styles.whatsapp}`}
        aria-label="Chat with us on WhatsApp"
      >
        <span className={styles.ping} aria-hidden="true" />
        <FaWhatsapp />
      </a>

      <AnimatePresence>
        {show && (
          <motion.button
            className={`${styles.fab} ${styles.top}`}
            onClick={toTop}
            aria-label="Back to top"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.25 }}
          >
            <HiArrowUp />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
