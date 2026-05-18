import React from 'react';
import { Calendar, UserCheck, Car, DollarSign } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';

const services = [
  {
    icon: Calendar,
    title: 'Flexible Batches',
    description: 'We offer early morning and late evening classes to fit your busy schedule perfectly.',
    color: 'bg-blue-50 text-blue-600',
    border: 'hover:border-blue-200',
  },
  {
    icon: UserCheck,
    title: 'Expert Mentorship',
    description: 'Get trained by certified experts who focus on defensive driving and road safety.',
    color: 'bg-green-50 text-green-600',
    border: 'hover:border-green-200',
  },
  {
    icon: Car,
    title: 'Modern Fleet',
    description: 'Practice in our latest model vehicles equipped with dual-control safety systems.',
    color: 'bg-purple-50 text-purple-600',
    border: 'hover:border-purple-200',
  },
  {
    icon: DollarSign,
    title: 'Transparent Pricing',
    description: 'No hidden charges or extra fees. Pay only for the training you receive.',
    color: 'bg-orange-50 text-primary',
    border: 'hover:border-primary-200',
  },
];

const ExpertTraining = () => {
  return (
    <section className="section-padding bg-white-50">
      <div className="container-custom">
        <SectionTitle
          eyebrow="Our Services"
          title="Expert Training for Safe and Confident Driving"
          subtitle="Comprehensive driving education with professional instructors and modern facilities."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group bg-white border border-white-100 rounded-2xl p-6 md:p-8 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 text-center ${service.border}`}
            >
              <div className={`w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon size={28} />
              </div>
              <h3 className="text-lg font-medium text-black mb-3">{service.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExpertTraining;
