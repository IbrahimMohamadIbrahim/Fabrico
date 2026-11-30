/**
 * Format a numeric price in USD with editorial precision.
 * @param {number} amount
 * @returns {string}
 */
export function formatPrice(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num)) return '$0';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: num % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(num);
}
