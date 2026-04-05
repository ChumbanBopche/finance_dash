import React, { useState } from 'react';
import { Search as SearchIcon, Trash2, ArrowUpRight, ArrowDownLeft, Download } from 'lucide-react';
import { 
  InputAdornment, Tooltip, IconButton, TextField, MenuItem, 
  Select, FormControl, InputLabel, Button 
} from '@mui/material';
import { useApp } from '../context/AppContext';

const TransactionTable = () => {
  const { transactions, role, deleteTransaction } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [dateRange, setDateRange] = useState('all');

  const filteredData = transactions.filter((t) => {
    const matchesSearch = 
      t.category.toLowerCase().includes(searchTerm.toLowerCase()) || 
      t.desc.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterType === 'all' || t.type === filterType;

    let matchesDate = true;
    if (dateRange !== 'all') {
      const transactionDate = new Date(t.date);
      const today = new Date();
      const diffInDays = (today - transactionDate) / (1000 * 60 * 60 * 24);
      matchesDate = diffInDays >= 0 && diffInDays <= parseInt(dateRange);
    }

    return matchesSearch && matchesFilter && matchesDate;
  });

  // Helper for Indian Currency
  const formatRupee = (amount) => 
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

  // RESTORED: Download CSV Logic
  const downloadCSV = () => {
    const headers = "Date,Category,Description,Amount,Type\n";
    const rows = filteredData.map(t => {
      const formattedDate = new Date(t.date).toLocaleDateString('en-IN');
      // We remove commas from description to prevent CSV breaking
      const cleanDesc = t.desc.replace(/,/g, ''); 
      return `${formattedDate},${t.category},${cleanDesc},${t.amount},${t.type}`;
    }).join("\n");
    
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `FinanceDash_Export_${new Date().toLocaleDateString('en-IN')}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden transition-colors">
      <div className="p-6 border-b border-gray-50 dark:border-slate-700 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <h3 className="text-lg font-bold text-gray-800 dark:text-white">Recent Transactions</h3>
        
        <div className="flex flex-col md:flex-row items-center gap-3">
          {/* Search */}
          <TextField
            size="small"
            placeholder="Search..."
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: <InputAdornment position="start"><SearchIcon size={18} className="text-gray-400" /></InputAdornment>,
            }}
            sx={{ width: { xs: '100%', md: 180 }, '& .MuiOutlinedInput-root': { borderRadius: '10px' } }}
          />

          {/* Type Filter */}
          <FormControl size="small" sx={{ minWidth: 120, width: { xs: '100%', md: 'auto' } }}>
            <InputLabel>Type</InputLabel>
            <Select value={filterType} label="Type" onChange={(e) => setFilterType(e.target.value)} sx={{ borderRadius: '10px' }}>
              <MenuItem value="all">All Types</MenuItem>
              <MenuItem value="income">Income</MenuItem>
              <MenuItem value="expense">Expense</MenuItem>
            </Select>
          </FormControl>

          {/* Date Filter */}
          <FormControl size="small" sx={{ minWidth: 140, width: { xs: '100%', md: 'auto' } }}>
            <InputLabel>Time Period</InputLabel>
            <Select value={dateRange} label="Time Period" onChange={(e) => setDateRange(e.target.value)} sx={{ borderRadius: '10px' }}>
              <MenuItem value="all">All Time</MenuItem>
              <MenuItem value="7">Past 7 Days</MenuItem>
              <MenuItem value="15">Past 15 Days</MenuItem>
              <MenuItem value="30">Past 30 Days</MenuItem>
            </Select>
          </FormControl>

          {/* Export Button */}
          <Button 
            variant="contained" 
            disableElevation
            startIcon={<Download size={18} />} 
            onClick={downloadCSV}
            sx={{ 
              borderRadius: '10px', 
              height: '40px',
              textTransform: 'none',
              fontWeight: 600,
              backgroundColor: '#3b82f6',
              '&:hover': { backgroundColor: '#2563eb' },
              width: { xs: '100%', md: 'auto' }
            }}
          >
            Export CSV
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-slate-900/50 text-gray-500 dark:text-slate-400 text-xs uppercase tracking-wider">
              <th className="px-6 py-4 font-semibold">Date</th>
              <th className="px-6 py-4 font-semibold">Category</th>
              <th className="px-6 py-4 font-semibold">Description</th>
              <th className="px-6 py-4 font-semibold">Amount</th>
              {role === 'admin' && <th className="px-6 py-4 font-semibold text-center">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 dark:divide-slate-700">
            {filteredData.length > 0 ? (
              filteredData.map((t) => (
                <tr key={t.id} className="hover:bg-gray-50/50 dark:hover:bg-slate-700/30 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-600 dark:text-slate-400">
                    {new Date(t.date).toLocaleDateString('en-IN')}
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-gray-900 dark:text-slate-200">{t.category}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 dark:text-slate-400">{t.desc}</td>
                  <td className="px-6 py-4 font-bold text-sm">
                    <div className={t.type === 'income' ? 'text-emerald-600' : 'text-rose-600'}>
                      {formatRupee(t.amount)}
                    </div>
                  </td>
                  {role === 'admin' && (
                    <td className="px-6 py-4 text-center">
                      <IconButton onClick={() => deleteTransaction(t.id)} color="error" size="small">
                        <Trash2 size={18} />
                      </IconButton>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-gray-400 italic">No data found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionTable;