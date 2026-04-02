import React from 'react';

export const Input = ({ className = '', ...props }) => {
  return (
    <input 
      className={`flex h-10 w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent dark:border-slate-600 dark:text-slate-100 dark:focus:ring-brand-400 ${className}`.trim()}
      {...props}
    />
  );
};
