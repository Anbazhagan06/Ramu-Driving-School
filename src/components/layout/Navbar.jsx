import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Pricing', href: '/pricing' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEsc);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen]);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  const linkBase =
    'text-[15px] font-bold transition-all duration-300 relative after:absolute after:bottom-[-4px] after:left-0 after:h-0.5 after:bg-primary after:transition-all after:duration-300';

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
            : 'bg-white py-5'
        }`}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-3 md:gap-4 group"
              aria-label="Go to home"
              onClick={handleLinkClick}
            >
              <div className="flex items-center">
                <img 
                  src="/LOGO RAMU.svg" 
                  alt="Ramu Driving School Logo"
                  className="
                  h-6 md:h-10 
                  w-auto 
                  object-contain 
                  transition-all duration-300 
                  group-hover:scale-105"/>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-10 font-bold">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.href}
                  className={({ isActive }) =>
                    `${linkBase} ${
                      isActive
                        ? 'text-primary hover:text-primary-light after:w-full '
                        : 'text-black-900 hover:text-primary after:w-0 hover:after:w-full'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              <Link 
                to="/contact" 
                className="bg-primary text-[#2D2D2E] px-6 py-2.5 rounded-xl font-bold text-sm shadow-yellow hover:bg-primary-light hover:-translate-y-0.5 transition-all duration-300"
              >
                Contact us
              </Link>
            </nav>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsOpen(true)}
              className="lg:hidden w-12 h-12 flex items-center justify-center rounded-xl bg-gray-50 text-black hover:text-primary hover:bg-primary/5 transition-all duration-300"
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-50 lg:hidden transition-opacity duration-300 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white shadow-2xl z-50 lg:hidden transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <img 
            src="/LOGO RAMU.svg" 
            alt="Ramu Driving School Logo"
            className="h-8 w-auto object-contain"
          />
          <button
            onClick={() => setIsOpen(false)}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-50 text-gray-400 hover:text-primary hover:bg-primary/10 transition-all duration-300"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-8 px-6">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.href}
                onClick={handleLinkClick}
                className={({ isActive }) =>
                  `text-lg font-medium px-5 py-4 rounded-2xl transition-all duration-300 ${
                    isActive
                      ? 'text-primary bg-primary/5'
                      : 'text-gray-700 hover:text-primary hover:bg-gray-50'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="p-6 border-t border-gray-100 bg-gray-50/50">
          <Link 
            to="/contact" 
            onClick={handleLinkClick}
            className="flex items-center justify-center w-full bg-primary text-black py-4 rounded-2xl font-bold text-lg shadow-yellow hover:bg-primary-light hover:-translate-y-1 transition-all duration-300"
          >
            Contact us
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;