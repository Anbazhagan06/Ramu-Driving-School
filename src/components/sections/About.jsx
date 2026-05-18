import React from 'react';
import { ArrowRight } from 'lucide-react';
import Button from '../common/Button';
import FeatureItem from '../common/FeatureItem';

import blog2 from '../../assets/localized/blog2.jpg';
import blog3 from '../../assets/localized/blog3.jpg';
import blog4 from '../../assets/localized/blog4.webp';
import about3 from '../../assets/localized/about3.jpg';

const About = () => {
  return (
    <section
      id="about"
      className="section-padding bg-white border-t border-white-100"
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* LEFT IMAGE GRID */}
          <div className="relative lg:sticky lg:top-32">
            <div className="grid grid-cols-2 gap-4">

              {/* LEFT COLUMN */}
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300">
                  <img
                    src={blog2}
                    alt="Driving instructor with student"
                    className="w-full h-[220px] object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300">
                  <img
                    src={about3}
                    alt="Highway driving practice"
                    className="w-full h-[220px] object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* RIGHT COLUMN */}
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300">
                  <img
                    src={blog3}
                    alt="Modern training vehicle"
                    className="w-full h-[160px] object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300">
                  <img
                    src={blog4}
                    alt="Driving dashboard"
                    className="w-full h-[260px] object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

            </div>

            {/* EXPERIENCE BADGE (inside relative parent) */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-primary text-white rounded-2xl px-6 py-4 shadow-yellow text-center animate-float-slow">
              <div className="text-3xl font-medium">3+</div>
              <div className="text-sm font-medium opacity-90 mt-1 uppercase tracking-wider">
                Years Experience
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-6">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm font-medium uppercase tracking-widest text-primary">
                Why Choose Us?
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-[42px] font-medium text-black leading-tight mb-6">
              Our Commitment
            </h2>

            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              At Ramu Driving School, we focus on delivering the best training experience with:
            </p>

            <div className="space-y-5 mb-10 w-full">
              {[
                'Personalized one-on-one mentoring for faster learning',
                'Dedicated female instructors for two-wheeler training',
                'Personal car training tailored to your comfort',
                'Get your learners license in just 30 minutes after registration!',
                'Training by highly experienced and certified instructors',
                'Fully maintained and conditioned cars for safe practice',
                'Hands-on practice sessions across different terrains',
                'Monthly car maintenance workshops to enhance your skills',
                'Flexible class schedules to fit your lifestyle',
              ].map((item, i) => (
                <FeatureItem key={i} text={item} />
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="about" size="lg" icon={<ArrowRight size={20} />}>
                More About Us
              </Button>
              <Button href="contact" variant="outline" size="lg">
                Contact Us
              </Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;