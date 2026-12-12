export const CATEGORIES = ['Electronics', 'Fashion', 'Home & Kitchen', 'Books', 'Beauty', 'Sports'];
export const STATUSES = ['Completed', 'Processing', 'Pending', 'Cancelled'];

export const STATUS_COLORS = {
  Completed: '#22c55e',
  Processing: '#3b82f6',
  Pending: '#f59e0b',
  Cancelled: '#ef4444',
};

const FIRST = ['Aarav', 'Diya', 'Rohan', 'Ananya', 'Kabir', 'Isha', 'Arjun', 'Meera', 'Sourav', 'Priya', 'Rahul', 'Sneha', 'Vikram', 'Tanvi', 'Aditya', 'Riya'];
const LAST = ['Sharma', 'Das', 'Banerjee', 'Ray', 'Mehta', 'Gupta', 'Ghosh', 'Singh', 'Nair', 'Iyer', 'Sen', 'Roy'];

// Seeded PRNG so the demo data is stable between reloads
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const pad = (n) => String(n).padStart(2, '0');
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

function generateOrders(count = 600, days = 200) {
  const rand = mulberry32(2026);
  const pick = (arr) => arr[Math.floor(rand() * arr.length)];
  const customers = Array.from({ length: 90 }, (_, i) => ({
    id: `C${1000 + i}`,
    name: `${pick(FIRST)} ${pick(LAST)}`,
  }));
  const priceBase = { Electronics: 9000, Fashion: 2200, 'Home & Kitchen': 3200, Books: 600, Beauty: 1400, Sports: 2600 };
  const today = new Date();

  const orders = Array.from({ length: count }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - Math.floor(Math.pow(rand(), 0.9) * days));
    const category = pick(CATEGORIES);
    const qty = 1 + Math.floor(rand() * 4);
    const amount = Math.round(priceBase[category] * (0.6 + rand() * 0.9) * qty);
    const age = Math.round((today - d) / 86400000);
    const r = rand();
    // Recent orders are more likely to be pending / processing
    let status;
    if (age < 5) status = r < 0.35 ? 'Pending' : r < 0.75 ? 'Processing' : r < 0.93 ? 'Completed' : 'Cancelled';
    else if (age < 15) status = r < 0.12 ? 'Pending' : r < 0.3 ? 'Processing' : r < 0.9 ? 'Completed' : 'Cancelled';
    else status = r < 0.05 ? 'Processing' : r < 0.84 ? 'Completed' : 'Cancelled';
    const customer = pick(customers);
    return {
      id: `ORD-${String(10000 + i)}`,
      customerId: customer.id,
      customer: customer.name,
      category,
      quantity: qty,
      amount,
      status,
      date: iso(d),
    };
  });
  return orders.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export const ORDERS = generateOrders();
