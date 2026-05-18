import React, { useState } from 'react';
import { Send, User, Mail, BookOpen, MessageSquare } from 'lucide-react';

const inputBase =
  'w-full bg-white border rounded-2xl px-5 py-4 text-[15px] text-black placeholder-gray-400 outline-none transition-all duration-300 focus:ring-4 focus:ring-primary/5';

const ContactForm = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    // Clear error for the field when typing
    if (errors[e.target.name]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!form.subject.trim()) {
      newErrors.subject = 'Service is required';
    }

    if (!form.message.trim()) {
      newErrors.message = 'Message is required';
    } else {
      const wordCount = form.message.trim().split(/\s+/).filter(word => word.length > 0).length;
      if (wordCount < 10) {
        newErrors.message = 'Message must be at least 10 words long';
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    console.log('Contact form submitted:', form);
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setTimeout(() => setSubmitted(false), 4000);
  };

  const getInputClass = (fieldName) => {
    return `${inputBase} ${errors[fieldName] ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-primary'}`;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start">
      {/* Left: heading + description */}
      <div className="lg:col-span-2">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-6">
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          <span className="text-sm font-medium uppercase tracking-widest text-primary">
            Send Message
          </span>
        </div>
        <h2 className="text-3xl md:text-4xl lg:text-[42px] font-medium text-black leading-tight mb-6">
          Get in <span className="text-primary relative inline-block">Touch
            <svg className="absolute -bottom-1 left-0 w-full h-2" viewBox="0 0 60 10" fill="none" preserveAspectRatio="none"><path d="M2 7C15 2 45 2 58 7" stroke="#FD5F1D" strokeWidth="3" strokeLinecap="round" opacity="0.2" /></svg>
          </span>
        </h2>
        <p className="text-lg text-gray-600 leading-relaxed mb-10 max-w-md">
          Have a question or want to book a lesson? Fill in the form and our team will get back to you within 24 hours.
        </p>

        <div className="space-y-6">
          {[
            { 
              icon: Mail, 
              label: 'Email us anytime', 
              value: 'ramudrivingschool004@gmail.com',
              href: 'mailto:ramudrivingschool004@gmail.com'
            },
            { icon: MessageSquare, label: 'Quick response', value: 'Within 24 hours' },
          ].map(({ icon: Icon, label, value, href }) => (
            <div key={label} className="flex items-center gap-5 p-5 rounded-2xl bg-white border border-white-100 hover:border-gray-200 hover:shadow-card transition-all duration-300">
              <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <Icon size={20} className="text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">{label}</p>
                {href ? (
                  <a href={href} className="text-[15px] font-medium text-black hover:text-primary transition-colors block break-all">
                    {value}
                  </a>
                ) : (
                  <p className="text-[15px] font-medium text-black">{value}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: form */}
      <div className="lg:col-span-3 w-full">
        <div className="bg-white border border-gray-100 rounded-3xl shadow-card p-8 md:p-10">
          {submitted && (
            <div className="mb-8 px-5 py-4 bg-green-50 border border-green-100 rounded-2xl text-green-700 text-[15px] font-medium flex items-center gap-3 animate-float-slow">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Message sent successfully! We'll be in touch soon.
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Row: name + email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <div className="relative group">
                  <User size={18} className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${errors.name ? 'text-red-500' : 'text-gray-400 group-focus-within:text-primary'}`} />
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={form.name}
                    onChange={handleChange}
                    className={`${getInputClass('name')} pl-12`}
                  />
                </div>
                {errors.name && <p className="text-red-500 text-xs mt-2 ml-2">{errors.name}</p>}
              </div>

              <div>
                <div className="relative group">
                  <Mail size={18} className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${errors.email ? 'text-red-500' : 'text-gray-400 group-focus-within:text-primary'}`} />
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={handleChange}
                    className={`${getInputClass('email')} pl-12`}
                  />
                </div>
                {errors.email && <p className="text-red-500 text-xs mt-2 ml-2">{errors.email}</p>}
              </div>
            </div>

            {/* Subject */}
            <div>
              <div className="relative group">
                <BookOpen size={18} className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${errors.subject ? 'text-red-500' : 'text-gray-400 group-focus-within:text-primary'}`} />
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="Service you are interested in"
                  value={form.subject}
                  onChange={handleChange}
                  className={`${getInputClass('subject')} pl-12`}
                />
              </div>
              {errors.subject && <p className="text-red-500 text-xs mt-2 ml-2">{errors.subject}</p>}
            </div>

            {/* Message */}
            <div>
              <div className="relative group">
                <MessageSquare size={18} className={`absolute left-4 top-5 transition-colors ${errors.message ? 'text-red-500' : 'text-gray-400 group-focus-within:text-primary'}`} />
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Write your message here (minimum 10 words)..."
                  value={form.message}
                  onChange={handleChange}
                  className={`${getInputClass('message')} pl-12 resize-none`}
                />
              </div>
              {errors.message && <p className="text-red-500 text-xs mt-2 ml-2">{errors.message}</p>}
            </div>

            {/* Submit */}
            <button
              type="submit"
              id="contact-submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-primary text-black font-medium rounded-2xl px-10 py-4 text-base shadow-yellow hover:bg-primary-light hover:shadow-yellow-lg hover:-translate-y-1 transition-all duration-300 active:scale-95"
            >
              <Send size={18} />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
