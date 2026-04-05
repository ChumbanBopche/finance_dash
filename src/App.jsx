import React, { useMemo, useState, useEffect } from 'react';
import { useApp } from './context/AppContext';
import SummaryCard from './components/SummaryCard';
import ChartCard from './components/ChartCard';
import TransactionTable from './components/TransactionTable';
import RoleSwitcher from './components/RoleSwitcher';
import { Wallet, ArrowUpCircle, ArrowDownCircle, Lightbulb, Moon, Sun, Loader2 } from 'lucide-react';
import { CATEGORY_COLORS } from './lib/data';

function App() {
  const { transactions, totals, role, loading } = useApp();
  const [darkMode, setDarkMode] = useState(false);

  // --- DARK MODE LOGIC ---
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // 1. Format Data for Line Chart
  const lineData = useMemo(() => {
    return [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [transactions]);

  // 2. Format Data for Pie Chart
  const pieData = useMemo(() => {
    return Object.values(
      transactions
        .filter(t => t.type === 'expense')
        .reduce((acc, t) => {
          acc[t.category] = acc[t.category] || { name: t.category, value: 0 };
          acc[t.category].value += t.amount;
          return acc;
        }, {})
    );
  }, [transactions]);

  // 3. Calculation for Insights
  const topCategory = useMemo(() => {
    if (pieData.length === 0) return "N/A";
    return pieData.reduce((prev, current) => (prev.value > current.value) ? prev : current).name;
  }, [pieData]);

  if (loading) {
    return (
      <div className="h-screen w-full flex flex-col items-center justify-center gap-4 bg-gray-50 dark:bg-slate-900">
        <Loader2 className="animate-spin text-blue-600" size={48} />
        <p className="text-gray-500 dark:text-slate-400 font-medium animate-pulse">Fetching Financial Data...</p>
      </div>
    );
  }

  return (
    // Applied transition-colors and removed nested min-h-screen for cleaner layout
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 py-10 space-y-8">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-gray-200 dark:border-slate-800 pb-8">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white">
              FinanceDash
            </h1>
            <p className="text-gray-500 dark:text-slate-400 mt-1">
              Viewing as <span className="font-bold text-blue-600 dark:text-blue-400 uppercase">{role}</span>
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <RoleSwitcher />
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-sm hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} className="text-slate-600" />}
            </button>
          </div>
        </header>

        {/* Insights Section */}
        <section className="bg-blue-600 rounded-2xl p-6 text-white shadow-lg shadow-blue-200 dark:shadow-none flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-white/20 p-3 rounded-xl">
              <Lightbulb className="text-white" size={24} />
            </div>
            <div>
              <h4 className="font-bold text-lg text-white">Smart Spending Insight</h4>
              <p className="text-blue-100 text-sm">
                You've spent the most on <span className="font-bold text-white underline">{topCategory}</span>.
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-blue-200 uppercase font-bold tracking-tight text-white/80">Net Savings</p>
            <p className="text-2xl font-black text-white">
              {new Intl.NumberFormat('en-IN', { 
                style: 'currency', 
                currency: 'INR', 
                maximumFractionDigits: 0 
              }).format(totals.income - totals.expense)}
            </p>
          </div>
        </section>

        {/* Summary Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SummaryCard title="Total Balance" amount={totals.balance} icon={Wallet} colorClass="text-blue-600" />
          <SummaryCard title="Total Income" amount={totals.income} icon={ArrowUpCircle} colorClass="text-emerald-600" />
          <SummaryCard title="Total Expenses" amount={totals.expense} icon={ArrowDownCircle} colorClass="text-rose-600" />
        </div>

        {/* Visualizations Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ChartCard title="Balance Trend" type="line" data={lineData} />
          <ChartCard title="Expenses by Category" type="pie" data={pieData} colors={CATEGORY_COLORS} />
        </div>

        {/* Transactions Section */}
        <div className="pt-4">
          <TransactionTable />
        </div>
      </div>
    </div>
  );
}

export default App;