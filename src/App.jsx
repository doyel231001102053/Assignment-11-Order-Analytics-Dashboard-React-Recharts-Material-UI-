import { useMemo, useState } from 'react';
import {
  AppBar, Box, Container, CssBaseline, Grid2 as Grid, IconButton, Stack, ThemeProvider, Toolbar, Tooltip, Typography,
} from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import InsightsIcon from '@mui/icons-material/Insights';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import PeopleIcon from '@mui/icons-material/People';

import { buildTheme } from './theme';
import { ORDERS, STATUSES } from './data/orders';
import {
  addDays, applyFilters, buildTrend, computeKpis, downloadCSV, inr, pctChange, previousPeriod, statusBreakdown, toISO,
} from './utils/analytics';
import KpiCard from './components/KpiCard';
import Filters from './components/Filters';
import TrendChart from './components/TrendChart';
import StatusPie from './components/StatusPie';
import RecentOrders from './components/RecentOrders';

const defaultFilters = () => {
  const today = new Date();
  return { from: toISO(addDays(today, -89)), to: toISO(today), category: 'All', status: 'All' };
};

export default function App() {
  const [mode, setMode] = useState('dark');
  const [filters, setFilters] = useState(defaultFilters);
  const theme = useMemo(() => buildTheme(mode), [mode]);

  const filtered = useMemo(() => applyFilters(ORDERS, filters), [filters]);
  const kpis = useMemo(() => computeKpis(filtered), [filtered]);
  const prev = useMemo(() => {
    const p = previousPeriod(filters);
    return p ? computeKpis(applyFilters(ORDERS, p)) : null;
  }, [filters]);
  const trend = useMemo(() => buildTrend(filtered, filters.from, filters.to), [filtered, filters.from, filters.to]);

  // The pie ignores the status filter so every slice stays visible and clickable.
  const pieData = useMemo(
    () => statusBreakdown(applyFilters(ORDERS, { ...filters, status: 'All' }), STATUSES),
    [filters]
  );

  const change = (key) => (prev ? pctChange(kpis[key], prev[key]) : null);

  const cards = [
    { title: 'Revenue', value: inr(kpis.revenue), icon: <CurrencyRupeeIcon />, color: '#6366f1', change: change('revenue') },
    { title: 'Sales (units)', value: kpis.sales.toLocaleString('en-IN'), icon: <ShoppingBagIcon />, color: '#06b6d4', change: change('sales') },
    { title: 'Orders', value: kpis.orders.toLocaleString('en-IN'), icon: <ReceiptLongIcon />, color: '#f59e0b', change: change('orders') },
    { title: 'Customers', value: kpis.customers.toLocaleString('en-IN'), icon: <PeopleIcon />, color: '#22c55e', change: change('customers') },
  ];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppBar position="sticky" elevation={0} color="transparent" sx={{ backdropFilter: 'blur(12px)', borderBottom: 1, borderColor: 'divider' }}>
        <Toolbar>
          <InsightsIcon color="primary" sx={{ mr: 1.5 }} />
          <Typography variant="h6" sx={{ flexGrow: 1 }}>Order Analytics</Typography>
          <Tooltip title={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
            <IconButton onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}>
              {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
          </Tooltip>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ py: 3 }}>
        <Stack spacing={3}>
          <Box>
            <Typography variant="h5">Dashboard</Typography>
            <Typography color="text.secondary">Track revenue, sales, orders and customers in one place.</Typography>
          </Box>

          <Filters
            filters={filters}
            onChange={setFilters}
            onReset={() => setFilters(defaultFilters())}
            onExport={() => downloadCSV(filtered)}
          />

          <Grid container spacing={3}>
            {cards.map((c) => (
              <Grid key={c.title} size={{ xs: 12, sm: 6, lg: 3 }}>
                <KpiCard {...c} />
              </Grid>
            ))}
          </Grid>

          <Grid container spacing={3}>
            <Grid size={{ xs: 12, lg: 8 }}>
              <TrendChart data={trend} />
            </Grid>
            <Grid size={{ xs: 12, lg: 4 }}>
              <StatusPie data={pieData} selected={filters.status} onSelect={(status) => setFilters({ ...filters, status })} />
            </Grid>
          </Grid>

          <RecentOrders orders={filtered} />
        </Stack>
      </Container>
    </ThemeProvider>
  );
}
