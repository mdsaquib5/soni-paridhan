'use client';

import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa6';
import { useUIStore } from '@/store/uiStore';
import { SITE } from '@/lib/site';
import { whatsappChatLink } from '@/lib/whatsapp';
import styles from './Contact.module.css';

const initial = { name: '', phone: '', message: '' };

export default function ContactForm() {
  const notify = useUIStore((s) => s.notify);
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (form.name.trim().length < 2) er.name = 'Please tell us your name.';
    if (!/^\d{10}$/.test(form.phone.replace(/\D/g, '')))
      er.phone = 'Enter a valid 10-digit number.';
    if (form.message.trim().length < 5) er.message = 'A few more words, please.';
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) {
      notify({
        type: 'wish',
        title: 'Just a quick fix',
        message: 'Please check the highlighted fields.',
      });
      return;
    }

    // Hand the message off to WhatsApp so the owner gets it instantly.
    const text = [
      'নমস্কার Soni Paridhan! 🙏',
      '',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      '',
      form.message,
    ].join('\n');

    window.open(whatsappChatLink(text), '_blank', 'noopener,noreferrer');

    notify({
      type: 'success',
      title: 'Opening WhatsApp 💬',
      message: 'Send the chat and we will reply shortly.',
    });
    setForm(initial);
  };

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <div className={styles.field}>
        <label htmlFor="c-name">Your name</label>
        <input
          id="c-name"
          type="text"
          value={form.name}
          onChange={set('name')}
          placeholder="e.g. Riya Sen"
          className={errors.name ? styles.invalid : ''}
        />
        {errors.name && <span className={styles.err}>{errors.name}</span>}
      </div>

      <div className={styles.field}>
        <label htmlFor="c-phone">Phone / WhatsApp</label>
        <input
          id="c-phone"
          type="tel"
          inputMode="numeric"
          value={form.phone}
          onChange={set('phone')}
          placeholder="10-digit mobile number"
          className={errors.phone ? styles.invalid : ''}
        />
        {errors.phone && <span className={styles.err}>{errors.phone}</span>}
      </div>

      <div className={styles.field}>
        <label htmlFor="c-message">How can we help?</label>
        <textarea
          id="c-message"
          rows={4}
          value={form.message}
          onChange={set('message')}
          placeholder="Ask about sizes, fabrics, an order, anything…"
          className={errors.message ? styles.invalid : ''}
        />
        {errors.message && <span className={styles.err}>{errors.message}</span>}
      </div>

      <button type="submit" className={styles.submit}>
        <FaWhatsapp /> Send on WhatsApp
      </button>
      <p className={styles.formNote}>
        This opens WhatsApp with your message ready for {SITE.phoneDisplay}. No data is stored.
      </p>
    </form>
  );
}
