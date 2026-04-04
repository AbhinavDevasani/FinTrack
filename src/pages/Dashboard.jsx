import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { Wallet, TrendingUp, TrendingDown, Download } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Card } from '../components/Card';
import { motion } from 'framer-motion';
import { StaggerDiv, StaggerItem } from '../utils/animations';
import { exportJSON, exportCSV } from '../utils/export';
const MotionCard = motion(Card);

export const Dashboard = () => {
  const { transactions } = useAppContext();

  const { totalIncome, totalExpense } = useMemo(() => {
    return transactions.reduce(
      (acc, curr) => {
        if (curr.type === 'income') acc.totalIncome += curr.amount;
        else acc.totalExpense += curr.amount;
        return acc;
      },
      { totalIncome: 0, totalExpense: 0 }
    );
  }, [transactions]);

  const balance = totalIncome - totalExpense;

  const formatCurrency = (amt) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amt);
  //chart logic
  const chartData = useMemo(() => {
    const grouped = {};
    [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date)).forEach(trans => {
      if (!grouped[trans.date]) grouped[trans.date] = { date: trans.date, income: 0, expense: 0 };
      grouped[trans.date][trans.type] += trans.amount;
    });
    return Object.values(grouped);
  }, [transactions]);
  //pie chart logic
  const pieData = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const grouped = {};
    expenses.forEach(t => {
      grouped[t.category] = (grouped[t.category] || 0) + t.amount;
    });
    return Object.entries(grouped).map(([name, value]) => ({ name, value }));
  }, [transactions]);

  const COLORS = ['#ef4444', '#f97316', '#f59e0b', '#84cc16', '#14b8a6', '#6366f1', '#a855f7', '#ec4899'];
  return (
    <motion.div className="space-y-6" variants={StaggerDiv} initial="hidden" animate="visible">
       <motion.div
        variants={StaggerItem}
        className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4"
      >
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
            Overview
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            Your financial summary at a glance.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <button
            onClick={() => exportJSON(transactions)}
            className="w-full sm:w-auto px-3 py-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition flex gap-2 items-center justify-center dark:bg-violet-600 dark:hover:bg-violet-500 text-sm"
          >
            <Download size={16} />
            Export JSON
          </button>

          <button
            onClick={() => exportCSV(transactions)}
            className="w-full sm:w-auto px-3 py-2 bg-green-500 text-white rounded-full hover:bg-green-600 transition flex gap-2 items-center justify-center dark:bg-violet-600 dark:hover:bg-violet-500 text-sm"
          >
            <Download size={16} />
            Export CSV
          </button>
        </div>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MotionCard className="p-6" variants={StaggerItem}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Balance</p>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-1">{formatCurrency(balance)}</h3>
            </div>
            <div className="p-3 bg-brand-100 dark:bg-brand-900/30 rounded-full text-brand-600 dark:text-brand-400">
              <Wallet size={24} />
            </div>
          </div>
        </MotionCard>
        <MotionCard className="p-6" variants={StaggerItem}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Income</p>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-1">{formatCurrency(totalIncome)}</h3>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-full text-green-600 dark:text-green-400">
              <TrendingUp size={24} />
            </div>
          </div>
        </MotionCard>
        <MotionCard className="p-6" variants={StaggerItem}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Expenses</p>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mt-1">{formatCurrency(totalExpense)}</h3>
            </div>
            <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-full text-red-600 dark:text-red-400">
              <TrendingDown size={24} />
            </div>
          </div>
        </MotionCard>
      </div>
      {/* This is for the charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <MotionCard className="p-6 lg:col-span-2" variants={StaggerItem}>
          <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-6">Income vs Expenses over Time</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `₹${val}`} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc' }}
                  itemStyle={{ color: '#e2e8f0' }}
                />
                <Legend verticalAlign="top" height={36} iconType="square" />
                <Area type="monotone" dataKey="income" stroke="#22c55e" fillOpacity={1} fill="url(#colorIncome)" />
                <Area type="monotone" dataKey="expense" stroke="#ef4444" fillOpacity={1} fill="url(#colorExpense)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </MotionCard>

        <MotionCard className="p-6" variants={StaggerItem}>
          <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-6">Expenses by Category</h3>
          <div className="h-72 w-full">
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={110}
                    dataKey="value"
                    paddingAngle={0}
                    stroke="none"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc' }}
                    itemStyle={{ color: '#e2e8f0' }}
                    formatter={(val) => `₹${val}`}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400">
                No expense data available.
              </div>
            )}
          </div>
        </MotionCard>
      </div>
    </motion.div>
  );
};
