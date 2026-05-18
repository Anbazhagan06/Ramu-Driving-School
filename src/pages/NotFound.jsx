import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <section className="flex items-center justify-center min-h-[70vh] bg-white-50 section-padding">
      <div className="text-center max-w-lg mx-auto">
        <h1 className="text-8xl font-medium text-primary mb-6">404</h1>
        <h2 className="text-3xl font-medium text-black mb-4">Page Not Found</h2>
        <p className="text-gray-500 mb-8">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link 
          to="/" 
          className="inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 ease-in-out px-8 py-3.5 bg-primary text-white hover:bg-primary-dark shadow-yellow hover:shadow-yellow-lg hover:-translate-y-0.5"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
