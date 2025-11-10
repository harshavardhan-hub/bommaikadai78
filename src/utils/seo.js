/**
 * Set document title
 * @param {string} title - Page title
 */
export const setPageTitle = (title) => {
  document.title = title ? `${title} | Bommaikadai78` : 'Bommaikadai78 - Toys that Spark Joy!';
};

/**
 * Set meta description
 * @param {string} description - Meta description
 */
export const setMetaDescription = (description) => {
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute('content', description);
  }
};

/**
 * Set Open Graph meta tags
 * @param {object} data - OG data object
 */
export const setOpenGraphTags = (data) => {
  const { title, description, image, url } = data;

  const setMetaTag = (property, content) => {
    let meta = document.querySelector(`meta[property="${property}"]`);
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('property', property);
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', content);
  };

  if (title) setMetaTag('og:title', title);
  if (description) setMetaTag('og:description', description);
  if (image) setMetaTag('og:image', image);
  if (url) setMetaTag('og:url', url);
};

/**
 * Generate breadcrumb schema
 * @param {array} items - Breadcrumb items
 * @returns {object} JSON-LD schema
 */
export const generateBreadcrumbSchema = (items) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
};

/**
 * Generate product schema
 * @param {object} product - Product object
 * @returns {object} JSON-LD schema
 */
export const generateProductSchema = (product) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.images,
    description: product.description,
    sku: product.id,
    brand: {
      '@type': 'Brand',
      name: 'Bommaikadai78',
    },
    offers: {
      '@type': 'Offer',
      url: `https://bommaikadai78.com/products/${product.slug}`,
      priceCurrency: 'INR',
      price: product.price,
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.reviews,
    },
  };
};
