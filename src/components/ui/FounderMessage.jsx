'use client';

import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa6';
import Alpona from '@/components/shared/Alpona';
import ProductImage from '@/components/shared/ProductImage';
import styles from './FounderMessage.module.css';

const ease = [0.22, 1, 0.36, 1];

export default function FounderMessage() {
  return (
    <section className={styles.wrap}>
      <div className={`container ${styles.inner}`}>
        <motion.div
          className={styles.card}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.6, ease }}
        >
          <Alpona type="corner" className={styles.corner} />

          <div className={styles.portrait}>
            <ProductImage theme="cream" motif="floral" alt="Soni, founder of Soni Paridhan" />
            <span className={styles.ring} aria-hidden="true" />
          </div>

          <div className={styles.body}>
            <FaQuoteLeft className={styles.quote} />
            <p className={styles.eyebrow}>
              <span className="bn">প্রতিষ্ঠাতার কথা</span> · A note from the founder
            </p>
            <blockquote className={styles.message}>
              I started Soni Paridhan from my home in Madhyamgram, stitching together the kind of
              kurtis I always wished I could find — beautiful, comfortable, and kind to the budget.
              Every order that comes through still makes me smile. When you wear one of our pieces, a
              little bit of Kolkata&apos;s love travels with it.
            </blockquote>

            <div className={styles.sign}>
              <span className={styles.name}>Soni</span>
              <span className={styles.role}>Founder, Soni Paridhan</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
