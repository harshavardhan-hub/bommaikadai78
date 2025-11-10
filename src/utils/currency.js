/**
 * Format price in INR currency
 * @param {number} amount - Amount to format
 * @returns {string} Formatted currency string
 */
export const formatINR = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Format price without symbol
 * @param {number} amount - Amount to format
 * @returns {string} Formatted number string
 */
export const formatPrice = (amount) => {
  return new Intl.NumberFormat('en-IN').format(amount);
};

/**
 * Calculate discount percentage
 * @param {number} originalPrice - Original price
 * @param {number} salePrice - Sale price
 * @returns {number} Discount percentage
 */
export const calculateDiscount = (originalPrice, salePrice) => {
  if (!originalPrice || !salePrice) return 0;
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
};
