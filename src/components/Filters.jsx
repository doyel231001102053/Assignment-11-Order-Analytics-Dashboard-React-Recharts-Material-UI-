import {
  Box, Button, ButtonGroup, Chip, FormControl, InputLabel, MenuItem, Paper, Select, Stack, TextField, Typography,
} from '@mui/material';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import DownloadIcon from '@mui/icons-material/Download';
import { CATEGORIES, STATUSES } from '../data/orders';
import { addDays, toISO } from '../utils/analytics';

const PRESETS = [
  { label: '7D', days: 7 },
  { label: '30D', days: 30 },
  { label: '90D', days: 90 },
  { label: '180D', days: 180 },
];

export default function Filters({ filters, onChange, onReset, onExport }) {
  const today = new Date();
  const set = (patch) => onChange({ ...filters, ...patch });
  const activePreset = PRESETS.find(
    (p) => filters.to === toISO(today) && filters.from === toISO(addDays(today, -(p.days - 1)))
  );

  return (
    <Paper elevation={0} sx={{ p: 2.5, border: 1, borderColor: 'divider' }}>
      <Stack direction="row" alignItems="center" spacing={1} mb={2}>
        <FilterAltIcon color="primary" />
        <Typography variant="h6">Filters</Typography>
      </Stack>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center' }}>
        <ButtonGroup size="small" variant="outlined">
          {PRESETS.map((p) => (
            <Button
              key={p.label}
              variant={activePreset?.label === p.label ? 'contained' : 'outlined'}
              onClick={() => set({ from: toISO(addDays(today, -(p.days - 1))), to: toISO(today) })}
            >
              {p.label}
            </Button>
          ))}
        </ButtonGroup>

        <TextField
          size="small"
          type="date"
          label="From"
          value={filters.from}
          onChange={(e) => set({ from: e.target.value })}
          slotProps={{ inputLabel: { shrink: true }, htmlInput: { max: filters.to } }}
        />
        <TextField
          size="small"
          type="date"
          label="To"
          value={filters.to}
          onChange={(e) => set({ to: e.target.value })}
          slotProps={{ inputLabel: { shrink: true }, htmlInput: { min: filters.from } }}
        />

        <FormControl size="small" sx={{ minWidth: 170 }}>
          <InputLabel>Category</InputLabel>
          <Select label="Category" value={filters.category} onChange={(e) => set({ category: e.target.value })}>
            <MenuItem value="All">All categories</MenuItem>
            {CATEGORIES.map((c) => (
              <MenuItem key={c} value={c}>{c}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Status</InputLabel>
          <Select label="Status" value={filters.status} onChange={(e) => set({ status: e.target.value })}>
            <MenuItem value="All">All statuses</MenuItem>
            {STATUSES.map((s) => (
              <MenuItem key={s} value={s}>{s}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <Box sx={{ flexGrow: 1 }} />
        <Button startIcon={<RestartAltIcon />} onClick={onReset} color="inherit">
          Reset
        </Button>
        <Button startIcon={<DownloadIcon />} variant="contained" onClick={onExport}>
          Export CSV
        </Button>
      </Box>

      {(filters.category !== 'All' || filters.status !== 'All') && (
        <Stack direction="row" spacing={1} mt={2}>
          {filters.category !== 'All' && (
            <Chip label={`Category: ${filters.category}`} onDelete={() => set({ category: 'All' })} color="primary" variant="outlined" />
          )}
          {filters.status !== 'All' && (
            <Chip label={`Status: ${filters.status}`} onDelete={() => set({ status: 'All' })} color="primary" variant="outlined" />
          )}
        </Stack>
      )}
    </Paper>
  );
}
