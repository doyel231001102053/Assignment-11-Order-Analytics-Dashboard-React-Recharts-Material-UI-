import { Box, Chip, Paper, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';

export default function KpiCard({ title, value, icon, color, change }) {
  const up = change >= 0;
  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        height: '100%',
        border: 1,
        borderColor: 'divider',
        transition: 'transform .2s, box-shadow .2s',
        '&:hover': { transform: 'translateY(-4px)', boxShadow: `0 12px 28px ${alpha(color, 0.25)}` },
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Box>
          <Typography variant="body2" color="text.secondary" fontWeight={500}>
            {title}
          </Typography>
          <Typography variant="h5" sx={{ mt: 0.5 }}>
            {value}
          </Typography>
        </Box>
        <Box
          sx={{
            width: 46,
            height: 46,
            borderRadius: 3,
            display: 'grid',
            placeItems: 'center',
            color,
            bgcolor: alpha(color, 0.14),
          }}
        >
          {icon}
        </Box>
      </Box>
      {change !== null && change !== undefined && (
        <Box sx={{ mt: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
          <Chip
            size="small"
            icon={up ? <ArrowUpwardIcon /> : <ArrowDownwardIcon />}
            label={`${Math.abs(change).toFixed(1)}%`}
            color={up ? 'success' : 'error'}
            variant="outlined"
            sx={{ fontWeight: 600 }}
          />
          <Typography variant="caption" color="text.secondary">
            vs previous period
          </Typography>
        </Box>
      )}
    </Paper>
  );
}
