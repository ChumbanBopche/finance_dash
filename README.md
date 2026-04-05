# FinanceDash

A high-performance, localized Personal Finance Dashboard built with **React**, **Vite**, and **Tailwind CSS**. Designed specifically for the Indian market, featuring Rupee formatting, Indian date standards, and a seamless Dark Mode experience.

---

## 🚀 Quick Start

### Prerequisites
* **Node.js** (v18.0 or higher)
* **npm** (comes with Node.js)

### Installation & Setup
1. **Clone the repository**
   ```bash
   git clone [https://github.com/ChumbanBopche/finance_dash.git](https://github.com/ChumbanBopche/finance_dash.git)
   cd finance_dash
2. **Install dependencies**
   bash
   npm install
3. **Start the development server**
   bash
   npm run dev
Open http://localhost:5173 in your browser to see the app.

🛠️ Technical Overview
The Approach
The core goal of this project was to create a data-driven dashboard that feels "at home" for Indian users. I focused on three main pillars:

State Management: Used React Context API (AppContext.jsx) to handle global transactions and user roles without the overhead of Redux.

Localization: Implemented the Intl.NumberFormat API with the en-IN locale to automatically handle the Indian numbering system (e.g., ₹1,00,000 instead of ₹100,000).

Responsive Visualization: Integrated Recharts to provide real-time updates to line and pie charts as filters are applied.

Tech Stack
Framework: React (Vite)

Styling: Tailwind CSS (Utility-first, Dark Mode ready)

UI Components: Material UI (MUI) for professional form controls

Icons: Lucide React

Charts: Recharts

✨ Key Features
1. **Indian Localization (Standard)**
Currency: All financial figures are rendered in Indian Rupees (₹).

Dates: Transaction dates follow the DD/MM/YYYY format.

Contextual Data: Mock data includes Indian brands like Zomato, JioFiber, Swiggy, and LIC/SIP investments.

2. **Advanced Filtering & Search**
Time-Travel Filters: Sort your data by Past 7, 15, or 30 days to see recent spending trends.

Category Search: Instant search functionality to find specific transactions.

Type Toggle: Quickly switch between Income and Expense views.

3. **Role-Based Access Control (RBAC)**
Admin Mode: Full control to add or delete transactions.

Viewer Mode: Read-only access to charts and tables (perfect for shared family tracking).

4. **Smart Insights & Dark Mode**
Dynamic Insights: A "Smart Spending" banner that identifies your highest spending category automatically.

Theme Toggle: A polished Dark Mode that switches between slate-900 and white backgrounds, saving battery and reducing eye strain.

5. **Data Export**
Generate and download a CSV report of your filtered transactions for use in Excel or Google Sheets.

📁 Project Structure
Plaintext
src/
├── components/       # UI Components (Table, Cards, Charts)
├── context/          # AppContext for global state
├── lib/              # Data constants and helper functions
├── assets/           # Images and icons
└── App.jsx           # Main layout and logic

---

##
📝 License
This project is open-source. Feel free to fork and use it for your own financial tracking!

Developed with ❤️ by Chumban Bopche