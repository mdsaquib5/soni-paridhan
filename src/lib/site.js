// Single source of truth for brand details. Update here and it changes everywhere.
export const SITE = {
  name: 'Soni Paridhan',
  tagline: 'Designer Kurti',
  bnTagline: 'ভালোবাসায় তৈরি', // "Made with love"
  description:
    "Luxury ethnic wear, made for today's woman. Premium Cotton, Muslin, Chinon & Designer kurtis — every piece under ₹1000. Pan-India free shipping from Kolkata.",
  // WhatsApp & phone — digits only for wa.me, pretty version for display.
  whatsapp: '919147713336',
  phoneDisplay: '+91 91477 13336',
  email: 'soniparidhan@gmail.com',
  address: 'Madhyamgram, Kolkata, India — 700129',
  mapsUrl:
    'https://www.bing.com/maps/default.aspx?v=2&where1=Madhyamgram%20%2C%20Kolkata%2C%20India%2C%20700129',
  instagram: 'https://www.instagram.com/soniparidhan',
  instagramHandle: '@soniparidhan',
  facebook: 'https://www.facebook.com/share/1ATSUqmAaw/',
  // Weekly giveaway details
  giveaway: {
    prize: 'a designer kurti worth ₹1000',
    deadline: '20 June 2026',
    deadlineISO: '2026-06-20T23:59:59+05:30',
  },
};

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'Festive', href: '/shop?category=Festive' },
  { label: 'Giveaway', href: '/giveaway' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];
