import React from 'react';
import { Hero } from '@/components/home/Hero';
import { InfiniteMarquee } from '@/components/common/InfiniteMarquee';
import { TrustStrip } from '@/components/home/TrustStrip';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { StatsCounter } from '@/components/common/StatsCounter';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { PromoBanner } from '@/components/home/PromoBanner';
import { BestSellersSlider } from '@/components/home/BestSellersSlider';
import { WholesalePromo } from '@/components/home/WholesalePromo';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';

export default function HomePage() {
  return (
    <>
      <Hero />
      <InfiniteMarquee />
      <TrustStrip />
      <CategoryGrid />
      <StatsCounter />
      <FeaturedProducts />
      <PromoBanner />
      <BestSellersSlider />
      <WholesalePromo />
      <WhyChooseUs />
    </>
  );
}
