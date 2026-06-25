'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa6';
import { FiArrowLeft } from 'react-icons/fi';
import ProductImage from '@/components/shared/ProductImage';
import Button from '@/components/shared/Button';
import { useCartStore, cartSubtotal, cartSavings } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';
import { buildOrderMessage, whatsappOrderLink, makeOrderId } from '@/lib/whatsapp';
import { formatINR } from '@/lib/format';
import styles from './Checkout.module.css';

const EMPTY = { name: '', phone: '', address: '', city: '', pincode: '', notes: '' };

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const notify = useUIStore((s) => s.notify);

  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  useEffect(() => setMounted(true), []);

  // If cart is empty after mount, bounce to shop.
  useEffect(() => {
    if (mounted && items.length === 0) router.replace('/cart');
  }, [mounted, items.length, router]);

  if (!mounted || items.length === 0) {
    return <div className="container section" aria-busy="true" />;
  }

  const subtotal = cartSubtotal(items);
  const savings = cartSavings(items);

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: '' }));
  };

  const validate = () => {
    const er = {};
    if (!form.name.trim()) er.name = 'Please tell us your name';
    if (!/^[0-9]{10}$/.test(form.phone.replace(/\D/g, '').slice(-10)))
      er.phone = 'Enter a valid 10-digit phone number';
    if (!form.address.trim()) er.address = 'We need a delivery address';
    if (!form.city.trim()) er.city = 'Which city?';
    if (!/^[0-9]{6}$/.test(form.pincode.trim())) er.pincode = 'Enter a 6-digit PIN code';
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const placeOrder = () => {
    if (!validate()) {
      notify({ type: 'wish', title: 'Almost there', message: 'Please check the highlighted fields.' });
      return;
    }
    const orderId = makeOrderId();
    const message = buildOrderMessage({
      orderId,
      customer: form,
      items,
      total: subtotal,
    });

    // stash a small summary so the success page can greet by name
    try {
      sessionStorage.setItem(
        'sp-last-order',
        JSON.stringify({ orderId, name: form.name, total: subtotal, count: items.length })
      );
    } catch {
      /* sessionStorage unavailable — success page falls back gracefully */
    }

    const link = whatsappOrderLink(message);
    // open WhatsApp in a new tab so the order details land with the owner
    window.open(link, '_blank', 'noopener,noreferrer');

    clearCart();
    router.push('/order-success');
  };

  return (
    <div className={styles.page}>
      <div className="container">
        <Link href="/cart" className={styles.back}>
          <FiArrowLeft /> Back to bag
        </Link>
        <h1 className={styles.title}>Checkout</h1>
        <p className={styles.lead}>
          Fill in your delivery details — we&apos;ll open WhatsApp with your order ready to send to{' '}
          <span className="bn">Didi</span>. She&apos;ll confirm stock &amp; payment options.
        </p>

        <div className={styles.layout}>
          {/* form */}
          <motion.div
            className={styles.formCard}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <h2 className={styles.cardTitle}>Delivery details</h2>

            <div className={styles.grid}>
              <Field label="Full name" error={errors.name} full>
                <input value={form.name} onChange={set('name')} placeholder="e.g. Ananya Das" />
              </Field>
              <Field label="Phone (WhatsApp)" error={errors.phone}>
                <input
                  value={form.phone}
                  onChange={set('phone')}
                  inputMode="numeric"
                  placeholder="10-digit number"
                />
              </Field>
              <Field label="PIN code" error={errors.pincode}>
                <input
                  value={form.pincode}
                  onChange={set('pincode')}
                  inputMode="numeric"
                  placeholder="700129"
                />
              </Field>
              <Field label="Address" error={errors.address} full>
                <textarea
                  value={form.address}
                  onChange={set('address')}
                  rows={2}
                  placeholder="House / flat, street, area, landmark"
                />
              </Field>
              <Field label="City / Town" error={errors.city} full>
                <input value={form.city} onChange={set('city')} placeholder="Kolkata" />
              </Field>
              <Field label="Order notes (optional)" full>
                <textarea
                  value={form.notes}
                  onChange={set('notes')}
                  rows={2}
                  placeholder="Any preference on colour, size or delivery time?"
                />
              </Field>
            </div>
          </motion.div>

          {/* summary */}
          <aside className={styles.summary}>
            <h2 className={styles.cardTitle}>Your order</h2>

            <ul className={styles.lines}>
              {items.map((it) => (
                <li key={it.lineId} className={styles.lineItem}>
                  <div className={styles.lineThumb}>
                    <ProductImage src={it.image} theme={it.theme} motif={it.motif} alt={it.name} />
                    <span className={styles.qtyBadge}>{it.quantity}</span>
                  </div>
                  <div className={styles.lineMeta}>
                    <span className={styles.lineName}>{it.name}</span>
                    <span className={styles.lineOpts}>
                      {[it.color, it.size].filter(Boolean).join(' · ')}
                    </span>
                  </div>
                  <span className={styles.linePrice}>{formatINR(it.price * it.quantity)}</span>
                </li>
              ))}
            </ul>

            <div className={styles.totals}>
              <div className={styles.tline}>
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              {savings > 0 && (
                <div className={`${styles.tline} ${styles.save}`}>
                  <span>You save</span>
                  <span>−{formatINR(savings)}</span>
                </div>
              )}
              <div className={styles.tline}>
                <span>Shipping</span>
                <span className={styles.free}>Free</span>
              </div>
              <div className={`${styles.tline} ${styles.grand}`}>
                <span>Total</span>
                <span>{formatINR(subtotal)}</span>
              </div>
            </div>

            <button className={styles.placeBtn} onClick={placeOrder}>
              <FaWhatsapp /> Place order on WhatsApp
            </button>
            <p className={styles.fine}>
              No online payment now — you&apos;ll confirm everything directly with us on WhatsApp.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}

function Field({ label, error, full, children }) {
  return (
    <label className={`${styles.field} ${full ? styles.fieldFull : ''}`}>
      <span className={styles.fieldLabel}>{label}</span>
      <span className={`${styles.control} ${error ? styles.controlErr : ''}`}>{children}</span>
      {error && <span className={styles.err}>{error}</span>}
    </label>
  );
}
