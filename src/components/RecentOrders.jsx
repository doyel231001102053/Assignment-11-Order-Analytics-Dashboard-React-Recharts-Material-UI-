import { useState, useEffect } from 'react';
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow, Typography } from '@mui/material';
import StatusChip from './StatusChip';
import { inr } from '../utils/analytics';

export default function RecentOrders({ orders }) {
  const [page, setPage] = useState(0);
  const rowsPerPage = 6;
  const recent = orders.slice(0, 30); // already sorted newest-first

  useEffect(() => setPage(0), [orders]);

  return (
    <Paper elevation={0} sx={{ p: 2.5, border: 1, borderColor: 'divider' }}>
      <Typography variant="h6" mb={1}>Recent Orders</Typography>
      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow>
              {['Order ID', 'Customer', 'Category', 'Date', 'Amount', 'Status'].map((h) => (
                <TableCell key={h} sx={{ fontWeight: 700 }} align={h === 'Amount' ? 'right' : 'left'}>{h}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {recent.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((o) => (
              <TableRow key={o.id} hover>
                <TableCell sx={{ fontWeight: 600 }}>{o.id}</TableCell>
                <TableCell>{o.customer}</TableCell>
                <TableCell>{o.category}</TableCell>
                <TableCell>{new Date(`${o.date}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</TableCell>
                <TableCell align="right">{inr(o.amount)}</TableCell>
                <TableCell><StatusChip status={o.status} /></TableCell>
              </TableRow>
            ))}
            {recent.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 4, color: 'text.secondary' }}>No orders match your filters</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        count={recent.length}
        page={page}
        onPageChange={(_, p) => setPage(p)}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[]}
      />
    </Paper>
  );
}
