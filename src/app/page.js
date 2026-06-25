import Hero from '@/components/ui/Hero';
import Services from '@/components/ui/Services';
import Categories from '@/components/ui/Categories';
import FabricStrip from '@/components/ui/FabricStrip';
import FeaturedProducts from '@/components/ui/FeaturedProducts';
import GiveawayBanner from '@/components/ui/GiveawayBanner';
import AboutBrand from '@/components/ui/AboutBrand';
import FounderMessage from '@/components/ui/FounderMessage';
import Testimonials from '@/components/ui/Testimonials';
import Newsletter from '@/components/ui/Newsletter';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Categories />
      <FabricStrip />
      <FeaturedProducts />
      <GiveawayBanner />
      <AboutBrand />
      <FounderMessage />
      <Testimonials />
      <Newsletter />
    </>
  );
}
