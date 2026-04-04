import React, { useState, useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { Search, Plus, Trash2, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { StaggerDiv, StaggerItem } from '../utils/animations';

const MotionCard = motion(Card);

export const Transactions = () => {
  const { transactions, role, addTransaction, deleteTransaction } = useAppContext();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);

  const [newTrans, setNewTrans] = useState({ date: '', amount: '', category: '', description: '', type: 'expense' });

  const filteredTransactions = useMemo(() => {
    return transactions.filter((trans) => {
      const matchSearch = trans.description.toLowerCase().includes(searchTerm.toLowerCase()) || trans.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchType = filterType === 'all' || trans.type === filterType;
      return matchSearch && matchType;
    });
  }, [transactions, searchTerm, filterType]);

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!newTrans.date || !newTrans.amount || !newTrans.category) return;
    addTransaction({
      ...newTrans,
      amount: parseFloat(newTrans.amount)
    });
    setShowAddForm(false);
    setNewTrans({ date: '', amount: '', category: '', description: '', type: 'expense' });
  };

  const formatCurrency = (amt) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amt);

  return (
    <motion.div className="space-y-6" variants={StaggerDiv} initial="hidden" animate="visible">
      <motion.div variants={StaggerItem} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Transactions</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Manage and view your transaction history.</p>
        </div>
        {role === 'Admin' && (
          <Button onClick={() => setShowAddForm(!showAddForm)} className="gap-2 shrink-0">
            <Plus size={18} />
            Add Transaction
          </Button>
        )}
      </motion.div>

      {showAddForm && role === 'Admin' && (
        <div className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4 min-h-screen">
          <MotionCard className="w-full max-w-2xl p-6 relative shadow-2xl" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
            <button 
              onClick={() => setShowAddForm(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X size={20} className='cursor-pointer' />
            </button>
            <h3 className="font-bold text-xl mb-6 text-slate-800 dark:text-slate-100">Add New Transaction</h3>
            <form onSubmit={handleAddSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
              <div className="lg:col-span-2 md:col-span-1">
                <label className="text-xs font-medium text-slate-500 mb-1 block">Date</label>
                <Input type="date" value={newTrans.date} onChange={e => setNewTrans({...newTrans, date: e.target.value})} required />
              </div>
              <div className="lg:col-span-2 md:col-span-1">
                <label className="text-xs font-medium text-slate-500 mb-1 block">Amount (₹)</label>
                <Input type="number" min="0" step="any" placeholder="0.00" value={newTrans.amount} onChange={e => setNewTrans({...newTrans, amount: e.target.value})} required />
              </div>
              <div className="lg:col-span-2 md:col-span-1">
                <label className="text-xs font-medium text-slate-500 mb-1 block">Category</label>
                <Input type="text" placeholder="e.g. Food" value={newTrans.category} onChange={e => setNewTrans({...newTrans, category: e.target.value})} required />
              </div>
              <div className="lg:col-span-2 md:col-span-1">
                <label className="text-xs font-medium text-slate-500 mb-1 block">Type</label>
                <select 
                  className="flex h-10 w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm focus:ring-2 focus:ring-brand-500 dark:border-slate-600 dark:text-slate-100"
                  value={newTrans.type} 
                  onChange={e => setNewTrans({...newTrans, type: e.target.value})}
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </div>
              <div className="lg:col-span-4 md:col-span-2">
                <label className="text-xs font-medium text-slate-500 mb-1 block">Description</label>
                <div className="flex gap-2">
                  <Input type="text" placeholder="Short description" value={newTrans.description} onChange={e => setNewTrans({...newTrans, description: e.target.value})} required className="flex-1" />
                  <Button type="submit">Save</Button>
                </div>
              </div>
            </form>
          </MotionCard>
        </div>
      )}

      <MotionCard className="p-4 flex flex-col sm:flex-row gap-4" variants={StaggerItem}>
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <Input 
            type="text" 
            placeholder="Search transactions..." 
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select 
          className="flex h-10 w-full sm:w-48 rounded-lg border border-slate-300 bg-transparent px-3 py-2 text-sm focus:ring-2 focus:ring-brand-500 dark:border-slate-600 dark:text-slate-100 dark:bg-slate-800"
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </MotionCard>

      <MotionCard className="overflow-hidden" variants={StaggerItem}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 bg-slate-50 dark:bg-slate-800/50 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700 uppercase font-semibold">
              <tr>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Description</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Type</th>
                {role === 'Admin' && <th className="px-6 py-4 text-right">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={role === 'Admin' ? 6 : 5} className="px-6 py-8 text-center text-slate-500">
                    No transactions found.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((trans) => (
                  <motion.tr variants={StaggerItem} key={trans.id} className="border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-slate-900 dark:text-slate-200">{trans.date}</td>
                    <td className="px-6 py-4 text-slate-700 dark:text-slate-300">{trans.description}</td>
                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{trans.category}</td>
                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-100">{formatCurrency(trans.amount)}</td>
                    <td className="px-6 py-4">
                      <Badge variant={trans.type}>{trans.type}</Badge>
                    </td>
                    {role === 'Admin' && (
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => deleteTransaction(trans.id)}
                          className="text-slate-400 hover:text-red-500 transition-colors p-1"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    )}
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </MotionCard>
    </motion.div>
  );
};
