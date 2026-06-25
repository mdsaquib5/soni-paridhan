import Link from 'next/link';
import Button from '@/components/shared/Button';
import Alpona from '@/components/shared/Alpona';
import styles from './not-found.module.css';

export const metadata = {
  title: 'Page not found',
};

export default function NotFound() {
  return (
    <section className={styles.wrap}>
      <Alpona type="bloom" className={`${styles.float} ${styles.f1}`} />
      <Alpona type="corner" className={`${styles.float} ${styles.f2}`} />
      <div className={`container ${styles.inner}`}>
        <Alpona type="bloom" className={styles.bloom} />
        <p className={styles.code}>404</p>
        <h1 className={styles.title}>
          This thread came <span className="gold-text">loose.</span>
        </h1>
        <p className={styles.bn}>
          <span className="bn">এই পাতাটি খুঁজে পাওয়া গেল না</span>
        </p>
        <p className={styles.text}>
          The page you were looking for has wandered off. Let&apos;s get you back to something
          beautiful.
        </p>
        <div className={styles.actions}>
          <Button href="/" size="lg">
            Back to home
          </Button>
          <Link href="/shop" className={styles.link}>
            Browse the collection →
          </Link>
        </div>
      </div>
    </section>
  );
}
