import {
  FaWhatsapp,
  FaEnvelope,
  FaLocationDot,
  FaInstagram,
  FaFacebookF,
  FaClock,
} from 'react-icons/fa6';
import SectionTitle from '@/components/shared/SectionTitle';
import Alpona from '@/components/shared/Alpona';
import { SITE } from '@/lib/site';
import { whatsappChatLink } from '@/lib/whatsapp';
import ContactForm from './ContactForm';
import styles from './Contact.module.css';

export const metadata = {
  title: 'Contact Us',
  description:
    'Reach Soni Paridhan on WhatsApp, email or Instagram. Based in Madhyamgram, Kolkata — shipping free across India.',
};

const CARDS = [
  {
    icon: <FaWhatsapp />,
    label: 'WhatsApp',
    bn: 'হোয়াটসঅ্যাপ',
    value: SITE.phoneDisplay,
    href: whatsappChatLink(),
    theme: 'sage',
    external: true,
  },
  {
    icon: <FaEnvelope />,
    label: 'Email',
    bn: 'ইমেল',
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    theme: 'gold',
    external: false,
  },
  {
    icon: <FaInstagram />,
    label: 'Instagram',
    bn: 'ইনস্টাগ্রাম',
    value: SITE.instagramHandle,
    href: SITE.instagram,
    theme: 'rose',
    external: true,
  },
  {
    icon: <FaLocationDot />,
    label: 'Visit / Ships from',
    bn: 'ঠিকানা',
    value: SITE.address,
    href: SITE.mapsUrl,
    theme: 'maroon',
    external: true,
  },
];

export default function ContactPage() {
  return (
    <div className={styles.page}>
      {/* hero */}
      <section className={styles.hero}>
        <Alpona type="bloom" className={`${styles.float} ${styles.f1}`} />
        <Alpona type="corner" className={`${styles.float} ${styles.f2}`} />
        <div className="container">
          <p className={styles.eyebrow}>
            <span className="bn">যোগাযোগ করুন</span> · Get in touch
          </p>
          <h1 className={styles.title}>
            We&apos;d love to hear <span className="gold-text">from you.</span>
          </h1>
          <p className={styles.lead}>
            Questions about a kurti, your size, or an order on its way? Reach out any way you like —
            we usually reply on WhatsApp within a few hours.
          </p>
        </div>
      </section>

      {/* contact cards */}
      <section className="container section">
        <div className={styles.cards}>
          {CARDS.map((c) => (
            <a
              key={c.label}
              href={c.href}
              className={styles.card}
              {...(c.external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
            >
              <div className={`${styles.cardIcon} theme-${c.theme}`}>{c.icon}</div>
              <div className={styles.cardBody}>
                <span className={styles.cardLabel}>
                  {c.label} <span className="bn">{c.bn}</span>
                </span>
                <span className={styles.cardValue}>{c.value}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* form + aside */}
      <section className={styles.formSection}>
        <div className={`container ${styles.formGrid}`}>
          <div className={styles.formCol}>
            <SectionTitle
              eyebrow="Send a message"
              bn="বার্তা পাঠান"
              title="Drop us a line"
              align="left"
            />
            <ContactForm />
          </div>

          <aside className={styles.aside}>
            <div className={styles.asideCard}>
              <h3>
                <FaClock /> When we&apos;re around
              </h3>
              <ul className={styles.hours}>
                <li>
                  <span>Mon – Sat</span>
                  <span>10:00 AM – 8:00 PM</span>
                </li>
                <li>
                  <span>Sunday</span>
                  <span>11:00 AM – 5:00 PM</span>
                </li>
              </ul>
              <p className={styles.asideNote}>
                Messages sent after hours are answered first thing the next morning.
              </p>
            </div>

            <div className={styles.asideCard}>
              <h3>
                <FaLocationDot /> Find us
              </h3>
              <p className={styles.address}>{SITE.address}</p>
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mapLink}
              >
                Open in Maps →
              </a>
            </div>

            <div className={styles.socialRow}>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.social} ${styles.ig}`}
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href={SITE.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.social} ${styles.fb}`}
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>
              <a
                href={whatsappChatLink()}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.social} ${styles.wa}`}
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
