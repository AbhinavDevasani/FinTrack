import React from 'react';
import { TrendingUp } from 'lucide-react';

function Footer() {
  return (
   <footer className="md:pb-0 pb-20 md:pl-64 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700">
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">

        <div>
          <h2 className="flex items-center gap-2 text-lg font-semibold md:justify-start justify-center">
            <TrendingUp className="bg-orange-600 dark:bg-violet-600 text-white p-1 rounded-full" />
            FinTrack
          </h2>
          <p className="text-sm text-slate-500">Track your finances smarter</p>
        </div>

        <div className="flex gap-4 text-sm text-slate-500">
          <a href="https://github.com/AbhinavDevasani/FinTrack">GitHub</a>
          <a href="#">LinkedIn</a>
          <a href="#">Contact</a>
        </div>

        <div className="text-xs text-slate-400">
          © {new Date().getFullYear()} FinTrack
        </div>

      </div>
    </footer>
  );
}

export default Footer;