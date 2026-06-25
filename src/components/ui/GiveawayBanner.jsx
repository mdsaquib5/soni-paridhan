'use client';

import { motion } from 'framer-motion';
import { FaInstagram, FaFacebookF, FaGift } from 'react-icons/fa6';
import Alpona from '@/components/shared/Alpona';
import { SITE } from '@/lib/site';
import styles from './GiveawayBanner.module.css';

const ease = [0.22, 1, 0.36, 1];

export default function GiveawayBanner() {
  return (
    <section className="section">
      <div className="container">
        <motion.div
          className={styles.banner}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease }}
        >
          <Alpona type="corner" className={`${styles.corner} ${styles.tl}`} />
          <Alpona type="corner" className={`${styles.corner} ${styles.br}`} />

          <div className={styles.inner}>
            <span className={styles.ribbon}>
              <FaGift /> Weekly Giveaway
            </span>

            <h2 className={styles.title}>
              Win a designer kurti, <span className="gold-text">on us.</span>
            </h2>

            <p className={styles.bn}>
              <span className="bn">প্রতি সপ্তাহে উপহার</span>
            </p>

            <p className={styles.text}>
              Like &amp; follow our page before <strong>{SITE.giveaway.deadline}</strong> and stand a
              chance to win <strong>{SITE.giveaway.prize}</strong> — completely free.
            </p>

            <div className={styles.actions}>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.btn} ${styles.ig}`}
              >
                <FaInstagram /> Follow on Instagram
              </a>
              <a
                href={SITE.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.btn} ${styles.fb}`}
              >
                <FaFacebookF /> Like on Facebook
              </a>
            </div>

            <p className={styles.terms}>*Terms &amp; conditions apply. One winner each week.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
