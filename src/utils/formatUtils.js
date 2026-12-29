export function formatDate(value) {
  if (!value) return 'Not available';
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(date);
}

export function formatCurrency(value) {
  if (value === '' || value === null || value === undefined || !Number.isFinite(Number(value))) return 'Not available';
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number(value));
}

export function displayValue(value) {
  return value === null || value === undefined || String(value).trim() === '' ? 'Not available' : String(value).trim();
}
