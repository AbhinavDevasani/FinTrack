import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialTransactions } from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Load from local storage or use defaults
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('finance_transactions');
    if (saved) return JSON.parse(saved);
    return initialTransactions;
  });

  const [role, setRole] = useState(() => {
    return localStorage.getItem('finance_role') || 'Admin';
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('finance_theme') || 'light';
  });

  // Save to local storage when state changes
  useEffect(() => {
    localStorage.setItem('finance_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('finance_role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('finance_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  const toggleRole = () => setRole((prev) => (prev === 'Admin' ? 'Viewer' : 'Admin'));

  const addTransaction = (newTrans) => {
    setTransactions((prev) => [{ ...newTrans, id: `trans-${Date.now()}` }, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter(trans => trans.id !== id));
  };

  return (
    <AppContext.Provider value={{
      transactions,
      role,
      theme,
      toggleTheme,
      toggleRole,
      addTransaction,
      deleteTransaction
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
