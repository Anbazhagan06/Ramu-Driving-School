import React from 'react';
import { ArrowRight } from 'lucide-react';
import Button from '../common/Button';
import aboutUsImg from "../../assets/about_us2.jpeg";

const stats = [
  { value: '1K+', label: 'Happy Students' },
  { value: '99%', label: 'Pass Rate' },
  { value: '5+', label: 'Expert Instructors' },
  { value: '3+', label: 'Years Experience' },
];

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen lg:h-screen flex items-center pt-28 md:pt-28 overflow-hidden bg-gradient-to-br from-gray-50 via-white to-orange-50/30">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-100/40 rounded-full blur-3xl" />
      <div className="absolute top-40 right-1/4 w-4 h-4 bg-primary/20 rounded-full animate-float" />
      <div className="absolute top-60 left-1/4 w-3 h-3 bg-primary/30 rounded-full animate-float-slow" />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center pb-10">
          
          {/* Left Content */}
          <div className="flex flex-col items-start">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 text-black text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              Welcome to Ramu Driving School
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium text-black leading-[1.2] mb-6 tracking-normal">
              Learn to Drive <span className="relative inline-block"><span className="relative z-10 text-primary">Safely</span><svg className="absolute -bottom-1 left-0 w-full h-2 sm:h-3 text-primary/20 -z-0" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M0,10 Q50,20 100,10 L100,20 L0,20 Z" fill="currentColor"></path></svg></span> and Confidently
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed mb-8 max-w-lg">
              Master the road with expert guidance. Our certified instructors provide comprehensive training for all skill levels, ensuring you become a safe and confident driver.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8 w-full sm:w-auto">
              <Button href="/pricing" size="lg" icon={<ArrowRight size={20} />} className="w-full sm:w-auto justify-center">
                Explore Our Plans
              </Button>
              <Button href="/contact" variant="outline" size="lg" className="w-full sm:w-auto justify-center">
                Contact Us
              </Button>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 lg:gap-8 w-full pt-6 border-t border-gray-100">
              {stats.map((stat) => (
                <div key={stat.label} className="text-left">
                  <div className="text-3xl font-medium text-black">{stat.value}</div>
                  <div className="text-xs text-gray-500 mt-1 uppercase tracking-wider font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="relative flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-lg lg:max-w-none">
              {/* Background shape */}
              <div className="absolute inset-4 bg-gradient-to-br from-primary/10 to-orange-200/20 rounded-[2.5rem] transform rotate-3 scale-105" />
              
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl max-h-[70vh]">
                <img
                  src={aboutUsImg}
                  alt="Student learning to drive at Ramu Driving School"
                  className="w-full h-[250px] sm:h-[350px] lg:h-[480px] object-cover"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              {/* Floating Card */}
              <div className="absolute -bottom-4 -left-4 sm:bottom-6 sm:left-6 bg-white rounded-2xl shadow-card-hover p-4 flex items-center gap-4 animate-float z-0">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-black">100% Safe</p>
                  <p className="text-xs text-gray-500">Expert Instruction</p>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -top-2 -right-2 sm:top-6 sm:right-6 bg-primary text-white rounded-2xl shadow-yellow p-5 animate-float-slow z-0">
                <div className="text-3xl font-medium">99%</div>
                <div className="text-xs font-medium opacity-90 mt-1 uppercase tracking-wider">Pass Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

