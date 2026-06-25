'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import SectionTitle from '@/components/shared/SectionTitle';
import ProductImage from '@/components/shared/ProductImage';
import { fabricCards } from '@/data/categories';
import styles from './FabricStrip.module.css';

const ease = [0.22, 1, 0.36, 1];

const NOTE = {
  'Premium Cotton': 'Breathable, pre-shrunk, made for Kolkata heat.',
  Muslin: 'Featherlight mulmul that drapes like a dream.',
  Chinon: 'Fluid, festive shine for the special evenings.',
  Designer: 'Threadwork & co-ords for the standout days.',
};

export default function FabricStrip() {
  return (
    <section className={styles.wrap}>
      <div className="container">
        <SectionTitle
          eyebrow="Shop by fabric"
          bn="কাপড়"
          title="Four fabrics, endlessly her"
          subtitle="Each piece begins with the cloth. We pick fabrics that feel as good as they look."
        />

        <div className={styles.grid}>
          {fabricCards.map((f, i) => (
            <motion.div
              key={f.name}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease }}
            >
              <Link
                href={`/shop?fabric=${encodeURIComponent(f.name)}`}
                className={styles.card}
              >
                <div className={styles.media}>
                  <ProductImage theme={f.theme} motif="floral" alt={`${f.name} kurtis`} />
                </div>
                <div className={styles.body}>
                  <span className={`bn ${styles.bn}`}>{f.bn}</span>
                  <h3 className={styles.name}>{f.name}</h3>
                  <p className={styles.note}>{NOTE[f.name]}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
