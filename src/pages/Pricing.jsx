import React from 'react';
import { Link } from 'react-router-dom';
import PricingSection from '../components/sections/Pricing';
import FAQ from '../components/sections/FAQ';

const Pricing = () => {
  return (
    <>
      {/* Page Header */}
      <section className="relative pt-28 md:pt-28 lg:pt-32 pb-16 md:pb-28 overflow-hidden bg-white border-b border-white-100">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 translate-x-1/2 blur-3xl pointer-events-none" />
        <div className="container-custom relative z-10">
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8 font-medium uppercase tracking-widest">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <span className="text-gray-300">/</span>
            <span className="text-black">Pricing Plans</span>
          </nav>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-6">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm font-medium uppercase tracking-widest text-primary">Simple Pricing</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-medium text-black mb-8 leading-[1.1]">
              Affordable <span className="text-primary relative inline-block">Plans
                <svg className="absolute -bottom-2 left-0 w-full h-3" viewBox="0 0 60 10" fill="none" preserveAspectRatio="none"><path d="M2 7C15 2 45 2 58 7" stroke="#FD5F1D" strokeWidth="3" strokeLinecap="round" opacity="0.2" /></svg>
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-2xl font-medium">
              Transparent pricing with no hidden costs. Choose the perfect driving package that fits your goals and budget.
            </p>
          </div>
        </div>
      </section>

      <PricingSection />
      <FAQ />
    </>
  );
};

export default Pricing;
