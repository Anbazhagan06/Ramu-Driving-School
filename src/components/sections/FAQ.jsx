import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import tipsBannerImg from "../../assets/tips_banner.png";

const faqs = [
  {
    question: 'How can I enroll in a driving course?',
    answer: 'You can either visit our driving school in person or click the Contact button in the header to chat on WhatsApp or call us directly.',
  },
  {
    question: 'What happens if I skip a class?',
    answer: 'Any skipped class can be rescheduled and adjusted with another session at your convenience.',
  },
  {
    question: 'Is two-wheeler training available?',
    answer: 'Yes, it is available. Female students can also opt for personalized training with a female instructor.',
  },
  {
    question: 'What can a student expect from Ramu Driving School?',
    answer: 'Students can expect professional, personalized driving training, hands-on practice in different terrains, fully maintained vehicles, and continuous support even after completing their classes.',
  },
  {
    question: 'Is there a course suitable for someone who is completely new to driving?',
    answer: 'Yes, we have beginner-friendly courses. Please check our plans section for detailed information.',
  },
  {
    question: 'How long does it take to complete a driving course?',
    answer: 'The duration depends on the type of vehicle and your practice frequency. Typically, a standard car course takes 2–4 weeks, while a two-wheeler course can be completed in 1–3 weeks.',
  },
  {
    question: 'Do you provide license guidance after training?',
    answer: 'Yes, we guide students through the process of applying for a learner’s license in just 30 minutes and permanent driving license, including documentation and test preparation.',
  },
  {
    question: 'Are there special courses for female students?',
    answer: 'Yes, we offer personalized two-wheeler training with female instructors for female students to ensure comfort and confidence while learning.',
  },
];

const AccordionItem = ({ faq, isOpen, onClick, index }) => {
  return (
    <div
      className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
        isOpen
          ? 'border-primary/30 bg-primary/[0.02] shadow-sm'
          : 'border-white-100 bg-white hover:border-gray-200 shadow-sm hover:shadow-card'
      }`}
    >
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left"
        aria-expanded={isOpen}
      >
        <span className={`text-base md:text-lg font-medium transition-colors ${
          isOpen ? 'text-primary' : 'text-black'
        }`}>
          {faq.question}
        </span>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
          isOpen
            ? 'bg-primary text-white rotate-180'
            : 'bg-gray-100 text-gray-500'
        }`}>
          <ChevronDown size={20} />
        </div>
      </button>

      <div
        className={`transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-5 md:px-6 pb-5 md:pb-6">
          <p className="text-gray-600 leading-relaxed text-[15px]">
            {faq.answer}
          </p>
        </div>
      </div>
    </div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section-padding bg-white-50 border-t border-white-100">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Content */}
          <div className="sticky top-24">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-6">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm font-medium uppercase tracking-widest text-primary">FAQ</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-[42px] font-medium text-black leading-tight mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Find answers to common questions about our driving services and enrollment process. We're here to help you get started.
            </p>

            {/* Decorative image */}
            <div className="hidden lg:block rounded-2xl overflow-hidden shadow-card border-2 border-gray-100">
              <img
                src={tipsBannerImg}
                alt="FAQ illustration"
                className="w-full h-64 object-cover"
              />
            </div>
          </div>

          {/* Right Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                faq={faq}
                index={index}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
