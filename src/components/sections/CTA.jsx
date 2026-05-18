import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import Button from '../common/Button';

import blog1 from '../../assets/localized/blog2.jpg';

const CTA = () => {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={blog1}
          alt="Driving background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark/90 via-dark/85 to-dark/80" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-32 h-32 border border-white/10 rounded-full" />
      <div className="absolute bottom-10 right-10 w-48 h-48 border border-white/5 rounded-full" />
      <div className="absolute top-1/2 right-1/4 w-20 h-20 border border-primary/20 rounded-full" />

      <div className="container-custom relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-sm font-medium mb-6 backdrop-blur-sm">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            Start Your Journey Today
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-white leading-tight mb-6">
            Ready to Start Your <span className="text-primary">Driving Journey?</span>
          </h2>

          <p className="text-lg text-gray-300 leading-relaxed mb-10 max-w-2xl mx-auto">
            Join thousands of successful graduates who learned to drive with confidence. Book your first lesson today and take the first step toward freedom on the road.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/pricing" size="lg" icon={<ArrowRight size={18} />}>
              Book Now
            </Button>
            <Button href="tel:+918015156573" variant="outline-white" size="lg" icon={<Phone size={18} />}>
              Call Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
