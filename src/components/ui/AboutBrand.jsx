'use client';

import { motion } from 'framer-motion';
import Button from '@/components/shared/Button';
import Alpona from '@/components/shared/Alpona';
import ProductImage from '@/components/shared/ProductImage';
import styles from './AboutBrand.module.css';

const ease = [0.22, 1, 0.36, 1];

const STATS = [
  { value: '1,200+', label: 'Happy women' },
  { value: '4', label: 'Premium fabrics' },
  { value: '<₹1000', label: 'Every single piece' },
  { value: 'Pan-India', label: 'Free shipping' },
];

export default function AboutBrand() {
  return (
    <section className={styles.wrap} id="about">
      <div className={`container ${styles.inner}`}>
        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease }}
        >
          <div className={styles.frameA}>
            <ProductImage theme="rose" motif="floral" alt="Soni Paridhan kurti" />
          </div>
          <div className={styles.frameB}>
            <ProductImage theme="gold" motif="paisley" alt="Festive kurti detail" />
          </div>
          <Alpona type="bloom" className={styles.bloom} />
        </motion.div>

        <motion.div
          className={styles.copy}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease, delay: 0.1 }}
        >
          <p className={styles.eyebrow}>
            <span className="bn">আমাদের কথা</span>
            <span className={styles.dot}>✦</span>
            <span>Our story</span>
          </p>

          <h2 className={styles.title}>
            A little label from Kolkata, <span className="gold-text">with a big heart.</span>
          </h2>

          <p className={styles.text}>
            Soni Paridhan began in Madhyamgram with one simple idea — that a woman should not have to
            choose between feeling luxurious and shopping sensibly. So we make kurtis the way we would
            want them ourselves: in fabrics that breathe, in cuts that move with you, finished with a
            quiet touch of Bengal in every alpona-inspired border.
          </p>
          <p className={styles.text}>
            Daily wear, office wear or full festive flair — each piece is designed for today&apos;s
            woman, and priced so she never thinks twice. <span className="bn">ভালোবাসায় তৈরি।</span>
          </p>

          <div className={styles.stats}>
            {STATS.map((s) => (
              <div key={s.label} className={styles.stat}>
                <span className={styles.value}>{s.value}</span>
                <span className={styles.label}>{s.label}</span>
              </div>
            ))}
          </div>

          <Button href="/about" size="lg">
            More about us
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
