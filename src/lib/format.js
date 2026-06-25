// Format a number as Indian Rupees, e.g. 749 -> "₹749"
export function formatINR(amount) {
  const n = Number(amount) || 0;
  return '₹' + n.toLocaleString('en-IN');
}

// Percentage off, given mrp and price. Returns an integer like 38 (for 38%).
export function discountPercent(mrp, price) {
  if (!mrp || mrp <= price) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}
