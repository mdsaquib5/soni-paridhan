'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import SectionTitle from '@/components/shared/SectionTitle';
import ProductImage from '@/components/shared/ProductImage';
import { categoryCards } from '@/data/categories';
import styles from './Categories.module.css';

const ease = [0.22, 1, 0.36, 1];

export default function Categories() {
  return (
    <section className="section container" id="categories">
      <SectionTitle
        eyebrow="Shop by occasion"
        bn="সংগ্রহ"
        title="Dressed for every chapter of her day"
        subtitle="From rushed Monday mornings to Pujo evenings under the lights — find the kurti for the moment."
      />

      <div className={styles.grid}>
        {categoryCards.map((cat, i) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: i * 0.1, ease }}
          >
            <Link href={cat.href} className={styles.card}>
              <div className={styles.media}>
                <ProductImage theme={cat.theme} motif={cat.motif} alt={`${cat.title} kurtis`} />
                <span className={styles.shine} aria-hidden="true" />
              </div>

              <div className={styles.body}>
                <div className={styles.heads}>
                  <span className={`bn ${styles.bn}`}>{cat.bn}</span>
                  <h3 className={styles.name}>{cat.title}</h3>
                </div>
                <p className={styles.blurb}>{cat.blurb}</p>
                <span className={styles.cta}>
                  Explore <FiArrowUpRight />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
