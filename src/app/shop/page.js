import { Suspense } from 'react';
import ShopClient from './ShopClient';

export const metadata = {
  title: 'Shop All Kurtis',
  description:
    'Browse every Soni Paridhan kurti — filter by occasion, fabric, size and price. Premium ethnic wear, every piece under ₹1000, free Pan-India shipping.',
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="container section">Loading the collection…</div>}>
      <ShopClient />
    </Suspense>
  );
}
