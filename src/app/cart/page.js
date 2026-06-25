'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTrash2, FiChevronRight, FiArrowLeft } from 'react-icons/fi';
import { HiOutlineShoppingBag } from 'react-icons/hi2';
import ProductImage from '@/components/shared/ProductImage';
import Button from '@/components/shared/Button';
import QuantityStepper from '@/components/shared/QuantityStepper';
import Alpona from '@/components/shared/Alpona';
import { useCartStore, cartSubtotal, cartSavings, cartCount } from '@/store/cartStore';
import { formatINR } from '@/lib/format';
import styles from './Cart.module.css';

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="container section" aria-busy="true" />;
  }

  if (items.length === 0) {
    return (
      <div className={`container ${styles.empty}`}>
        <Alpona type="bloom" className={styles.emptyBloom} />
        <h1>Your bag is feeling light</h1>
        <p>
          <span className="bn">এখনও খালি</span> — let&apos;s fix that. Discover kurtis you&apos;ll
          want to live in.
        </p>
        <Button href="/shop" size="lg">
          Start shopping
        </Button>
      </div>
    );
  }

  const subtotal = cartSubtotal(items);
  const savings = cartSavings(items);
  const count = cartCount(items);

  return (
    <div className={styles.page}>
      <div className="container">
        <header className={styles.head}>
          <h1 className={styles.title}>Your bag</h1>
          <p className={styles.count}>
            {count} {count === 1 ? 'item' : 'items'}
          </p>
        </header>

        <div className={styles.layout}>
          <div className={styles.items}>
            <AnimatePresence initial={false}>
              {items.map((it) => (
                <motion.article
                  key={it.lineId}
                  className={styles.row}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -30, height: 0, marginBottom: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Link href={`/product/${it.slug}`} className={styles.thumb}>
                    <ProductImage
                      src={it.image}
                      theme={it.theme}
                      motif={it.motif}
                      alt={it.name}
                    />
                  </Link>

                  <div className={styles.meta}>
                    <Link href={`/product/${it.slug}`} className={styles.itemName}>
                      {it.name}
                    </Link>
                    <p className={styles.opts}>
                      {[it.fabric, it.color, it.size].filter(Boolean).join(' · ')}
                    </p>
                    <p className={styles.mobilePrice}>{formatINR(it.price)}</p>
                  </div>

                  <div className={styles.qty}>
                    <QuantityStepper
                      value={it.quantity}
                      onChange={(q) => updateQuantity(it.lineId, q)}
                    />
                  </div>

                  <div className={styles.lineTotal}>{formatINR(it.price * it.quantity)}</div>

                  <button
                    className={styles.remove}
                    onClick={() => removeItem(it.lineId)}
                    aria-label={`Remove ${it.name}`}
                  >
                    <FiTrash2 />
                  </button>
                </motion.article>
              ))}
            </AnimatePresence>

            <Link href="/shop" className={styles.continue}>
              <FiArrowLeft /> Continue shopping
            </Link>
          </div>

          {/* summary */}
          <aside className={styles.summary}>
            <h2 className={styles.summaryTitle}>Order summary</h2>

            <div className={styles.line}>
              <span>Subtotal</span>
              <span>{formatINR(subtotal)}</span>
            </div>
            {savings > 0 && (
              <div className={`${styles.line} ${styles.save}`}>
                <span>You save</span>
                <span>−{formatINR(savings)}</span>
              </div>
            )}
            <div className={styles.line}>
              <span>Shipping</span>
              <span className={styles.free}>Free</span>
            </div>

            <div className={styles.divider} />

            <div className={`${styles.line} ${styles.total}`}>
              <span>Total</span>
              <span>{formatINR(subtotal)}</span>
            </div>

            <Button href="/checkout" size="lg" full>
              Checkout <FiChevronRight />
            </Button>

            <p className={styles.note}>
              <HiOutlineShoppingBag /> You&apos;ll confirm your order on WhatsApp — quick &amp; easy.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
