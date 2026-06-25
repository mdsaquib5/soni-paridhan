'use client';

import { motion } from 'framer-motion';
import SectionTitle from '@/components/shared/SectionTitle';
import ProductCard from '@/components/shared/ProductCard';
import Button from '@/components/shared/Button';
import { products } from '@/data/products';
import styles from './FeaturedProducts.module.css';

const ease = [0.22, 1, 0.36, 1];

// Bestsellers & trending first, capped at 8 for the home grid.
const featured = [...products]
  .sort((a, b) => {
    const rank = { Bestseller: 0, Trending: 1, New: 2 };
    const ra = rank[a.badge] ?? 3;
    const rb = rank[b.badge] ?? 3;
    if (ra !== rb) return ra - rb;
    return b.rating - a.rating;
  })
  .slice(0, 8);

export default function FeaturedProducts() {
  return (
    <section className="section container" id="featured">
      <SectionTitle
        eyebrow="Loved by 1,200+ women"
        bn="জনপ্রিয়"
        title="The pieces she keeps reaching for"
        subtitle="Our most-loved kurtis this season — soft, structured and ready for everything from chai to celebration."
      />

      <div className={styles.grid}>
        {featured.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>

      <motion.div
        className={styles.more}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease }}
      >
        <Button href="/shop" variant="outline" size="lg">
          View all kurtis
        </Button>
      </motion.div>
    </section>
  );
}
