'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiX, FiSliders } from 'react-icons/fi';
import ProductCard from '@/components/shared/ProductCard';
import Alpona from '@/components/shared/Alpona';
import { products, CATEGORIES, FABRICS, SIZES } from '@/data/products';
import styles from './Shop.module.css';

const SORTS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'newest', label: 'Newest' },
];

const badgeRank = { Bestseller: 0, Trending: 1, New: 2 };

export default function ShopClient() {
  const params = useSearchParams();

  const [category, setCategory] = useState('');
  const [fabric, setFabric] = useState('');
  const [size, setSize] = useState('');
  const [maxPrice, setMaxPrice] = useState(1000);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Seed filters from the URL (?category= / ?fabric=) on first load & when it changes.
  useEffect(() => {
    setCategory(params.get('category') || '');
    setFabric(params.get('fabric') || '');
  }, [params]);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (category && p.category !== category) return false;
      if (fabric && p.fabric !== fabric) return false;
      if (size && !p.sizes.includes(size)) return false;
      if (p.price > maxPrice) return false;
      if (search) {
        const q = search.toLowerCase();
        const hay = `${p.name} ${p.fabric} ${p.category} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list = [...list];
    switch (sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        list.sort((a, b) => (a.badge === 'New' ? -1 : 0) - (b.badge === 'New' ? -1 : 0));
        break;
      default:
        list.sort(
          (a, b) => (badgeRank[a.badge] ?? 3) - (badgeRank[b.badge] ?? 3) || b.rating - a.rating
        );
    }
    return list;
  }, [category, fabric, size, maxPrice, search, sort]);

  const activeCount =
    (category ? 1 : 0) + (fabric ? 1 : 0) + (size ? 1 : 0) + (maxPrice < 1000 ? 1 : 0);

  const clearAll = () => {
    setCategory('');
    setFabric('');
    setSize('');
    setMaxPrice(1000);
    setSearch('');
  };

  const Filters = (
    <>
      <FilterGroup title="Occasion" bn="উপলক্ষ">
        <Chip active={!category} onClick={() => setCategory('')}>
          All
        </Chip>
        {CATEGORIES.map((c) => (
          <Chip key={c} active={category === c} onClick={() => setCategory(c)}>
            {c}
          </Chip>
        ))}
      </FilterGroup>

      <FilterGroup title="Fabric" bn="কাপড়">
        <Chip active={!fabric} onClick={() => setFabric('')}>
          All
        </Chip>
        {FABRICS.map((f) => (
          <Chip key={f} active={fabric === f} onClick={() => setFabric(f)}>
            {f}
          </Chip>
        ))}
      </FilterGroup>

      <FilterGroup title="Size" bn="মাপ">
        <Chip active={!size} onClick={() => setSize('')}>
          All
        </Chip>
        {SIZES.map((s) => (
          <Chip key={s} active={size === s} onClick={() => setSize(s)}>
            {s}
          </Chip>
        ))}
      </FilterGroup>

      <FilterGroup title={`Max price · ₹${maxPrice}`} bn="দাম">
        <input
          type="range"
          min="400"
          max="1000"
          step="50"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className={styles.range}
          aria-label="Maximum price"
        />
        <div className={styles.rangeEnds}>
          <span>₹400</span>
          <span>₹1000</span>
        </div>
      </FilterGroup>

      {activeCount > 0 && (
        <button className={styles.clear} onClick={clearAll}>
          <FiX /> Clear all filters
        </button>
      )}
    </>
  );

  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <div className="container">
          <p className={styles.eyebrow}>
            <span className="bn">সম্পূর্ণ সংগ্রহ</span> · The collection
          </p>
          <h1 className={styles.title}>
            Every kurti, <span className="gold-text">in one place.</span>
          </h1>
          <Alpona type="divider" className={styles.divider} />
          <p className={styles.sub}>
            {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'} · all under ₹1000 · free
            Pan-India shipping
          </p>
        </div>
      </header>

      <div className={`container ${styles.layout}`}>
        {/* Desktop sidebar */}
        <aside className={styles.sidebar}>{Filters}</aside>

        {/* Main */}
        <div className={styles.main}>
          <div className={styles.toolbar}>
            <div className={styles.searchBox}>
              <FiSearch />
              <input
                type="search"
                placeholder="Search kurtis…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                aria-label="Search products"
              />
            </div>

            <button className={styles.filterBtn} onClick={() => setDrawerOpen(true)}>
              <FiSliders /> Filters
              {activeCount > 0 && <span className={styles.count}>{activeCount}</span>}
            </button>

            <label className={styles.sortWrap}>
              <span className="sr-only">Sort by</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className={styles.sort}>
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {filtered.length > 0 ? (
            <div className={styles.grid}>
              {filtered.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          ) : (
            <div className={styles.empty}>
              <Alpona type="bloom" className={styles.emptyBloom} />
              <h3>No kurtis match just yet</h3>
              <p>Try clearing a filter or widening your budget — there is something for everyone.</p>
              <button className={styles.clear} onClick={clearAll}>
                <FiX /> Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              className={styles.scrim}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
            />
            <motion.aside
              className={styles.drawer}
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={styles.drawerHead}>
                <span className="bn" style={{ color: 'var(--maroon)' }}>
                  ছাঁকনি
                </span>
                <strong>Filters</strong>
                <button onClick={() => setDrawerOpen(false)} aria-label="Close filters">
                  <FiX />
                </button>
              </div>
              <div className={styles.drawerBody}>{Filters}</div>
              <button className={styles.apply} onClick={() => setDrawerOpen(false)}>
                Show {filtered.length} {filtered.length === 1 ? 'result' : 'results'}
              </button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterGroup({ title, bn, children }) {
  return (
    <div className={styles.group}>
      <h4 className={styles.groupTitle}>
        {title}
        {bn && <span className={`bn ${styles.groupBn}`}>{bn}</span>}
      </h4>
      <div className={styles.chips}>{children}</div>
    </div>
  );
}

function Chip({ active, onClick, children }) {
  return (
    <button className={`${styles.chip} ${active ? styles.chipOn : ''}`} onClick={onClick}>
      {children}
    </button>
  );
}
