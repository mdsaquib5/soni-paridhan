'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaHeart, FaRegHeart, FaTruckFast, FaRotate, FaShieldHeart } from 'react-icons/fa6';
import { HiOutlineShoppingBag } from 'react-icons/hi2';
import { FiChevronRight } from 'react-icons/fi';
import ProductImage from '@/components/shared/ProductImage';
import ProductCard from '@/components/shared/ProductCard';
import { Price, Rating } from '@/components/shared/Price';
import Button from '@/components/shared/Button';
import QuantityStepper from '@/components/shared/QuantityStepper';
import SectionTitle from '@/components/shared/SectionTitle';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useUIStore } from '@/store/uiStore';
import { whatsappChatLink } from '@/lib/whatsapp';
import styles from './Product.module.css';

const ease = [0.22, 1, 0.36, 1];

export default function ProductDetail({ product, related }) {
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);
  const notify = useUIStore((s) => s.notify);
  const toggleWish = useWishlistStore((s) => s.toggle);
  const wishIds = useWishlistStore((s) => s.ids);
  const wished = wishIds.includes(product.id);

  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes[0]);
  const [qty, setQty] = useState(1);

  const addToBag = () => {
    addItem(product, { color, size, quantity: qty });
    notify({
      type: 'cart',
      title: 'Added to bag',
      message: `${product.name} · ${color} · ${size}`,
    });
  };

  const buyNow = () => {
    addItem(product, { color, size, quantity: qty });
    router.push('/checkout');
  };

  const wishMsg = `Namaskar! I'm interested in the ${product.name} (${color}, ${size}). Is it available?`;

  return (
    <div className={styles.page}>
      <div className="container">
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <FiChevronRight />
          <Link href="/shop">Shop</Link>
          <FiChevronRight />
          <Link href={`/shop?category=${encodeURIComponent(product.category)}`}>
            {product.category}
          </Link>
          <FiChevronRight />
          <span aria-current="page">{product.name}</span>
        </nav>

        <div className={styles.top}>
          {/* gallery */}
          <motion.div
            className={styles.gallery}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
          >
            <div className={styles.mainImg}>
              <ProductImage
                src={product.image}
                theme={product.theme}
                motif={product.motif}
                alt={product.name}
              />
              {product.badge && <span className={styles.badge}>{product.badge}</span>}
            </div>
            <div className={styles.thumbs}>
              {['floral', 'paisley', 'lines'].map((m) => (
                <div key={m} className={styles.thumb}>
                  <ProductImage theme={product.theme} motif={m} alt={`${product.name} view`} />
                </div>
              ))}
            </div>
          </motion.div>

          {/* info */}
          <motion.div
            className={styles.info}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease, delay: 0.08 }}
          >
            <p className={styles.fabric}>{product.fabric}</p>
            <h1 className={styles.name}>{product.name}</h1>
            <div className={styles.ratingRow}>
              <Rating value={product.rating} reviews={product.reviews} />
            </div>
            <Price price={product.price} mrp={product.mrp} size="lg" />

            <p className={styles.desc}>{product.description}</p>

            {/* colour */}
            <div className={styles.option}>
              <span className={styles.optLabel}>
                Colour <strong>{color}</strong>
              </span>
              <div className={styles.swatches}>
                {product.colors.map((c) => (
                  <button
                    key={c}
                    className={`${styles.swatch} ${color === c ? styles.swatchOn : ''}`}
                    onClick={() => setColor(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* size */}
            <div className={styles.option}>
              <span className={styles.optLabel}>
                Size <strong>{size}</strong>
              </span>
              <div className={styles.sizes}>
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    className={`${styles.size} ${size === s ? styles.sizeOn : ''}`}
                    onClick={() => setSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* qty + actions */}
            <div className={styles.buyRow}>
              <QuantityStepper value={qty} onChange={setQty} size="lg" />
              <button className={styles.addBtn} onClick={addToBag}>
                <HiOutlineShoppingBag /> Add to bag
              </button>
            </div>

            <div className={styles.actions}>
              <Button onClick={buyNow} size="lg" full>
                Buy now
              </Button>
              <button
                className={`${styles.wishBtn} ${wished ? styles.wishOn : ''}`}
                onClick={() => {
                  toggleWish(product.id);
                  notify({
                    type: 'wish',
                    title: wished ? 'Removed from wishlist' : 'Saved to wishlist',
                    message: product.name,
                  });
                }}
                aria-pressed={wished}
              >
                {wished ? <FaHeart /> : <FaRegHeart />}
              </button>
            </div>

            <a
              href={whatsappChatLink(wishMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.whatsapp}
            >
              <FaWhatsapp /> Ask about this on WhatsApp
            </a>

            {/* highlights */}
            <ul className={styles.highlights}>
              {product.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>

            {/* assurances */}
            <div className={styles.assure}>
              <span>
                <FaTruckFast /> Free Pan-India shipping
              </span>
              <span>
                <FaRotate /> Easy exchange
              </span>
              <span>
                <FaShieldHeart /> Quality you can feel
              </span>
            </div>
          </motion.div>
        </div>

        {/* related */}
        {related.length > 0 && (
          <section className={styles.related}>
            <SectionTitle
              eyebrow="You may also love"
              bn="আরও দেখুন"
              title="Pairs beautifully with"
              divider
            />
            <div className={styles.relatedGrid}>
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
