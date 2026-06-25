'use client';

import Link from 'next/link';
import { FaInstagram, FaFacebookF, FaWhatsapp } from 'react-icons/fa6';
import { HiOutlineMapPin, HiOutlineEnvelope, HiOutlinePhone } from 'react-icons/hi2';
import Logo from '@/components/shared/Logo';
import Alpona from '@/components/shared/Alpona';
import { SITE, NAV_LINKS } from '@/lib/site';
import { whatsappChatLink } from '@/lib/whatsapp';
import { CATEGORIES } from '@/data/products';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <Alpona type="divider" className={styles.topDivider} />

      <div className={`container ${styles.grid}`}>
        <div className={styles.brandCol}>
          <Logo light />
          <p className={styles.about}>{SITE.description}</p>
          <p className={`bn ${styles.bn}`}>{SITE.bnTagline} · Made with love in Kolkata</p>
          <div className={styles.social}>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href={whatsappChatLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <FaWhatsapp />
            </a>
          </div>
        </div>

        <div className={styles.col}>
          <h4>Explore</h4>
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h4>Shop by</h4>
          <ul>
            {CATEGORIES.map((c) => (
              <li key={c}>
                <Link href={`/shop?category=${encodeURIComponent(c)}`}>{c}</Link>
              </li>
            ))}
            <li><Link href="/shop">All kurtis</Link></li>
          </ul>
        </div>

        <div className={styles.col}>
          <h4>Reach us</h4>
          <ul className={styles.contact}>
            <li>
              <HiOutlineMapPin />
              <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">{SITE.address}</a>
            </li>
            <li>
              <HiOutlinePhone />
              <a href={`tel:+${SITE.whatsapp}`}>{SITE.phoneDisplay}</a>
            </li>
            <li>
              <HiOutlineEnvelope />
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li>
              <FaInstagram />
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">{SITE.instagramHandle}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>© {year} {SITE.name}. All rights reserved.</p>
        <p className={styles.note}>Luxury ethnic wear · Every piece under ₹1000 · Free Pan-India shipping</p>
      </div>
    </footer>
  );
}
