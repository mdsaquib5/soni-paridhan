import { Fraunces, Mukta, Hind_Siliguri } from 'next/font/google';
import { SITE } from '@/lib/site';
import AnnouncementBar from '@/components/layout/AnnouncementBar';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import BackToTop from '@/components/layout/BackToTop';
import Notifications from '@/components/layout/Notifications';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
  display: 'swap',
});

const mukta = Mukta({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-mukta',
  display: 'swap',
});

const hind = Hind_Siliguri({
  subsets: ['bengali', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hind',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://soni-paridhan.vercel.app'),
  title: {
    default: `${SITE.name} — ${SITE.tagline} | Luxury Ethnic Wear from Kolkata`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    'designer kurti',
    'ethnic wear',
    'cotton kurti',
    'muslin kurti',
    'chinon kurti',
    'Kolkata',
    'under 1000',
    'Soni Paridhan',
  ],
  openGraph: {
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    type: 'website',
    locale: 'en_IN',
    siteName: SITE.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
  },
};

export const viewport = {
  themeColor: '#c49230',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${mukta.variable} ${hind.variable}`}>
      <body>
        <AnnouncementBar />
        <Header />
        <main>{children}</main>
        <Footer />
        <BackToTop />
        <Notifications />
      </body>
    </html>
  );
}
