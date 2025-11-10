/**
 * Generate URL-friendly slug from string
 * @param {string} text - Text to slugify
 * @returns {string} Slugified text
 */
export const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
};

/**
 * Get product by slug
 * @param {array} products - Array of products
 * @param {string} slug - Product slug
 * @returns {object|null} Product object or null
 */
export const getProductBySlug = (products, slug) => {
  return products.find((product) => product.slug === slug) || null;
};

/**
 * Get collection by handle
 * @param {array} collections - Array of collections
 * @param {string} handle - Collection handle
 * @returns {object|null} Collection object or null
 */
export const getCollectionByHandle = (collections, handle) => {
  return collections.find((collection) => collection.handle === handle) || null;
};
