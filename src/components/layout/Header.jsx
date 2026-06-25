'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineShoppingBag, HiBars3, HiXMark } from 'react-icons/hi2';
import { FiSearch } from 'react-icons/fi';
import Logo from '@/components/shared/Logo';
import { NAV_LINKS, SITE } from '@/lib/site';
import { useCartStore, cartCount } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';
import styles from './Header.module.css';

export default function Header() {
  const pathname = usePathname();
  const items = useCartStore((s) => s.items);
  const { mobileMenuOpen, openMobileMenu, closeMobileMenu } = useUIStore();

  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close drawer whenever the route changes.
  useEffect(() => {
    closeMobileMenu();
  }, [pathname, closeMobileMenu]);

  const count = mounted ? cartCount(items) : 0;
  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href.split('?')[0]);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <Logo />

        <nav className={styles.nav} aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`${styles.link} ${isActive(l.href) ? styles.active : ''}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link href="/shop" className={styles.iconBtn} aria-label="Search products">
            <FiSearch />
          </Link>

          <Link href="/cart" className={styles.iconBtn} aria-label={`Bag, ${count} items`}>
            <HiOutlineShoppingBag />
            {count > 0 && <span className={styles.badge}>{count}</span>}
          </Link>

          <button
            className={`${styles.iconBtn} ${styles.menuBtn}`}
            onClick={openMobileMenu}
            aria-label="Open menu"
          >
            <HiBars3 />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              className={styles.overlay}
              onClick={closeMobileMenu}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.aside
              className={styles.drawer}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Mobile menu"
            >
              <div className={styles.drawerTop}>
                <Logo compact />
                <button className={styles.iconBtn} onClick={closeMobileMenu} aria-label="Close menu">
                  <HiXMark />
                </button>
              </div>
              <p className={`bn ${styles.greet}`}>নমস্কার — welcome</p>
              <nav className={styles.drawerNav} aria-label="Mobile">
                {NAV_LINKS.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={`${styles.drawerLink} ${isActive(l.href) ? styles.active : ''}`}
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>
              <div className={styles.drawerFoot}>
                <a href={`tel:${SITE.whatsapp}`}>{SITE.phoneDisplay}</a>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
