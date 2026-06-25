'use client';

import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa6';
import Button from '@/components/shared/Button';
import Alpona from '@/components/shared/Alpona';
import ProductImage from '@/components/shared/ProductImage';
import styles from './Hero.module.css';

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* floating decorative motifs */}
      <Alpona type="bloom" className={`${styles.float} ${styles.f1}`} />
      <Alpona type="corner" className={`${styles.float} ${styles.f2}`} />
      <Alpona type="bloom" className={`${styles.float} ${styles.f3}`} />

      <div className={`container ${styles.inner}`}>
        <motion.div
          className={styles.copy}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
        >
          <p className={styles.eyebrow}>
            <span className="bn">নমস্কার</span>
            <span className={styles.dot}>✦</span>
            <span>Luxury ethnic wear from Kolkata</span>
          </p>

          <h1 className={styles.title}>
            Ethnic wear, <span className="gold-text">made for today’s woman.</span>
          </h1>

          <p className={styles.lead}>
            Premium Cotton, Muslin, Chinon &amp; Designer kurtis — from desk to dinner to Durga
            Pujo. Quietly luxurious, effortlessly you, and every single piece under{' '}
            <strong>₹1000</strong>.
          </p>

          <div className={styles.ctas}>
            <Button href="/shop" size="lg">Shop the collection</Button>
            <Button href="/shop?category=Festive" variant="outline" size="lg">
              Festive edit
            </Button>
          </div>

          <ul className={styles.trust}>
            <li>Free Pan-India shipping</li>
            <li>4 premium fabrics</li>
            <li>Easy WhatsApp order</li>
          </ul>
        </motion.div>

        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.12 }}
        >
          <div className={styles.frame}>
            <ProductImage theme="gold" motif="paisley" alt="Festive designer kurti" />
            <Alpona type="corner" className={styles.frameCorner} />
          </div>

          <motion.div
            className={styles.tag}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <span className={styles.tagSmall}>Festive favourite</span>
            <span className={styles.tagPrice}>₹999</span>
          </motion.div>

          <motion.div
            className={styles.chip}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.65 }}
          >
            <FaStar /> 4.9 · loved by 1,200+ women
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
