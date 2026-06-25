'use client';

import { motion } from 'framer-motion';
import { TbTruckDelivery } from 'react-icons/tb';
import { PiSparkleFill, PiTagFill } from 'react-icons/pi';
import { FaWhatsapp } from 'react-icons/fa6';
import styles from './Services.module.css';

const ITEMS = [
  {
    icon: <TbTruckDelivery />,
    title: 'Free Pan-India Shipping',
    bn: 'সারা ভারতে ফ্রি',
    text: 'Delivered to your door, anywhere in India — always on us.',
  },
  {
    icon: <PiSparkleFill />,
    title: 'Premium Fabrics',
    bn: 'প্রিমিয়াম কাপড়',
    text: 'Cotton, Muslin, Chinon & Designer — chosen for feel and finish.',
  },
  {
    icon: <PiTagFill />,
    title: 'Every Piece Under ₹1000',
    bn: 'হাজার টাকার নিচে',
    text: 'Quietly luxurious, honestly priced. No piece crosses a thousand.',
  },
  {
    icon: <FaWhatsapp />,
    title: 'Easy WhatsApp Order',
    bn: 'সহজ অর্ডার',
    text: 'Tap, confirm on WhatsApp with Didi, and you are done.',
  },
];

const ease = [0.22, 1, 0.36, 1];

export default function Services() {
  return (
    <section className={styles.wrap} aria-label="Why shop with us">
      <div className="container">
        <div className={styles.grid}>
          {ITEMS.map((item, i) => (
            <motion.div
              key={item.title}
              className={styles.card}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease }}
            >
              <span className={styles.icon}>{item.icon}</span>
              <div>
                <h3 className={styles.title}>
                  {item.title}
                  <span className={`bn ${styles.bn}`}>{item.bn}</span>
                </h3>
                <p className={styles.text}>{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
