import React from 'react';
import { Link } from 'react-router-dom';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  href = '#', 
  icon,
  className = '',
  onClick,
  ...props 
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-bold rounded-xl transition duration-300 ease-in-out gap-2';
  
  const variants = {
    primary: 'bg-primary text-[#2D2D2E] hover:bg-primary-light shadow-yellow hover:shadow-yellow-lg hover:-translate-y-0.5',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white',
    'outline-white': 'border-2 border-white text-white hover:bg-white hover:text-white',
    white: 'bg-white text-black hover:bg-gray-50 shadow-card hover:shadow-card-hover',
    dark: 'bg-dark text-white hover:bg-dark-light',
    ghost: 'text-primary hover:bg-primary-50',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href && !onClick) {
    const isInternal = href.startsWith('/');
    if (isInternal) {
      return (
        <Link to={href} className={classes} {...props}>
          {children}
          {icon && <span className="ml-1">{icon}</span>}
        </Link>
      );
    }
    return (
      <a href={href} className={classes} {...props}>
        {children}
        {icon && <span className="ml-1">{icon}</span>}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={classes} {...props}>
      {children}
      {icon && <span className="ml-1">{icon}</span>}
    </button>
  );
};

export default Button;
