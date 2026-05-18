import React from 'react';
import { Link } from 'react-router-dom';
import AboutSection from '../components/sections/About';

import ExpertTraining from '../components/sections/ExpertTraining';

const About = () => {
  return (
    <>
      {/* Page Header */}
      <section className="relative pt-28 md:pt-28 lg:pt-32 pb-16 md:pb-20 overflow-hidden bg-white border-b border-white-100">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 translate-x-1/2 blur-3xl pointer-events-none" />
        <div className="container-custom relative z-10">
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8 font-medium uppercase tracking-widest">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <span className="text-gray-300">/</span>
            <span className="text-black">About Us</span>
          </nav>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-6">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm font-medium uppercase tracking-widest text-primary">Our Story</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-medium text-black mb-8 leading-[1.1]">
              Driven by <span className="text-primary relative inline-block">Excellence
                <svg className="absolute -bottom-2 left-0 w-full h-3" viewBox="0 0 60 10" fill="none" preserveAspectRatio="none"><path d="M2 7C15 2 45 2 58 7" stroke="#FD5F1D" strokeWidth="3" strokeLinecap="round" opacity="0.2" /></svg>
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-2xl font-medium">
              We are committed to providing the highest quality driving education, combining safety with confidence to create responsible drivers.
            </p>
          </div>
        </div>
      </section>

      <AboutSection />
      <ExpertTraining />
    </>
  );
};

export default About;
