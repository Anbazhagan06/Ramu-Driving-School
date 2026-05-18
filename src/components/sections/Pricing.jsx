import React, { useState, useEffect, useRef } from 'react';
import { Check, Star } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';
import BookingModal from '../common/BookingModal';

const plans = [
 // TWO WHEELER TRAINING
  {
    title: "Basic",
    category: "Two Wheeler Training",
    features: [
      "Ground",
      "Straight road",
      "Main road",
      "Street",
      "5 days training (1 Hr/day)"
    ]
  },
  {
    title: "Premium",
    category: "Two Wheeler Training",
    popular: true,
    features: [
      "Ground",
      "Straight road",
      "Main road",
      "Street",
      "Eight shape",
      "7 days (1 Hr/day)"
    ]
  },

  // LICENCE
  {
    title: "Two Wheeler Licence",
    category: "Licence",
    features: ["Driving Licence for Scooter or Bike"]
  },
  {
    title: "2 & 4 Wheeler Licence",
    category: "Licence",
    popular: true,
    features: ["Driving Licence for Two Wheeler & Four Wheeler"]
  },

  // COMBO PACK
  {
    title: "Bronze",
    category: "Combo Pack",
    features: [
      "2W + 4W Licence",
      "2W Training (1Hr/5Days)",
      "4W Training 15 days (75KM)"
    ]
  },
  {
    title: "Gold",
    category: "Combo Pack",
    popular: true,
    features: [
      "2W + 4W Licence",
      "2W Training (1Hr/5Days)",
      "4W Training 10 days (150KM)"
    ]
  },
  {
    title: "Platinum",
    category: "Combo Pack",
    features: [
      "2W + 4W Licence",
      "2W Training (1Hr/5Days)",
      "4W Training 15 days (225KM)"
    ]
  },

  // CUSTOM COURSE
  {
    title: "Basic (5 Day)",
    category: "Custom Course",
    features: [
      "Traffic Roads",
      "Village Roads",
      "Narrow Streets",
      "Reverse & Parking"
    ]
  },
  {
    title: "Standard",
    category: "Custom Course",
    features: [
      "City Traffic",
      "National Highway",
      "Village Roads",
      "Reverse & Parking"
    ]
  },
  {
    title: "Pro",
    category: "Custom Course",
    popular: true,
    features: [
      "Heavy Traffic",
      "Highway",
      "Hill Roads",
      "Reverse & Parking"
    ]
  },

  // OWN CAR TRAINING
  {
    title: "Own Car Basic",
    category: "Own Car Training",
    features: [
      "Local streets & Hills",
      "City traffic & Highways",
      "Reverse & Parking",
      "Defensive Driving",
      "10 Classes (1 Hr)"
    ]
  },
  {
    title: "Own Car Pro",
    category: "Own Car Training",
    popular: true,
    features: [
      "All Basic Features",
      "Real-time practice",
      "10 Classes (1.5 Hr)"
    ]
  },

  // TRAINING ONLY
  {
    title: "Training Bronze",
    category: "Training Only",
    features: [
      "15 Days",
      "5KM/day",
      "Ground + Roads",
      "Parking Practice"
    ]
  },
  {
    title: "Training Gold",
    category: "Training Only",
    features: [
      "10 Days",
      "15KM/day",
      "Highway + U-turn",
      "Driving Techniques"
    ]
  },
  {
    title: "Training Platinum",
    category: "Training Only",
    popular: true,
    features: [
      "15 Days",
      "225KM",
      "Own Car + Night Driving"
    ]
  }
];

