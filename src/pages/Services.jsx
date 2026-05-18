import React from 'react';
import { Link } from 'react-router-dom';
import ServicesSection from '../components/sections/Services';
import ExtraServices from '../components/sections/ExtraServices';
import FAQ from '../components/sections/FAQ';

const Services = () => {
  return (
    <>
      {/* Page Header */}
      <section className="relative pt-28 md:pt-28 lg:pt-32 pb-16 md:pb-28 overflow-hidden bg-white border-b border-white-100">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 translate-x-1/2 blur-3xl pointer-events-none" />
        <div className="container-custom relative z-10">
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8 font-medium uppercase tracking-widest">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <span className="text-gray-300">/</span>
            <span className="text-black">Our Services</span>
          </nav>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-6">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm font-medium uppercase tracking-widest text-primary">Training Programs</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-medium text-black mb-8 leading-[1.1]">
              Expert <span className="text-primary relative inline-block">Training
                <svg className="absolute -bottom-2 left-0 w-full h-3" viewBox="0 0 60 10" fill="none" preserveAspectRatio="none"><path d="M2 7C15 2 45 2 58 7" stroke="#FD5F1D" strokeWidth="3" strokeLinecap="round" opacity="0.2" /></svg>
              </span> Services
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-2xl font-medium">
              Discover our comprehensive range of driving courses designed to take you from a beginner to a confident, professional driver.
            </p>
          </div>
        </div>
      </section>

      <ServicesSection />
      <ExtraServices />
      <FAQ />
    </>
  );
};

export default Services;
