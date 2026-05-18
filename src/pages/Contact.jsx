import { Link } from 'react-router-dom';
import ContactCard from '../components/sections/ContactCard';
import ContactForm from '../components/sections/ContactForm';

const offices = [
  { title: 'Vellore Office', 
    address: 'Opp to VIT 3rd Gate, VIT Road Katpadi, Vellore - 632014', 
    phone: '+91 8015156573',
    email: 'ramudrivingschool004@gmail.com'},
];

const Contact = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-28 md:pt-28 lg:pt-32 pb-16 md:pb-20 overflow-hidden bg-white border-b border-white-100">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 translate-x-1/2 blur-3xl pointer-events-none" />
        <div className="container-custom relative z-10">
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-8 font-medium uppercase tracking-widest">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <span className="text-gray-300">/</span>
            <span className="text-black">Contact Us</span>
          </nav>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-6">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm font-medium uppercase tracking-widest text-primary">Get In Touch</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-medium text-black mb-8 leading-[1.1]">
              Let's Start Your <span className="text-primary relative inline-block">Driving
                <svg className="absolute -bottom-2 left-0 w-full h-3" viewBox="0 0 60 10" fill="none" preserveAspectRatio="none"><path d="M2 7C15 2 45 2 58 7" stroke="#FD5F1D" strokeWidth="3" strokeLinecap="round" opacity="0.2" /></svg>
              </span> Journey
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-2xl font-medium">
              Have questions about our training programs, licensing, or pricing? Our team is here to guide you every step of the way.
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <ContactForm />
        </div>
      </section>

      {/* Map & Office Section */}
      <section className="section-padding bg-white border-t border-gray-100">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Contact Details */}
            <div className="lg:col-span-5 space-y-10">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-6">
                  <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  <span className="text-sm font-medium uppercase tracking-widest text-primary">Our Location</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-medium text-black mb-6">Visit Our Office</h2>
                <p className="text-lg text-gray-600 leading-relaxed font-medium">
                  We're conveniently located in the heart of Vellore. Come say hello and check out our modern training vehicles.
                </p>
              </div>
              
              <div className="space-y-6">
                {offices.map((office) => (
                  <ContactCard key={office.title} {...office} />
                ))}
              </div>
            </div>

            {/* Right: Google Map */}
            <div className="lg:col-span-7">
              <div className="relative group">
                <div className="absolute -inset-4 bg-primary/5 rounded-[40px] blur-2xl group-hover:bg-primary/10 transition-colors duration-500" />
                <div className="relative w-full h-[450px] lg:h-[600px] rounded-[32px] overflow-hidden shadow-card border-2 border-white ring-1 ring-gray-100">
                  <iframe
                    title="Ramu Driving School Location"
                    src="https://www.google.com/maps?q=Vellore,Tamil%20Nadu,India&output=embed"
                    className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
