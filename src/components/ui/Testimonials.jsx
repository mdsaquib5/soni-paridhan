'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa6';
import SectionTitle from '@/components/shared/SectionTitle';
import { testimonials } from '@/data/categories';
import styles from './Testimonials.module.css';

const ease = [0.22, 1, 0.36, 1];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const count = testimonials.length;

  const go = useCallback(
    (next) => {
      setDir(next > index || (index === count - 1 && next === 0) ? 1 : -1);
      setIndex((next + count) % count);
    },
    [index, count]
  );

  // auto-advance, pauses on hover via CSS-less approach using a ref flag
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setDir(1);
      setIndex((i) => (i + 1) % count);
    }, 5000);
    return () => clearInterval(t);
  }, [paused, count]);

  const t = testimonials[index];

  return (
    <section className={styles.wrap}>
      <div className="container">
        <SectionTitle
          eyebrow="Customer love"
          bn="ভালোবাসা"
          title="In their own words"
          subtitle="From Salt Lake to Delhi — a few notes from women who wear Soni Paridhan."
        />

        <div
          className={styles.stage}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <button
            className={`${styles.arrow} ${styles.left}`}
            onClick={() => go(index - 1)}
            aria-label="Previous testimonial"
          >
            <FaChevronLeft />
          </button>

          <div className={styles.viewport}>
            <AnimatePresence mode="wait" custom={dir}>
              <motion.figure
                key={index}
                className={styles.card}
                custom={dir}
                initial={{ opacity: 0, x: dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -40 }}
                transition={{ duration: 0.45, ease }}
              >
                <div className={styles.stars} aria-label={`${t.rating} out of 5`}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
                <blockquote className={styles.text}>&ldquo;{t.text}&rdquo;</blockquote>
                <figcaption className={styles.who}>
                  <span className={styles.name}>{t.name}</span>
                  <span className={styles.city}>{t.city}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <button
            className={`${styles.arrow} ${styles.right}`}
            onClick={() => go(index + 1)}
            aria-label="Next testimonial"
          >
            <FaChevronRight />
          </button>
        </div>

        <div className={styles.dots}>
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === index ? styles.dotOn : ''}`}
              onClick={() => go(i)}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
