import React from 'react';
import { Users, Award, MonitorSmartphone, ShieldCheck } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';

const features = [
  {
    icon: ShieldCheck,
    title: 'Always Wear Safety Gear',
    description: 'Always wear your seatbelt in cars and ensure your helmet is properly fastened on two-wheelers.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: MonitorSmartphone,
    title: 'Follow Speed Limits',
    description: 'Follow speed limits strictly, especially in city areas, school zones, and heavy traffic conditions.',
    color: 'bg-green-50 text-green-600',
  },
  {
    icon: Users,
    title: 'Maintain Safe Distance',
    description: 'Maintain a safe distance from the vehicle in front to avoid collisions and give yourself time to react.',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    icon: Award,
    title: 'Obey Traffic Rules',
    description: 'Follow lane discipline, use indicators before turning, and never ride or drive against traffic.',
    color: 'bg-orange-50 text-primary',
  },
];

const Features = () => {
  return (
    <section id="features" className="section-padding bg-white border-t border-white-100">
      <div className="container-custom">
        <SectionTitle
          eyebrow="Safety First"
          title="Essential Driving Tips"
          subtitle="Important safety guidelines and best practices for both car and two-wheeler drivers to ensure a safe journey."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white border border-gray-100 hover:border-gray-200 rounded-2xl p-8 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 text-center flex flex-col items-center h-full"
            >
              <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-md transition-all duration-300 flex-shrink-0`}>
                <feature.icon size={28} />
              </div>
              <h3 className="text-xl font-medium text-black mb-3 leading-snug group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
