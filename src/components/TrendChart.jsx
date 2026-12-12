import { useState } from 'react';
import { Box, Paper, ToggleButton, ToggleButtonGroup, Typography, useTheme } from '@mui/material';
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { compact, inr } from '../utils/analytics';

export default function TrendChart({ data }) {
  const theme = useTheme();
  const [metric, setMetric] = useState('both');
  const showRev = metric !== 'sales';
  const showSales = metric !== 'revenue';
  const grid = theme.palette.divider;

  return (
    <Paper elevation={0} sx={{ p: 2.5, height: '100%', border: 1, borderColor: 'divider' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1, mb: 2 }}>
        <Typography variant="h6">Revenue / Sales Trend</Typography>
        <ToggleButtonGroup size="small" exclusive value={metric} onChange={(_, v) => v && setMetric(v)}>
          <ToggleButton value="both">Both</ToggleButton>
          <ToggleButton value="revenue">Revenue</ToggleButton>
          <ToggleButton value="sales">Sales</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {data.length === 0 ? (
        <Box sx={{ height: 320, display: 'grid', placeItems: 'center', color: 'text.secondary' }}>No data for these filters</Box>
      ) : (
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={grid} />
            <XAxis dataKey="label" stroke={theme.palette.text.secondary} fontSize={12} />
            <YAxis yAxisId="left" stroke={theme.palette.text.secondary} fontSize={12} tickFormatter={compact} />
            {showSales && showRev && (
              <YAxis yAxisId="right" orientation="right" stroke={theme.palette.text.secondary} fontSize={12} />
            )}
            <Tooltip
              contentStyle={{ background: theme.palette.background.paper, border: `1px solid ${grid}`, borderRadius: 12 }}
              formatter={(v, name) => (name === 'Revenue' ? inr(v) : `${v} units`)}
            />
            <Legend />
            {showRev && (
              <Line yAxisId="left" type="monotone" dataKey="revenue" name="Revenue" stroke="#6366f1" strokeWidth={3} dot={{ r: 3 }} activeDot={{ r: 6 }} animationDuration={800} />
            )}
            {showSales && (
              <Line
                yAxisId={showRev ? 'right' : 'left'}
                type="monotone"
                dataKey="sales"
                name="Sales"
                stroke="#06b6d4"
                strokeWidth={3}
                dot={{ r: 3 }}
                activeDot={{ r: 6 }}
                animationDuration={800}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      )}
    </Paper>
  );
}
