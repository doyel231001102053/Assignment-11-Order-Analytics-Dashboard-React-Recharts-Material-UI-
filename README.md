# Order Analytics Dashboard

React + Recharts + Material UI dashboard for an order management system.

## Run
```bash
npm install
npm run dev
```
Open the URL shown in the terminal (usually http://localhost:5173).

## Features
- Widgets: Revenue, Sales, Orders, Customers (with % change vs previous period), Recent Orders table
- Line chart: Revenue / Sales trend (toggle Both / Revenue / Sales, auto daily/weekly/monthly buckets)
- Pie chart: Order status (click a slice or legend item to filter)
- Colored status indicators: Completed, Processing, Pending, Cancelled
- Filters: Date range (presets + custom), Category, Status, Reset
- Extras: Light/Dark mode, Export filtered orders to CSV, responsive layout

## Structure
```
src/
  App.jsx                 state + layout
  theme.js                MUI theme (light/dark)
  data/orders.js          seeded mock orders
  utils/analytics.js      filtering, KPIs, trend + CSV helpers
  components/             KpiCard, Filters, TrendChart, StatusPie, RecentOrders, StatusChip
```
Revenue and Sales exclude cancelled orders. Replace `data/orders.js` with an API call to use real data.
