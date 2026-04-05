export const MOCK_TRANSACTIONS = [
  // --- INCOME (Salaries & Side Hustles) ---
  { id: 1, date: '2026-03-01', category: 'Salary', desc: 'Monthly Credits - Tech Corp', amount: 85000, type: 'income' },
  { id: 2, date: '2026-03-10', category: 'Freelance', desc: 'Web Design Project', amount: 15000, type: 'income' },
  { id: 3, date: '2026-03-15', category: 'Bonus', desc: 'Performance Incentive', amount: 25000, type: 'income' },
  { id: 4, date: '2026-04-01', category: 'Salary', desc: 'Monthly Credits - Tech Corp', amount: 85000, type: 'income' },

  // --- FIXED EXPENSES (EMI & Bills) ---
  { id: 5, date: '2026-03-03', category: 'Rent', desc: '2BHK Apartment Rent', amount: 22000, type: 'expense' },
  { id: 6, date: '2026-03-05', category: 'Investment', desc: 'Nifty 50 Index SIP', amount: 10000, type: 'expense' },
  { id: 7, date: '2026-03-07', category: 'Utilities', desc: 'Electricity Bill (Adani/Tata)', amount: 2450, type: 'expense' },
  { id: 8, date: '2026-03-08', category: 'Internet', desc: 'JioFiber Monthly Plan', amount: 999, type: 'expense' },

  // --- LIFESTYLE & FOOD (The UPI "Small" Spends) ---
  { id: 9, date: '2026-03-12', category: 'Dining', desc: 'Zomato Order - Dinner', amount: 850, type: 'expense' },
  { id: 10, date: '2026-03-14', category: 'Groceries', desc: 'Blinkit / Zepto Delivery', amount: 1200, type: 'expense' },
  { id: 11, date: '2026-03-16', category: 'Dining', desc: 'Weekend Brunch with Family', amount: 3200, type: 'expense' },
  { id: 12, date: '2026-03-18', category: 'Groceries', desc: 'Reliance Smart Bazaar', amount: 4500, type: 'expense' },

  // --- TRANSPORT & TECH ---
  { id: 13, date: '2026-03-20', category: 'Transport', desc: 'Ola/Uber Work Commute', amount: 450, type: 'expense' },
  { id: 14, date: '2026-03-22', category: 'Transport', desc: 'Petrol Refill', amount: 2000, type: 'expense' },
  { id: 15, date: '2026-03-25', category: 'Tech', desc: 'Amazon Prime Yearly', amount: 1499, type: 'expense' },
  { id: 16, date: '2026-03-28', category: 'Shopping', desc: 'Myntra Fashion Sale', amount: 5600, type: 'expense' },

  // --- HEALTH & MISC ---
  { id: 17, date: '2026-03-29', category: 'Health', desc: 'Apollo Pharmacy Meds', amount: 1250, type: 'expense' },
  { id: 18, date: '2026-03-30', category: 'Entertainment', desc: 'PVR Movie Tickets', amount: 1800, type: 'expense' },
  { id: 19, date: '2026-04-02', category: 'Groceries', desc: 'Milk & Bread Daily', amount: 150, type: 'expense' },
];

export const CATEGORY_COLORS = {
  // --- INCOMES (Green/Teal tones) ---
  'Investment': '#6366f1', // Indigo 500
  'Salary': '#10b981',    // Emerald 500
  'Bonus': '#059669',     // Emerald 600
  'Freelance': '#14b8a6', // Teal 500

  // --- FIXED EXPENSES (Blue/Slate tones) ---
  'Rent': '#3b82f6',      // Blue 500
  'Utilities': '#6366f1', // Indigo 500
  'Internet': '#8b5cf6',  // Violet 500

  // --- VARIABLE EXPENSES (Warm tones) ---
  'Groceries': '#f59e0b', // Amber 500
  'Dining': '#f97316',    // Orange 500
  'Transport': '#0ea5e9', // Sky 500
  'Shopping': '#ec4899',  // Pink 500
  'Health': '#ef4444',    // Red 500
  'Entertainment': '#84cc16', // Lime 500
  'Tech': '#a855f7',      // Purple 500
  
  // Fallback for anything else
  'Other': '#94a3b8'      // Slate 400
};