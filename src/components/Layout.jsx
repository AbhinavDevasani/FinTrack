import React from 'react';
import { LayoutDashboard, ReceiptText, Lightbulb, Moon, Sun, UserCircle } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ReceiptText },
  { id: 'insights', label: 'Insights', icon: Lightbulb },
];

export const Layout = ({ children }) => {
  const { theme, toggleTheme, role, toggleRole } = useAppContext();
  const location = useLocation();

  const getIsActive = (id) => location.pathname.includes(id);

  // Desktop Sidebar
  const Sidebar = () => (
    <aside className="hidden md:flex flex-col w-64 border-r border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 h-screen fixed top-0 left-0">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-brand-600 dark:text-brand-400">FinTrack</h1>
      </div>
      
      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = getIsActive(item.id);
          return (
            <Link
              key={item.id}
              to={`/${item.id}`}
              className={`flex items-center w-full gap-3 px-3 py-2.5 rounded-lg transition-colors font-medium text-sm ${isActive ? "bg-brand-50 text-brand-700 dark:bg-brand-900/50 dark:text-brand-300" : "text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-700/50"}`.trim()}
            >
              <Icon size={20} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-200 dark:border-slate-700 space-y-4">
        <div className="flex items-center justify-between px-2">
          <span className="text-sm font-medium text-slate-600 dark:text-slate-400 flex items-center gap-2">
            <UserCircle size={18} />
            {role}
          </span>
          <button 
            onClick={toggleRole}
            className="text-xs bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition"
          >
            Switch
          </button>
        </div>
        
        <button 
          onClick={toggleTheme}
          className="flex items-center gap-3 w-full px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-700/50 rounded-lg transition-colors"
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        </button>
      </div>
    </aside>
  );

  // Mobile Top Header & Bottom Nav
  const MobileLayout = () => (
    <div className="md:hidden">
      {/* Top Header */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-4 z-50">
        <h1 className="text-xl font-bold text-brand-600 dark:text-brand-400">FinTrack</h1>
        <div className="flex items-center gap-3">
          <button 
            onClick={toggleRole}
            className="text-xs bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded font-semibold text-slate-700 dark:text-slate-300"
          >
            {role} role
          </button>
          <button onClick={toggleTheme} className="text-slate-600 dark:text-slate-300">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>
      </header>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex justify-around items-center z-50 pb-safe">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = getIsActive(item.id);
          return (
            <Link
              key={item.id}
              to={`/${item.id}`}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${isActive ? "text-brand-600 dark:text-brand-400" : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"}`.trim()}
            >
              <Icon size={20} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Sidebar />
      <MobileLayout />
      
      {/* Main Content Area */}
      <main className="md:ml-64 pt-16 md:pt-0 pb-16 md:pb-0 min-h-screen">
        <div className="max-w-7xl mx-auto p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};