/* ─── Animated Card wrapper ─── */
const PricingCard = ({ plan, index, onChoose }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${(index % 3) * 120}ms`,
      }}
      className={`
        group relative flex flex-col rounded-3xl p-[2px] transition-all duration-500 ease-out
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
        ${plan.popular
          ? 'bg-gradient-to-br from-primary via-primary/80 to-amber-400 shadow-yellow hover:shadow-yellow-lg scale-[1.03] z-10'
          : 'bg-gradient-to-br from-gray-200 via-gray-100 to-white hover:from-primary/40 hover:via-primary/20 hover:to-primary/5'
        }
        hover:-translate-y-2 hover:scale-[1.04]
      `}
    >
      {/* ── Best Value Badge ── */}
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
          <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-primary to-amber-500 text-white text-[11px] font-semibold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg shadow-primary/30 ring-2 ring-white">
            <Star size={12} fill="currentColor" />
            Best Value
          </span>
        </div>
      )}

      {/* Inner card surface */}
      <div className={`
        relative flex flex-col flex-grow rounded-[22px] px-6 py-8 md:px-7 md:py-9
        bg-white
        transition-shadow duration-300
        ${plan.popular
          ? 'shadow-none'
          : 'shadow-card group-hover:shadow-card-hover'
        }
      `}>

        {/* Category pill */}
        <div className="flex justify-center mb-4">
          <span className={`
            inline-block text-[10px] font-semibold uppercase tracking-[0.15em] px-3 py-1 rounded-full
            ${plan.popular
              ? 'bg-primary/15 text-primary-dark'
              : 'bg-gray-100 text-gray-500'
            }
          `}>
            {plan.category}
          </span>
        </div>

        {/* Plan Name */}
        <h3 className={`
          text-center text-2xl font-medium leading-tight mb-1
          ${plan.popular ? 'text-black' : 'text-gray-800'}
        `}>
          {plan.title}
        </h3>

        {/* Decorative divider */}
        <div className="flex items-center justify-center gap-2 my-5">
          <span className={`h-px flex-1 max-w-[40px] ${plan.popular ? 'bg-primary/40' : 'bg-gray-200'}`} />
          <span className={`w-1.5 h-1.5 rounded-full ${plan.popular ? 'bg-primary' : 'bg-gray-300'}`} />
          <span className={`h-px flex-1 max-w-[40px] ${plan.popular ? 'bg-primary/40' : 'bg-gray-200'}`} />
        </div>

        {/* Features */}
        <div className="flex-grow mb-8">
          <ul className="space-y-3">
            {plan.features.map((feature, i) => (
              <li key={i} className="flex items-start gap-3 group/item">
                <span className={`
                  mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0
                  transition-colors duration-200
                  ${plan.popular
                    ? 'bg-primary text-white'
                    : 'bg-primary/10 text-primary group-hover/item:bg-primary group-hover/item:text-white'
                  }
                `}>
                  <Check size={12} strokeWidth={3} />
                </span>
                <span className="text-sm text-gray-600 font-medium leading-relaxed">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA Button */}
        <button
          onClick={() => onChoose(plan.title)}
          className={`
            relative w-full py-3.5 px-6 rounded-2xl font-semibold text-sm tracking-wide
            transition-all duration-300 overflow-hidden
            ${plan.popular
              ? 'bg-gradient-to-r from-primary to-amber-500 text-white shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/35 hover:-translate-y-0.5 active:translate-y-0'
              : 'bg-gray-900 text-white hover:bg-primary hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5 active:translate-y-0'
            }
          `}
        >
          <span className="relative z-10">Choose Plan</span>
        </button>
      </div>
    </div>
  );
};

const Pricing = () => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleChoosePlan = (planTitle) => {
    setSelectedPlan(planTitle);
    setIsModalOpen(true);
  };

  return (
    <section id="pricing" className="relative section-padding overflow-hidden">
      {/* Subtle background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-white-50 via-white to-gray-50 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10">
        <SectionTitle
          eyebrow="Pricing Plans"
          title="Our Pricing Plans"
          subtitle="Discover our pricing plans, choose your perfect match and start your journey today."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 mt-4">
          {plans.map((plan, index) => (
            <PricingCard
              key={index}
              plan={plan}
              index={index}
              onChoose={handleChoosePlan}
            />
          ))}
        </div>
      </div>

      {/* Booking Modal */}
      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        planName={selectedPlan} 
      />
    </section>
  );
};

export default Pricing;
