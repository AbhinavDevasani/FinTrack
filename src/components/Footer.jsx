import React from 'react'

function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 mt-10">
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div className="text-center md:text-left">
          <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
            FinTrack
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Track your finances smarter
          </p>
        </div>

        <div className="flex gap-4 text-sm text-slate-500 dark:text-slate-400">
          <a href="#" className="hover:text-blue-500 transition">GitHub</a>
          <a href="#" className="hover:text-blue-500 transition">LinkedIn</a>
          <a href="#" className="hover:text-blue-500 transition">Contact</a>
        </div>

        <div className="text-xs text-slate-400">
          © {new Date().getFullYear()} FinTrack. All rights reserved.
        </div>

      </div>
    </footer>
  )
}

export default Footer