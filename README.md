# Personal Finance Dashboard

A clean, modern, and interactive frontend application for tracking user financial activity. Designed with simplicity and responsiveness in mind.

## Overview
This application provides users with an intuitive UI to manage and visualize their income and expenses. It features a complete implementation of mock data manipulation natively in the browser without any backend required, relying on `localStorage` for data persistence.

## Features & Implementation
- **Dashboard Overview**: Summary statistics (Total Balance, Total Income, Total Expense) and dynamic visualizations using `recharts` for timeline trends (AreaChart) and categorical distributions (PieChart).
- **Transactions Manager**: Sort, search (by description/category), and filter (income vs expense) transactions instantly.
- **Insights & Intelligence**: Calculates the net savings rate, highest expenditure category, and basic contextual observations to improve financial awareness.
- **Role-Based Interaction Simulation**: Toggle between *Viewer* (read-only) and *Admin* (full CRUD ability to add and delete transactions) directly from the persistent sidebar/nav menu.
- **Responsive Layout**: Designed mobile-first utilizing a bottom sticky app-nav on small screens, and a robust side-navigation drawer on desktop environments.
- **Persistent Local State**: State seamlessly synchronizes with browser `localStorage`, persisting user settings like current role, dark/light theme setting, and mutated transactions.
- **Tailwind v4 Theme Switcher**: Uses native class-based dark mode compatible with modern `@custom-variant` configurations.

## Tech Stack
- **React 19** - Component-based interactive UI.
- **Vite** - High-performance local development and build tooling.
- **Tailwind CSS v4** - Fast and powerful utility-first CSS framework.
- **Recharts** - Declarative, responsive React charting library.
- **Lucide React** - High-quality vector icons.

## Setup Instructions
To run this project locally, ensure you have Node.js installed. Then, follow these steps:

1. **Navigate to the directory**:
   ```bash
   cd financialDashboard
   ```

2. **Install all dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```

The application will be accessible at standard Vite port (e.g. `http://localhost:5173`).

## Project Structure
- `/src/components` - Shared UI elements (Cards, Badges, Buttons, Inputs) and robust Layout navigation logic.
- `/src/pages` - Principle interactive views (Dashboard, Transactions, Insights).
- `/src/context` - Core state store (`AppContext.jsx`) handling transaction data, roles, themes, and persistence logic.
- `/src/data` - Pre-populated `mockData.js` object.
