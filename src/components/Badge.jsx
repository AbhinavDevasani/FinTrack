import React from 'react';

export const Badge = ({ children, variant, className = '', ...props }) => {
  const variants = {
    income: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
    expense: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
    neutral: "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300",
  };
  
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${variants[variant] || variants.neutral} ${className}`.trim()} {...props}>
      {children}
    </span>
  );
};
