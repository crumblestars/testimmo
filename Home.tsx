import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '@/components/home/Hero';
import { SearchBar } from '@/components/home/SearchBar';
import { FeaturedProperties } from '@/components/home/FeaturedProperties';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { ContactSection } from '@/components/home/ContactSection';

export const Home = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      el?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <>
      <Hero />
      <SearchBar />
      <FeaturedProperties />
      <WhyChooseUs />
      <ContactSection />
    </>
  );
};

export default Home;
