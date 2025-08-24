import { Hero } from '@/components/home/Hero';
import { FeaturedEvents } from '@/components/home/FeaturedEvents';
import { Categories } from '@/components/home/Categories';
import { Footer } from '@/components/layout/Footer';

export default function Home() {
  return (
    <div>
      <Hero />
      <Categories />
      <FeaturedEvents />
      <Footer />
    </div>
  );
}