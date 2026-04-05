# Finance Dashboard UI

A professional, fully-featured financial dashboard built with React, TypeScript, and Tailwind CSS. This application showcases modern frontend development practices with a clean, intuitive interface for tracking and analyzing financial data.

## Features

### Core Features

1. **Dashboard Overview**
   - Summary cards displaying Total Balance, Income, and Expenses
   - 6-month trend visualization with income and expense comparison
   - Spending breakdown pie chart by category
   - Real-time calculations and dynamic updates

2. **Transactions Management**
   - Complete transaction list with detailed information
   - Advanced filtering by type, category, and amount
   - Full-text search functionality
   - Flexible sorting (by date or amount)
   - Role-based transaction operations

3. **Role-Based Access Control**
   - **Viewer Role**: Read-only access to all data
   - **Admin Role**: Add, edit, and delete transactions
   - Easy role switching via header dropdown
   - UI automatically adjusts based on user role

4. **Financial Insights**
   - Automatic insights generation from transaction data
   - Highest spending category identification
   - Monthly comparison analysis
   - Expense ratio calculation
   - Transaction frequency metrics

5. **State Management**
   - Zustand for efficient, lightweight state management
   - Local storage persistence for data retention
   - Proper filter and sort state handling
   - Role preference persistence

## Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS 3
- **State Management**: Zustand
- **Data Visualization**: Recharts
- **Icons**: Lucide React
- **Build Tool**: Create React App

## Getting Started

### Prerequisites
- Node.js 16+ and npm installed

### Installation

1. Navigate to project directory:
   \\\ash
   cd c:\Users\ankit\zorvyn-assignment
   \\\

2. Install dependencies:
   \\\ash
   npm install
   \\\

3. Start development server:
   \\\ash
   npm start
   \\\

4. Open browser and navigate to \http://localhost:3000\

### Building for Production

\\\ash
npm run build
\\\

## ?? Usage Guide

### Switching Roles
- Use the role selector dropdown in the header
- Choose between **Viewer** (read-only) and **Admin** (full access)

### As Viewer
- View all financial data and insights
- Explore transactions with filters
- Analyze spending patterns

### As Admin
- Do everything a Viewer can do
- Add new transactions
- Edit existing transactions
- Delete transactions

### Using Filters
1. Click the "Filters" button in Transactions section
2. Search by description
3. Filter by type (Income/Expense)
4. Filter by category
5. Sort by date or amount

### Dark Mode
- Click the sun/moon icon in header to toggle theme
- Preference is automatically saved

## ?? Features Explained

### Dashboard Overview
- **Summary Cards**: Display key financial metrics
- **6-Month Trend**: Bar chart showing income vs expenses over time
- **Spending Breakdown**: Pie chart categorizing expenses

### Transactions
- Complete list with date, description, category, type, and amount
- Advanced filtering and search capabilities
- Role-based edit/delete actions
- Responsive table design

### Insights
- Automatically generated financial insights
- Summary statistics including transaction count and expense ratio
- Category breakdown analysis

## ?? Design Highlights

- **Clean UI**: Minimalist design focused on data clarity
- **Responsive**: Works perfectly on mobile, tablet, and desktop
- **Dark Mode**: Professional dark theme support
- **Smooth Animations**: Polished interactions and transitions
- **Accessibility**: Proper semantic HTML and labels

## ?? Project Structure

\\\
src/
+-- components/
�   +-- Dashboard/       # Dashboard and charts
�   +-- Transactions/    # Transaction list and form
�   +-- Insights/        # Financial insights
�   +-- Cards/           # Reusable card components
�   +-- Navigation/      # Header component
+-- store/               # Zustand state management
+-- types/               # TypeScript definitions
+-- utils/               # Utilities and mock data
+-- App.tsx              # Main component
+-- index.css            # Tailwind styles
\\\

## ?? Learning Value

This project demonstrates:
- Modern React patterns and hooks
- TypeScript for type safety
- Component composition and reusability
- State management with Zustand
- Responsive design with Tailwind CSS
- Data visualization with Recharts
- Form handling and validation
- Local storage persistence
- Proper error handling

## ?? Notes

- All data is stored in browser's localStorage
- No backend required
- Easy to extend with additional features
- Production-ready code quality

## ?? Support

- Check component code for implementation details
- Review TypeScript types for data structures
- Examine utility functions in \utils/mockData.ts\

---

**Built with ?? by a Professional Frontend Developer**

*Professional � Clean � Intuitive � Responsive*

