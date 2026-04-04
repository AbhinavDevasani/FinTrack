import React, { useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Lightbulb, Target, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { StaggerDiv, StaggerItem } from '../utils/animations';

const MotionCard = motion(Card);

export const Insights = () => {
  const { transactions } = useAppContext();

  const insightsData = useMemo(() => {
    if (!transactions.length){
       return null
    };

    let totalIncome = 0;
    let totalExpense = 0;
    const categoryTotals = {};

    transactions.forEach(trans => {
      if (trans.type === 'income') {
        totalIncome += trans.amount;
      } else {
        totalExpense += trans.amount;
        categoryTotals[trans.category] = (categoryTotals[trans.category] || 0) + trans.amount;
      }
    });

    const netSavings = totalIncome - totalExpense;
    const savingsRate = totalIncome > 0 ? ((netSavings / totalIncome) * 100).toFixed(1) : 0;

    let highestCategory = '';
    let highestAmount = 0;
    Object.entries(categoryTotals).forEach(([cat, amt]) => {
      if (amt > highestAmount) {
        highestAmount = amt;
        highestCategory = cat;
      }
    });

    const observations = [];
    if (netSavings > 0) {
      observations.push({ type: 'positive', text: `Great job! You saved ₹${netSavings} recently.` });
      if (savingsRate > 20) {
        observations.push({ type: 'positive', text: `Your savings rate is ${savingsRate}%, which is excellent.` });
      }
    } else {
      observations.push({ type: 'warning', text: `You are spending more than you earn! Deficit of ₹${Math.abs(netSavings)}.` });
    }

    if (highestCategory) {
      observations.push({ type: 'neutral', text: `Your highest expense category is ${highestCategory} at ₹${highestAmount}. Consider reviewing this.` });
    }

    return { totalIncome, totalExpense, netSavings, savingsRate, highestCategory, highestAmount, observations };
  }, [transactions]);

  if (!insightsData) {
    return (
      <div className="text-center py-20 text-slate-500">
        Add some transactions to generate insights!
      </div>
    );
  }

  return (
    <motion.div className="space-y-6" variants={StaggerDiv} initial="hidden" animate="visible">
      <motion.div variants={StaggerItem}>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">AI-powered Insights</h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Actionable intelligence based on your financial habits.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MotionCard className="p-5 border-l-4 border-l-brand-500 dark:border-l-brand-600" variants={StaggerItem}>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Savings Rate</p>
          <div className="flex items-end gap-2">
            <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{insightsData.savingsRate}%</h3>
            <span className="text-xs text-slate-400 mb-1">of income</span>
          </div>
        </MotionCard>
        
        <MotionCard className="p-5 border-l-4 border-l-red-500 dark:border-l-red-800" variants={StaggerItem}>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Highest Expense</p>
          <div className="flex flex-col">
            <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">₹{insightsData.highestAmount}</h3>
            <span className="text-xs text-slate-400 font-medium">{insightsData.highestCategory}</span>
          </div>
        </MotionCard>
      </div>

      <MotionCard className="p-6" variants={StaggerItem}>
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
          <Lightbulb className="text-brand-500" size={20} />
          Key Observations
        </h3>
        
        <div className="space-y-4">
          {insightsData.observations.map((obs, idx) => (
            <motion.div variants={StaggerItem} key={idx} className={`p-4 rounded-lg flex items-start gap-3 border ${
              obs.type === 'positive' ? 'bg-green-50 border-green-100 dark:bg-green-900/20 dark:border-green-800' :
              obs.type === 'warning' ? 'bg-red-50 border-red-100 dark:bg-red-900/20 dark:border-red-800' :
              'bg-blue-50 border-blue-100 dark:bg-blue-900/20 dark:border-blue-800'
            }`}>
              <div className="mt-0.5 shrink-0">
                {obs.type === 'positive' && <CheckCircle2 className="text-green-500" size={18} />}
                {obs.type === 'warning' && <AlertTriangle className="text-red-500" size={18} />}
                {obs.type === 'neutral' && <Target className="text-blue-500" size={18} />}
              </div>
              <p className={`text-sm font-medium ${
                obs.type === 'positive' ? 'text-green-800 dark:text-green-300' :
                obs.type === 'warning' ? 'text-red-800 dark:text-red-300' :
                'text-blue-800 dark:text-blue-300'
              }`}>
                {obs.text}
              </p>
            </motion.div>
          ))}
        </div>
      </MotionCard>
    </motion.div>
  );
};
