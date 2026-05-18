import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';


const testimonials = [
  {
    name: 'Madhusudhan',
    role: 'New Driver',
    text: "Great experience with RAMU Driving School The cars are well-maintained, and the trainers are very patient with beginners. Friendly service and easy to book lessons. highly recommend School for their professional and flexible approach. They worked around my schedule and the instructors were always on time. They focus not just on passing the test, but on teaching safe driving habits. Thanku sir🤝🙏",
    rating: 5,
  },
  {
    name: 'Saranya',
    role: 'College Student',
    text: "I had no prior driving experience when I joined this ramu driving school, but the instructors were extremely professional, friendly, and patient throughout my training. They taught me both two-wheeler and four-wheeler driving very clearly and helped me build confidence without fear. Their continuous encouragement and supportive attitude made learning easy and comfortable. I am truly grateful to the entire team for providing such excellent training. Truly a great place to learn driving....",
    rating: 5,
  },
  {
    name: 'Malarkodi',
    role: 'Working Professional',
    text: "I had an amazing experience learning here. The mentors are not only highly experienced but also incredibly friendly. Their teaching approach is fantastic—they make you feel completely at ease, almost like you’re part of their family. I’ll truly miss my coach! They always ensured I was comfortable, both during the driving sessions and with the timings. Even if you have zero driving knowledge, they will mold you into a confident, professional driver. Thank you so much for the wonderful support, the guidance, and for giving me this opportunity.",
    rating: 5,
  },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);

  const next = () => setActive((prev) => (prev + 1) % testimonials.length);
  const prev = () => setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="section-padding bg-white-50 border-t border-white-100">
      <div className="container-custom">
        <SectionTitle
          eyebrow="Testimonials"
          title="Success Stories from Our Learners"
          subtitle="Discover how our smart training methods helped students become skilled, safe drivers."
        />

        {/* Desktop: 3-column grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white border border-gray-100 hover:border-gray-200 rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 relative h-full flex flex-col justify-between"
            >
              <div>
                {/* Quote Icon */}
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <Quote size={22} className="text-primary" />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Text */}
                <p className="text-gray-600 leading-relaxed mb-8 text-[15px]">
                  {testimonial.text}
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-white-100 mt-auto">
                <div>
                  <h4 className="font-medium text-black text-sm">{testimonial.name}</h4>
                  <p className="text-xs text-gray-500 font-medium">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: Carousel */}
        <div className="md:hidden">
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-card relative">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-5">
              <Quote size={18} className="text-primary" />
            </div>

            <div className="flex gap-1 mb-4">
              {Array.from({ length: testimonials[active].rating }).map((_, i) => (
                <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>

            <p className="text-gray-600 leading-relaxed mb-6 text-sm">
              {testimonials[active].text}
            </p>

            <div className="flex items-center gap-4 pt-5 border-t border-white-100">
              <div>
                <h4 className="font-medium text-black text-sm">{testimonials[active].name}</h4>
                <p className="text-xs text-gray-500 font-medium">{testimonials[active].role}</p>
              </div>
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === active ? 'bg-primary w-6' : 'bg-gray-300'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
