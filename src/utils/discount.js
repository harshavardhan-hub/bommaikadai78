/**
 * Calculate discounted price
 * @param {number} price - Original price
 * @param {number} discountPercent - Discount percentage
 * @returns {number} Discounted price
 */
export const applyDiscount = (price, discountPercent) => {
  if (!price || !discountPercent) return price;
  return Math.round(price - (price * discountPercent) / 100);
};

/**
 * Calculate savings amount
 * @param {number} originalPrice - Original price
 * @param {number} salePrice - Sale price
 * @returns {number} Savings amount
 */
export const calculateSavings = (originalPrice, salePrice) => {
  if (!originalPrice || !salePrice) return 0;
  return originalPrice - salePrice;
};

/**
 * Check if product is on sale
 * @param {object} product - Product object
 * @returns {boolean} Is on sale
 */
export const isOnSale = (product) => {
  return product.comparePrice && product.comparePrice > product.price;
};

/**
 * Get effective price (flash sale or regular)
 * @param {object} product - Product object
 * @returns {number} Effective price
 */
export const getEffectivePrice = (product) => {
  if (product.isFlashSale && product.flashSalePrice) {
    return product.flashSalePrice;
  }
  return product.price;
};
