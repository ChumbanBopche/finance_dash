import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const SummaryCard = ({ title, amount, icon: Icon, colorClass }) => {
  const formatRupee = (val) => 
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 flex items-center gap-4 transition-all hover:scale-[1.02]">
      <div className={cn("p-3 rounded-lg bg-opacity-10 dark:bg-opacity-20", colorClass.replace('text-', 'bg-'), colorClass)}>
        <Icon size={24} />
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider">{title}</p>
        <p className="text-2xl font-bold mt-1 dark:text-white">
          {formatRupee(amount)}
        </p>
      </div>
    </div>
  );
};

export default SummaryCard;