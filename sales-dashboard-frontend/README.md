A modern Admin Dashboard UI for managing and visualizing sales data.
Built with React (Vite), Redux Toolkit, RTK Query, and ECharts.

This frontend consumes a REST API backend and provides authentication, analytics, charts, and a clean professional UI.

✨ Features
🔐 Authentication

JWT-based login

Protected routes using React Router

Token stored securely in Redux + localStorage

📈 Dashboard

KPI cards (Total Sales, Orders, Pending Payments)

Monthly sales line chart

Category-wise sales pie chart

💰 Sales

Sales list view

Paid / Pending status indicators

Ready for add/edit sales integration

📊 Analytics

Monthly sales trends

Category split visualization

Real-time data from backend APIs

🎨 UI / UX

Professional admin layout

Sidebar + Topbar navigation

Lucide icons

Smooth animations & hover effects

Responsive design

Custom CSS (no UI libraries)

🛠 Tech Stack

React (Vite)

Redux Toolkit

RTK Query

React Router

ECharts

Lucide React

CSS (custom styling)

📂 Project Structure
src/
├── app/              # Redux store setup
├── components/       # Reusable UI components
├── features/         # RTK Query & slices
├── pages/            # Route-level pages
├── styles/           # Global & page styles
├── App.jsx
└── main.jsx
