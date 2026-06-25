import Link from 'next/link';
import {
  FaInstagram,
  FaFacebookF,
  FaGift,
  FaHeart,
  FaUserPlus,
  FaTrophy,
} from 'react-icons/fa6';
import SectionTitle from '@/components/shared/SectionTitle';
import Button from '@/components/shared/Button';
import Alpona from '@/components/shared/Alpona';
import ProductImage from '@/components/shared/ProductImage';
import { SITE } from '@/lib/site';
import Countdown from './Countdown';
import styles from './Giveaway.module.css';

export const metadata = {
  title: 'Weekly Giveaway',
  description:
    'Like & follow Soni Paridhan and win a designer kurti worth ₹1000 — completely free. A new winner every week.',
};

const STEPS = [
  {
    icon: <FaInstagram />,
    title: 'Follow on Instagram',
    bn: 'ফলো করুন',
    text: 'Tap follow on @soniparidhan so you never miss a drop — or a draw.',
    theme: 'rose',
  },
  {
    icon: <FaHeart />,
    title: 'Like our Facebook page',
    bn: 'লাইক দিন',
    text: 'Give our Facebook page a like. That single tap is your entry.',
    theme: 'gold',
  },
  {
    icon: <FaTrophy />,
    title: 'Win a designer kurti',
    bn: 'জিতে নিন',
    text: 'One lucky follower is picked every week and styled, on the house.',
    theme: 'maroon',
  },
];

const TERMS = [
  'One entry per follower — make sure you both like the Facebook page and follow on Instagram.',
  'A new winner is drawn every week and announced on our Instagram stories.',
  'The prize is one designer kurti worth up to ₹1000; colour and size are subject to availability.',
  'The winner will be contacted by direct message from our official handles only — we never ask for payment to claim.',
  'Pan-India free shipping on the prize. The giveaway is in no way sponsored or endorsed by Instagram or Facebook.',
];

export default function GiveawayPage() {
  return (
    <div className={styles.page}>
      {/* hero */}
      <section className={styles.hero}>
        <Alpona type="corner" className={`${styles.corner} ${styles.tl}`} />
        <Alpona type="corner" className={`${styles.corner} ${styles.br}`} />
        <div className={`container ${styles.heroInner}`}>
          <span className={styles.ribbon}>
            <FaGift /> Weekly Giveaway
          </span>
          <h1 className={styles.title}>
            Win a designer kurti, <span className="gold-text">on us.</span>
          </h1>
          <p className={styles.bn}>
            <span className="bn">প্রতি সপ্তাহে একজন ভাগ্যবান বিজয়ী</span>
          </p>
          <p className={styles.lead}>
            Like &amp; follow Soni Paridhan and you could win <strong>{SITE.giveaway.prize}</strong>,
            completely free. No purchase, no catch — just love for beautiful ethnic wear.
          </p>

          <p className={styles.drawLabel}>This week&apos;s draw closes in</p>
          <Countdown />

          <div className={styles.actions}>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.btn} ${styles.ig}`}
            >
              <FaInstagram /> Follow on Instagram
            </a>
            <a
              href={SITE.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.btn} ${styles.fb}`}
            >
              <FaFacebookF /> Like on Facebook
            </a>
          </div>
        </div>
      </section>

      {/* how to enter */}
      <section className="container section">
        <SectionTitle
          eyebrow="How to enter"
          bn="অংশ নেওয়ার নিয়ম"
          title="Three taps. That's it."
          subtitle="Entering takes under a minute and costs nothing."
        />
        <div className={styles.steps}>
          {STEPS.map((s, i) => (
            <div key={s.title} className={styles.step}>
              <span className={styles.stepNo}>{String(i + 1).padStart(2, '0')}</span>
              <div className={`${styles.stepIcon} theme-${s.theme}`}>{s.icon}</div>
              <h3>
                {s.title}
                <span className={`bn ${styles.stepBn}`}>{s.bn}</span>
              </h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* prize */}
      <section className={styles.prizeSection}>
        <div className={`container ${styles.prize}`}>
          <div className={styles.prizeVisual}>
            <div className={styles.prizeFrame}>
              <ProductImage theme="maroon" motif="paisley" alt="This week's giveaway kurti" />
            </div>
            <span className={styles.prizeTag}>
              <FaGift /> Worth ₹1000
            </span>
          </div>
          <div className={styles.prizeCopy}>
            <SectionTitle
              eyebrow="This week's prize"
              bn="এই সপ্তাহের উপহার"
              title="A designer kurti, free"
              align="left"
            />
            <p>
              Every week we hand-pick one of our designer kurtis and gift it to a follower picked at
              random. Premium fabric, our signature alpona-inspired detailing, delivered to your
              door anywhere in India — on the house.
            </p>
            <ul className={styles.prizeList}>
              <li>
                <FaUserPlus /> Free to enter, every single week
              </li>
              <li>
                <FaTrophy /> A brand-new winner picked weekly
              </li>
              <li>
                <FaGift /> Free Pan-India shipping on the prize
              </li>
            </ul>
            <Button href="/shop" size="lg" variant="maroon">
              Can&apos;t wait? Shop now
            </Button>
          </div>
        </div>
      </section>

      {/* terms */}
      <section className={`container ${styles.terms}`}>
        <h2 className={styles.termsTitle}>
          The fine print <span className="bn">শর্তাবলী</span>
        </h2>
        <ul className={styles.termsList}>
          {TERMS.map((t) => (
            <li key={t}>
              <Alpona type="bloom" className={styles.termBloom} />
              <span>{t}</span>
            </li>
          ))}
        </ul>
        <p className={styles.help}>
          Questions about the giveaway?{' '}
          <Link href="/contact" className={styles.helpLink}>
            Get in touch
          </Link>{' '}
          — we&apos;re happy to help.
        </p>
      </section>
    </div>
  );
}
