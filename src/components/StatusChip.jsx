import { Chip } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { STATUS_COLORS } from '../data/orders';

export default function StatusChip({ status, size = 'small' }) {
  const color = STATUS_COLORS[status];
  return (
    <Chip
      size={size}
      label={status}
      icon={<span style={{ width: 8, height: 8, borderRadius: '50%', background: color, marginLeft: 8 }} />}
      sx={{
        fontWeight: 600,
        color,
        bgcolor: alpha(color, 0.14),
        border: `1px solid ${alpha(color, 0.35)}`,
      }}
    />
  );
}
