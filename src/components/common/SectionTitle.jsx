import React from 'react';

const SectionTitle = ({ 
  eyebrow, 
  title, 
  subtitle, 
  center = true, 
  light = false,
  className = '' 
}) => {
  return (
    <div className={`max-w-3xl ${center ? 'mx-auto text-center' : ''} mb-12 md:mb-16 ${className}`}>
      {eyebrow && (
        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 ${light ? 'bg-white/10 text-white backdrop-blur-sm' : 'bg-primary/10 text-primary'}`}>
          <span className={`w-2 h-2 rounded-full ${light ? 'bg-white animate-pulse' : 'bg-primary animate-pulse'}`} />
          <span className="text-sm font-medium uppercase tracking-widest">
            {eyebrow}
          </span>
        </div>
      )}
      {title && (
        <h2 className={`text-3xl md:text-4xl lg:text-[42px] font-medium leading-tight mb-5 ${light ? 'text-white' : 'text-black'}`}>
          {title}
        </h2>
      )}
      {subtitle && (
        <p className={`text-lg leading-relaxed ${light ? 'text-gray-300' : 'text-gray-600'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
