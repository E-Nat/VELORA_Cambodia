/**
 * Format a numeric amount in USD.
 * @param {number} amount
 * @returns {string}
 */
export function formatUsd(amount) {
  const value = Number(amount) || 0;
  return `$${value.toFixed(2)}`;
}
