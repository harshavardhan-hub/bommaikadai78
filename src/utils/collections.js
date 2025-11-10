import productsData from '@data/products.json';

/**
 * Get the actual product count for a collection
 */
export const getCollectionProductCount = (collectionHandle) => {
  return productsData.products.filter(
    (product) => product.collection === collectionHandle
  ).length;
};

/**
 * Get collections with actual product counts
 */
export const getCollectionsWithCounts = (collections) => {
  return collections.map((collection) => ({
    ...collection,
    productCount: getCollectionProductCount(collection.handle),
  }));
};

/**
 * Get products by collection handle
 */
export const getProductsByCollection = (collectionHandle) => {
  return productsData.products.filter(
    (product) => product.collection === collectionHandle
  );
};
