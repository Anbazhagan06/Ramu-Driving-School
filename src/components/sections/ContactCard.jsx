import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const iconMap = {
  address: MapPin,
  phone: Phone,
  email: Mail,
};

const ContactCard = ({ title, address, phone, email }) => {
  const items = [
    { type: 'address', value: address },
    { type: 'phone', value: phone, href: `tel:${phone}` },
    { type: 'email', value: email, href: `mailto:${email}` },
  ];

  return (
    <div className="bg-white border border-white-100 hover:border-gray-200 rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 p-8 flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0">
          <MapPin size={22} className="text-primary" />
        </div>
        <h3 className="text-xl font-medium text-black leading-tight">{title}</h3>
      </div>

      <div className="w-full h-px bg-gray-100" />

      <ul className="flex flex-col gap-5">
        {items.map(({ type, value, href }) => {
          const Icon = iconMap[type];
          return (
            <li key={type} className="flex items-start gap-4 group">
              <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary/5 transition-colors duration-300">
                <Icon size={18} className="text-gray-400 group-hover:text-primary transition-colors duration-300" />
              </div>
              {href ? (
                <a href={href} className="flex-1 text-[15px] font-medium text-gray-600 leading-relaxed group-hover:text-primary transition-colors duration-300 break-all">
                  {value}
                </a>
              ) : (
                <span className="flex-1 text-[15px] font-medium text-gray-600 leading-relaxed">{value}</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ContactCard;
