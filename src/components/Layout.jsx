import React from 'react';
import { LayoutDashboard, ReceiptText, Lightbulb, Moon, Sun, UserCircle,TrendingUp } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import Footer from './Footer';
const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ReceiptText },
  { id: 'insights', label: 'Insights', icon: Lightbulb },
];

export const Layout = ({ children }) => {
  const { theme, toggleTheme, role, toggleRole } = useAppContext();
  const location = useLocation();

  const getIsActive = (id) => location.pathname.includes(id);
  //This is for the sidebar
  const Sidebar = () => (
    <aside className="hidden md:flex flex-col w-64 border-r border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 h-screen fixed left-0 top-0">
      <div className="p-6 flex gap-2 items-center">
        <TrendingUp size={28} className=" dark:bg-violet-600 bg-orange-600 rounded-full text-white p-1" />
        <h1 className="text-2xl font-bold text-orange-600 dark:text-violet-600">FinTrack</h1>
        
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
            className="text-xs bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition cursor-pointer"
          >
            Switch
          </button>
        </div>
        
        <button 
          onClick={toggleTheme}
          className="flex items-center gap-3 w-full px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-700/50 rounded-lg transition-colors cursor-pointer"
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        </button>
      </div>
    </aside>
  );
  //This is for the mobile view
  const MobileLayout = () => (
    <div className="md:hidden">
      <header className="fixed top-0 left-0 right-0 h-16 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-4 z-50">
        <div className="flex items-center gap-2">
        <h1 className="text-xl font-bold text-brand-600 dark:text-brand-400">FinTrack</h1>
        
        </div>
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
    <div>
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-900">
      <Sidebar />
      <MobileLayout />

     <div className="md:ml-64 flex flex-col w-full h-screen">
        <main className="flex-1 overflow-y-auto pt-16 md:pt-0 pb-16 md:pb-0">
          <div className="max-w-7xl mx-auto p-4 md:p-8">
            {children}
          </div>
        </main>
        
        
      </div>
      
    </div>
    <Footer />
    </div>
  );
};
