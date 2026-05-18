import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-white pt-12 md:pt-16 pb-8 relative overflow-hidden">
      {/* Background Car SVG */}
      <div className="absolute left-1/2 bottom-8 -translate-x-1/2 w-full max-w-[900px] pointer-events-none opacity-[0.05] select-none z-0">
        <img
          src="/car.svg"
          alt=""
          className="w-full h-auto object-contain"
        />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 mb-10">

          {/* 1. Brand Info */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <Link to="/" className="flex items-center gap-4 group mb-6">
              <div className="flex items-center">
                <img
                  src="/LOGO RAMU.svg"
                  alt="Ramu Driving School Logo"
                  className="h-10 md:h-10 w-auto object-contain object-left transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </Link>
            <p className="text-sm text-gray-600 leading-relaxed font-medium mb-6 pr-4 lg:pr-8">
              At Ramu Driving School, we focus on delivering the best training experience with certified instructors and modern vehicles.
            </p>
            <div className="flex gap-4">
              {[
                {
                  name: 'Facebook',
                  href: 'https://www.facebook.com/share/1FwmBNZmVF/',
                  svg: <path fill="currentColor" d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                },
                {
                  name: 'Instagram',
                  href: 'https://www.instagram.com/ramu_driving_school?igsh=MWpxZjF0dXFld296YQ==',
                  svg: <path fill="currentColor" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm3.975-9.658a1.44 1.44 0 100-2.881 1.44 1.44 0 000 2.881z" />
                },
                {
                  name: 'YouTube',
                  href: 'https://youtube.com/@vellorecitycartrainers5186?si=cTFr61L1AmyESV_q',
                  svg: <path fill="currentColor" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 border border-gray-200 transition-all duration-300 hover:bg-primary hover:border-primary hover:text-dark hover:-translate-y-1 hover:shadow-yellow group relative"
                  aria-label={social.name}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" className="transition-transform duration-300 group-hover:scale-110">
                    {social.svg}
                  </svg>

                  {/* Tooltip */}
                  <span className="absolute -top-10 scale-0 group-hover:scale-100 transition-transform duration-300 bg-dark text-white text-xs font-medium px-3 py-1.5 rounded-lg whitespace-nowrap">
                    {social.name}
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 border-4 border-transparent border-t-dark"></span>
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* 2. Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-lg font-medium text-black mb-4 lg:mb-5">Quick Links</h4>
            <ul className="space-y-3 font-medium">
              {[
                { name: 'Home', href: '/' },
                { name: 'About Us', href: '/about' },
                { name: 'Services', href: '/services' },
                { name: 'Pricing', href: '/pricing' },
                { name: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-sm text-gray-600 hover:text-primary transition-all duration-300 inline-block hover:translate-x-1">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Services */}
          <div className="lg:col-span-3">
            <h4 className="text-lg font-medium text-black mb-4 lg:mb-5">Our Services</h4>
            <ul className="space-y-3 font-medium">
              {[
                { name: 'Two Wheeler Training', id: 'two-wheeler-training' },
                { name: 'Driving Licence Service', id: 'driving-licence-service' },
                { name: 'Combo Packages', id: 'combo-packages' },
                { name: 'Custom Driving Course', id: 'custom-driving-course' },
                { name: 'Own Car Training', id: 'own-car-training' },
                { name: 'Training Only', id: 'training-only' }
              ].map((service) => (
                <li key={service.name}>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-sm text-gray-600 hover:text-primary transition-all duration-300 inline-block hover:translate-x-1"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Contact Info */}
          <div className="lg:col-span-3">
            <h4 className="text-lg font-medium text-black mb-4 lg:mb-5">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 group">
                <div className="w-9 h-9 rounded-xl bg-gray-50 flex items-center justify-center flex-shrink-0 text-primary group-hover:bg-primary/10 transition-colors duration-300">
                  <MapPin size={18} />
                </div>
                <span className="text-sm text-gray-600 font-medium leading-relaxed mt-0.5">
                  Opp to VIT 3rd Gate, VIT Road<br />Katpadi, Vellore - 632014
                </span>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="w-9 h-9 rounded-xl bg-gray-50 flex items-center justify-center flex-shrink-0 text-primary group-hover:bg-primary/10 transition-colors duration-300">
                  <Phone size={18} />
                </div>
                <a href="tel:8015156573" className="text-sm text-gray-600 font-medium hover:text-primary transition-colors">
                  +91 80151 56573
                </a>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="w-9 h-9 rounded-xl bg-gray-50 flex items-center justify-center flex-shrink-0 text-primary group-hover:bg-primary/10 transition-colors duration-300">
                  <Mail size={18} />
                </div>
                <a href="mailto:ramudrivingschool004@gmail.com" className="text-sm text-gray-600 font-medium hover:text-primary transition-colors truncate">
                  ramudrivingschool004@gmail.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-100 pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
          <p className="text-sm text-gray-500 font-medium text-center md:text-left">
            &copy; {new Date().getFullYear()} Ramu Driving School. All rights reserved.
          </p>
          <div className="flex justify-center items-center">
            <Link to="https://azerotech.com/">
              <img
                src="/azero-logo-yellow.svg"
                alt="Azerotech Logo"
                className="h-10 md:h-12 w-auto object-contain"
              />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
