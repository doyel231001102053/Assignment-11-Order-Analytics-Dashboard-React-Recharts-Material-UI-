import { useState } from 'react';
import { Box, Paper, Stack, Typography, useTheme } from '@mui/material';
import { Cell, Pie, PieChart, ResponsiveContainer, Sector, Tooltip } from 'recharts';
import { STATUS_COLORS } from '../data/orders';

const renderActive = (props) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } = props;
  return <Sector cx={cx} cy={cy} innerRadius={innerRadius} outerRadius={outerRadius + 8} startAngle={startAngle} endAngle={endAngle} fill={fill} />;
};

export default function StatusPie({ data, selected, onSelect }) {
  const theme = useTheme();
  const [hover, setHover] = useState(-1);
  const total = data.reduce((s, d) => s + d.value, 0);
  const activeIndex = hover >= 0 ? hover : data.findIndex((d) => d.name === selected);

  return (
    <Paper elevation={0} sx={{ p: 2.5, height: '100%', border: 1, borderColor: 'divider' }}>
      <Typography variant="h6">Order Status</Typography>
      <Typography variant="caption" color="text.secondary">Click a slice or legend item to filter</Typography>

      {total === 0 ? (
        <Box sx={{ height: 260, display: 'grid', placeItems: 'center', color: 'text.secondary' }}>No orders</Box>
      ) : (
        <Box sx={{ position: 'relative' }}>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={65}
                outerRadius={95}
                paddingAngle={3}
                activeIndex={activeIndex}
                activeShape={renderActive}
                onMouseEnter={(_, i) => setHover(i)}
                onMouseLeave={() => setHover(-1)}
                onClick={(d) => onSelect(selected === d.name ? 'All' : d.name)}
                style={{ cursor: 'pointer' }}
                animationDuration={800}
              >
                {data.map((d) => (
                  <Cell key={d.name} fill={STATUS_COLORS[d.name]} stroke="none" />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: theme.palette.background.paper, border: `1px solid ${theme.palette.divider}`, borderRadius: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <Box sx={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', pointerEvents: 'none' }}>
            <Box textAlign="center">
              <Typography variant="h5">{total}</Typography>
              <Typography variant="caption" color="text.secondary">orders</Typography>
            </Box>
          </Box>
        </Box>
      )}

      <Stack direction="row" flexWrap="wrap" gap={1.5} justifyContent="center" mt={1}>
        {data.map((d) => (
          <Box
            key={d.name}
            onClick={() => onSelect(selected === d.name ? 'All' : d.name)}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.8,
              cursor: 'pointer',
              px: 1,
              py: 0.3,
              borderRadius: 2,
              opacity: selected !== 'All' && selected !== d.name ? 0.45 : 1,
              '&:hover': { bgcolor: 'action.hover' },
            }}
          >
            <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: STATUS_COLORS[d.name] }} />
            <Typography variant="body2">{d.name} ({d.value})</Typography>
          </Box>
        ))}
      </Stack>
    </Paper>
  );
}
