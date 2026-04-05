// src/context/AppContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { MOCK_TRANSACTIONS } from '../lib/data'; // Ensure this points to your new data

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Update this line to use the new mock data
  const [transactions, setTransactions] = useState(MOCK_TRANSACTIONS);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState('admin');

  // Simulated fetch
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Calculate totals dynamically based on the transactions state
  const totals = transactions.reduce((acc, t) => {
    if (t.type === 'income') {
      acc.income += t.amount;
      acc.balance += t.amount;
    } else {
      acc.expense += t.amount;
      acc.balance -= t.amount;
    }
    return acc;
  }, { income: 0, expense: 0, balance: 0 });

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  return (
    <AppContext.Provider value={{ 
      transactions, 
      setTransactions,
      totals, 
      role, 
      setRole,
      loading,
      deleteTransaction 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);