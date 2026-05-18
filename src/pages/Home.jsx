import React from 'react';
import Hero from '../components/sections/Hero';
import Features from '../components/sections/Features';
import Services from '../components/sections/Services';
import About from '../components/sections/About';
import Testimonials from '../components/sections/Testimonials';
import CTA from '../components/sections/CTA';

const Home = () => {
  return (
    <>
      <Hero />
      <Features />
      <Services />
      <About />
      <Testimonials />
      <CTA />
    </>
  );
};

export default Home;
