'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaHeart, FaRegHeart } from 'react-icons/fa6';
import { HiOutlineShoppingBag } from 'react-icons/hi2';
import ProductImage from './ProductImage';
import { Price, Rating } from './Price';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useUIStore } from '@/store/uiStore';
import styles from './ProductCard.module.css';

export default function ProductCard({ product, index = 0 }) {
  const addItem = useCartStore((s) => s.addItem);
  const toggleWish = useWishlistStore((s) => s.toggle);
  const wishIds = useWishlistStore((s) => s.ids);
  const notify = useUIStore((s) => s.notify);

  // Avoid hydration mismatch for persisted wishlist state.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const wished = mounted && wishIds.includes(product.id);

  const handleAdd = (e) => {
    e.preventDefault();
    addItem(product, { quantity: 1 });
    notify({
      type: 'cart',
      title: 'Added to bag',
      message: `${product.name} • ${product.colors?.[0] || ''}`,
    });
  };

  const handleWish = (e) => {
    e.preventDefault();
    toggleWish(product.id);
    notify({
      type: 'wish',
      title: wished ? 'Removed from wishlist' : 'Saved to wishlist',
      message: product.name,
    });
  };

  return (
    <motion.article
      className={styles.card}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={`/product/${product.slug}`} className={styles.media} aria-label={product.name}>
        <ProductImage
          src={product.image}
          alt={product.name}
          theme={product.theme}
          motif={product.motif}
        />
        {product.badge && (
          <span className={`${styles.badge} ${styles[`badge_${product.badge.toLowerCase()}`] || ''}`}>
            {product.badge}
          </span>
        )}

        <button
          type="button"
          className={`${styles.wish} ${wished ? styles.wishOn : ''}`}
          onClick={handleWish}
          aria-pressed={wished}
          aria-label={wished ? 'Remove from wishlist' : 'Save to wishlist'}
        >
          {wished ? <FaHeart /> : <FaRegHeart />}
        </button>

        <div className={styles.quickWrap}>
          <button type="button" className={styles.quickAdd} onClick={handleAdd}>
            <HiOutlineShoppingBag /> Quick add
          </button>
        </div>
      </Link>

      <div className={styles.body}>
        <p className={styles.fabric}>{product.fabric}</p>
        <h3 className={styles.name}>
          <Link href={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        <Rating value={product.rating} reviews={product.reviews} size="sm" />
        <Price price={product.price} mrp={product.mrp} size="sm" />
      </div>
    </motion.article>
  );
}
