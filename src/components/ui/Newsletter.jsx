'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa6';
import { FiSend } from 'react-icons/fi';
import Alpona from '@/components/shared/Alpona';
import { SITE } from '@/lib/site';
import { whatsappChatLink } from '@/lib/whatsapp';
import { useUIStore } from '@/store/uiStore';
import styles from './Newsletter.module.css';

const ease = [0.22, 1, 0.36, 1];

export default function Newsletter() {
  const notify = useUIStore((s) => s.notify);
  const [email, setEmail] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!ok) {
      notify({ type: 'wish', title: 'Hmm, check the email', message: 'That address looks incomplete.' });
      return;
    }
    notify({
      type: 'success',
      title: 'You are on the list! 🎉',
      message: 'New drops & giveaways will land in your inbox.',
    });
    setEmail('');
  };

  return (
    <section className="section">
      <div className="container">
        <motion.div
          className={styles.card}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.6, ease }}
        >
          <Alpona type="bloom" className={`${styles.bloom} ${styles.b1}`} />
          <Alpona type="bloom" className={`${styles.bloom} ${styles.b2}`} />

          <div className={styles.inner}>
            <p className={styles.eyebrow}>
              <span className="bn">যোগাযোগ করুন</span> · Stay in touch
            </p>
            <h2 className={styles.title}>
              New drops, early access &amp; <span className="gold-text">weekly giveaways.</span>
            </h2>
            <p className={styles.text}>
              Join the list for first dibs on every collection — or just say নমস্কার on WhatsApp.
            </p>

            <form className={styles.form} onSubmit={submit}>
              <input
                type="email"
                className={styles.input}
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address"
              />
              <button type="submit" className={styles.submit}>
                <FiSend /> Subscribe
              </button>
            </form>

            <div className={styles.socials}>
              <a
                href={whatsappChatLink()}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.social}
              >
                <FaWhatsapp /> {SITE.phoneDisplay}
              </a>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.social}
              >
                <FaInstagram /> {SITE.instagramHandle}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
