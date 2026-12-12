export const parseISO = (s) => new Date(`${s}T00:00:00`);
export const toISO = (d) => {
  const x = new Date(d);
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
};
export const addDays = (d, n) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};
export const daysBetween = (a, b) => Math.round((parseISO(b) - parseISO(a)) / 86400000) + 1;

export const inr = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
export const compact = (n) =>
  new Intl.NumberFormat('en-IN', { notation: 'compact', maximumFractionDigits: 1 }).format(n);

export function applyFilters(orders, { from, to, category, status }) {
  return orders.filter(
    (o) =>
      (!from || o.date >= from) &&
      (!to || o.date <= to) &&
      (category === 'All' || o.category === category) &&
      (status === 'All' || o.status === status)
  );
}

// Revenue / Sales ignore cancelled orders.
export function computeKpis(list) {
  const valid = list.filter((o) => o.status !== 'Cancelled');
  return {
    revenue: valid.reduce((s, o) => s + o.amount, 0),
    sales: valid.reduce((s, o) => s + o.quantity, 0),
    orders: list.length,
    customers: new Set(list.map((o) => o.customerId)).size,
  };
}

export function previousPeriod(filters) {
  const { from, to } = filters;
  if (!from || !to) return null;
  const len = daysBetween(from, to);
  const prevTo = addDays(parseISO(from), -1);
  const prevFrom = addDays(prevTo, -(len - 1));
  return { ...filters, from: toISO(prevFrom), to: toISO(prevTo) };
}

export const pctChange = (cur, prev) => (prev === 0 ? (cur === 0 ? 0 : 100) : ((cur - prev) / prev) * 100);

function startOfWeek(d) {
  const x = new Date(d);
  const day = (x.getDay() + 6) % 7; // Monday start
  x.setDate(x.getDate() - day);
  return x;
}

// Group into daily / weekly / monthly buckets depending on how wide the range is.
export function buildTrend(list, from, to) {
  const span = from && to ? daysBetween(from, to) : 90;
  const mode = span <= 31 ? 'day' : span <= 120 ? 'week' : 'month';
  const map = new Map();

  list
    .filter((o) => o.status !== 'Cancelled')
    .forEach((o) => {
      const d = parseISO(o.date);
      let key;
      if (mode === 'day') key = o.date;
      else if (mode === 'week') key = toISO(startOfWeek(d));
      else key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`;
      const row = map.get(key) || { key, revenue: 0, sales: 0 };
      row.revenue += o.amount;
      row.sales += o.quantity;
      map.set(key, row);
    });

  const fmt =
    mode === 'month'
      ? { month: 'short', year: '2-digit' }
      : { day: 'numeric', month: 'short' };

  return Array.from(map.values())
    .sort((a, b) => (a.key < b.key ? -1 : 1))
    .map((r) => ({ ...r, label: parseISO(r.key).toLocaleDateString('en-GB', fmt) }));
}

export function statusBreakdown(list, statuses) {
  return statuses.map((s) => ({ name: s, value: list.filter((o) => o.status === s).length }));
}

export function downloadCSV(rows, filename = 'orders.csv') {
  const header = ['Order ID', 'Customer', 'Category', 'Date', 'Quantity', 'Amount', 'Status'];
  const body = rows.map((o) => [o.id, o.customer, o.category, o.date, o.quantity, o.amount, o.status]);
  const csv = [header, ...body].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
