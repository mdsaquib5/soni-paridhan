'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaCheck, FaWhatsapp } from 'react-icons/fa6';
import Button from '@/components/shared/Button';
import Alpona from '@/components/shared/Alpona';
import { SITE } from '@/lib/site';
import { whatsappChatLink } from '@/lib/whatsapp';
import { formatINR } from '@/lib/format';
import styles from './Success.module.css';

const ease = [0.22, 1, 0.36, 1];

export default function OrderSuccessPage() {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('sp-last-order');
      if (raw) setOrder(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);

  return (
    <div className={`container ${styles.page}`}>
      <motion.div
        className={styles.card}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease }}
      >
        <Alpona type="corner" className={`${styles.corner} ${styles.tl}`} />
        <Alpona type="corner" className={`${styles.corner} ${styles.br}`} />

        <motion.div
          className={styles.check}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, ease, delay: 0.15 }}
        >
          <FaCheck />
          <span className={styles.ping} aria-hidden="true" />
        </motion.div>

        <p className={styles.eyebrow}>
          <span className="bn">ধন্যবাদ!</span> · Thank you
        </p>
        <h1 className={styles.title}>Your order is on its way to us</h1>

        {order ? (
          <p className={styles.text}>
            Thank you, <strong>{order.name?.split(' ')[0]}</strong>! Your order{' '}
            <strong>{order.orderId}</strong> ({order.count}{' '}
            {order.count === 1 ? 'item' : 'items'} · {formatINR(order.total)}) has been prepared on
            WhatsApp.
          </p>
        ) : (
          <p className={styles.text}>
            Your order has been prepared. If WhatsApp didn&apos;t open automatically, tap the button
            below to send it across to us.
          </p>
        )}

        <div className={styles.steps}>
          <Step n="1" title="Send the message">
            Hit send in WhatsApp so your order reaches us.
          </Step>
          <Step n="2" title="We confirm">
            <span className="bn">Didi</span> checks stock &amp; shares payment options.
          </Step>
          <Step n="3" title="It ships free">
            Your kurti is on its way — Pan-India, on us.
          </Step>
        </div>

        <div className={styles.actions}>
          <a
            href={whatsappChatLink(
              order
                ? `Namaskar! I just placed order ${order.orderId}. Looking forward to confirming it.`
                : 'Namaskar! I just placed an order on your website.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.waBtn}
          >
            <FaWhatsapp /> Open WhatsApp
          </a>
          <Button href="/shop" variant="outline" size="lg">
            Continue shopping
          </Button>
        </div>

        <p className={styles.contact}>
          Questions? Reach us at {SITE.phoneDisplay} or {SITE.email}
        </p>
      </motion.div>
    </div>
  );
}

function Step({ n, title, children }) {
  return (
    <div className={styles.step}>
      <span className={styles.stepN}>{n}</span>
      <div>
        <strong>{title}</strong>
        <p>{children}</p>
      </div>
    </div>
  );
}
