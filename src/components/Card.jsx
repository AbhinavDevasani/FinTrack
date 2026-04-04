import React, { forwardRef } from 'react';

export const Card = forwardRef(({ children, className = '', ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={`bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm ${className} hover:shadow-lg`}
      {...props}
    >
      {children}
    </div>
  );
});


