import React from 'react';
import { ArrowRight, BookOpen, Car, FileCheck, RefreshCcw } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';

const services = [
  {
    icon: BookOpen,
    title: 'Exam Guidance',
    description: 'Complete assistance for both theory and practical test scheduling.',
    color: 'bg-blue-50 text-blue-600',
    hoverBg: 'group-hover:bg-blue-600',
  },
  {
    icon: Car,
    title: 'Car Pickup',
    description: 'Free door-step pickup and drop-off service for all our students.',
    color: 'bg-green-50 text-green-600',
    hoverBg: 'group-hover:bg-green-600',
  },
  {
    icon: FileCheck,
    title: 'Exam Vehicle Service',
    description: 'Use our well-maintained school vehicles for your RTO driving test.',
    color: 'bg-purple-50 text-purple-600',
    hoverBg: 'group-hover:bg-purple-600',
  },
  {
    icon: RefreshCcw,
    title: 'Relearn Driving',
    description: 'Refresher courses for those who already have a license but lack confidence.',
    color: 'bg-orange-50 text-primary',
    hoverBg: 'group-hover:bg-primary',
  },
];

const ExtraServices = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <SectionTitle
          eyebrow="Extra Services"
          title="Extra services to support your driving journey"
          subtitle="We provide a range of additional services to ensure your driving journey is safe, smooth, and fully supported every step of the way."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white border border-white-100 rounded-2xl p-6 md:p-8 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 ${service.hoverBg} group-hover:text-white group-hover:scale-110`}>
                <service.icon size={26} />
              </div>

              <h3 className="text-lg font-medium text-black mb-2 group-hover:text-primary transition-colors">
                {service.title}
              </h3>

              <p className="text-sm text-gray-500 leading-relaxed mb-5">
                {service.description}
              </p>

              <a
                href="#"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:gap-2.5 transition-all duration-300"
              >
                Read More <ArrowRight size={15} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExtraServices;
