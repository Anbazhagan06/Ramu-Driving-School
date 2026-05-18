import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const FeatureItem = ({ text, className = "" }) => {
  return (
    <div className={`flex items-start gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-gray-200 transition-all duration-300 ${className}`}>
      <CheckCircle2 size={24} className="text-primary flex-shrink-0" />
      <span className="text-gray-700 font-medium leading-snug">{text}</span>
    </div>
  );
};

export default FeatureItem;
