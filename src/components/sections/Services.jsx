import { Check } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';

export default function ServicesSection() {
  const services = [
    {
      title: "Two Wheeler Training",
      desc: "Learn bike/scooter driving from basic to advanced with real road practice.",
      points: [
        "Ground & balance training",
        "Straight & main road driving",
        "Street & traffic handling",
        "8 shape practice",
        "5–7 days training"
      ]
    },
    {
      title: "Driving Licence Service",
      desc: "Complete support for getting your driving licence quickly and easily.",
      points: [
        "Two Wheeler Licence",
        "2 & 4 Wheeler Licence",
        "LLR within 25 minutes",
        "Document support",
        "RTO process guidance"
      ]
    },
    {
      title: "Combo Packages",
      desc: "Get licence + training together in one package.",
      points: [
        "2W + 4W Licence",
        "Bike training included",
        "Car training included",
        "Multiple plans (Bronze/Gold/Platinum)",
        "Real road driving experience"
      ]
    },
    {
      title: "Custom Driving Course",
      desc: "Choose what you want to learn based on your comfort.",
      points: [
        "City traffic driving",
        "Highway driving",
        "Hill road practice",
        "Village roads",
        "Reverse & parking"
      ]
    },
    {
      title: "Own Car Training",
      desc: "Learn driving using your own car with expert guidance.",
      points: [
        "Doorstep training",
        "Local & highway practice",
        "Defensive driving",
        "Real-time road learning",
        "Flexible timing"
      ]
    },
    {
      title: "Training Only",
      desc: "Only driving training without licence process.",
      points: [
        "Ground basics",
        "Traffic road practice",
        "Parking & reverse",
        "U-turn & slope driving",
        "Beginner to advanced levels"
      ]
    }
  ];

  return (
    <section className="bg-white-50 section-padding border-t border-white-100">
      <div className="container-custom">
        <SectionTitle
          eyebrow="Explore Our Plans"
          title="Our Services"
          subtitle="Discover our comprehensive range of driving courses and specialized training programs designed for you."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => {
            const cardId = service.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
            return (
              <div
                key={index}
                id={cardId}
                className="bg-white border border-gray-100 hover:border-gray-200 p-8 rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 h-full flex flex-col group scroll-m-32"
              >
              <h3 className="text-xl font-medium text-black mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                  {service.desc}
                </p>
                <ul className="space-y-3 text-sm text-gray-600 mb-8">
                  {service.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-1 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Check size={12} className="text-primary" />
                      </div>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
