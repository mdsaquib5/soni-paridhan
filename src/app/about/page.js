import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa6';
import SectionTitle from '@/components/shared/SectionTitle';
import Button from '@/components/shared/Button';
import Alpona from '@/components/shared/Alpona';
import ProductImage from '@/components/shared/ProductImage';
import FounderMessage from '@/components/ui/FounderMessage';
import Testimonials from '@/components/ui/Testimonials';
import { SITE } from '@/lib/site';
import styles from './About.module.css';

export const metadata = {
  title: 'About Us',
  description:
    'The story of Soni Paridhan — a Kolkata label making luxury ethnic wear that feels good and stays under ₹1000.',
};

const VALUES = [
  {
    title: 'Honestly priced',
    bn: 'সঠিক দাম',
    text: 'Every kurti stays under ₹1000. Luxury should not mean a luxury bill.',
    theme: 'gold',
  },
  {
    title: 'Fabric first',
    bn: 'কাপড় আগে',
    text: 'Cotton, muslin, chinon and designer weaves chosen for how they feel all day.',
    theme: 'rose',
  },
  {
    title: 'A touch of Bengal',
    bn: 'বাংলার ছোঁয়া',
    text: 'Alpona-inspired borders and motifs carry a little Kolkata into every piece.',
    theme: 'maroon',
  },
  {
    title: 'Made for real life',
    bn: 'রোজকার জীবন',
    text: 'Cuts that move from desk to dinner to Durga Pujo without missing a beat.',
    theme: 'sage',
  },
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      {/* hero */}
      <section className={styles.hero}>
        <Alpona type="bloom" className={`${styles.float} ${styles.f1}`} />
        <Alpona type="corner" className={`${styles.float} ${styles.f2}`} />
        <div className="container">
          <p className={styles.eyebrow}>
            <span className="bn">আমাদের কথা</span> · Our story
          </p>
          <h1 className={styles.title}>
            Luxury ethnic wear, <span className="gold-text">made with a Kolkata heart.</span>
          </h1>
          <p className={styles.lead}>
            Soni Paridhan is a small label with a simple belief — a woman deserves to feel
            beautiful and comfortable without thinking twice about the price tag.
          </p>
        </div>
      </section>

      {/* story */}
      <section className={`container section ${styles.story}`}>
        <div className={styles.storyVisual}>
          <div className={styles.frameA}>
            <ProductImage theme="rose" motif="floral" alt="Soni Paridhan kurti" />
          </div>
          <div className={styles.frameB}>
            <ProductImage theme="gold" motif="paisley" alt="Festive kurti detail" />
          </div>
        </div>
        <div className={styles.storyCopy}>
          <SectionTitle
            eyebrow="How it began"
            bn="শুরুর গল্প"
            title="From a home in Madhyamgram"
            align="left"
          />
          <p>
            It started the way many lovely things do — at home, with a sewing machine and a clear
            idea of what was missing. Soni wanted kurtis that looked premium, felt soft against the
            skin through long Kolkata summers, and still left room in the budget for everything else
            life asks of a woman.
          </p>
          <p>
            So she began making exactly that. One fabric at a time, one happy customer at a time,
            Soni Paridhan grew from a neighbourhood favourite into a label shipping across India —
            still stitched with the same care, still finished with that quiet Bengali touch.
          </p>
          <p className={styles.bnLine}>
            <span className="bn">ভালোবাসায় তৈরি — প্রতিটি পোশাকে।</span>
          </p>
        </div>
      </section>

      {/* values */}
      <section className={styles.values}>
        <div className="container">
          <SectionTitle
            eyebrow="What we stand for"
            bn="আমাদের মূল্যবোধ"
            title="Small label, clear promises"
          />
          <div className={styles.valueGrid}>
            {VALUES.map((v) => (
              <div key={v.title} className={styles.valueCard}>
                <div className={`${styles.valueArt} theme-${v.theme}`}>
                  <Alpona type="bloom" className={styles.valueBloom} />
                </div>
                <h3>
                  {v.title}
                  <span className={`bn ${styles.valueBn}`}>{v.bn}</span>
                </h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FounderMessage />
      <Testimonials />

      {/* cta */}
      <section className={`container ${styles.cta}`}>
        <div className={styles.ctaCard}>
          <h2>Come say নমস্কার</h2>
          <p>
            Based in Madhyamgram, Kolkata — shipping free across India. We&apos;d love to dress you
            for your next favourite memory.
          </p>
          <div className={styles.ctaActions}>
            <Button href="/shop" size="lg">
              Shop the collection
            </Button>
            <Link href="/contact" className={styles.ctaLink}>
              <FaWhatsapp /> Get in touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
