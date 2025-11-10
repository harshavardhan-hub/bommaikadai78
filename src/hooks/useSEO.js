import { useEffect } from 'react';
import { setPageTitle, setMetaDescription, setOpenGraphTags } from '@utils/seo';

/**
 * Custom hook for SEO management
 * @param {object} config - SEO configuration
 */
export const useSEO = (config = {}) => {
  const {
    title,
    description,
    image = 'https://res.cloudinary.com/drit9nkha/image/upload/v1762738825/Bommaikadai_Logo-1_1_ddb0aa08-0485-49b2-89e0-3871c4f86a25_tnwsic.avif',
    url = window.location.href,
  } = config;

  useEffect(() => {
    // Set title
    if (title) {
      setPageTitle(title);
    }

    // Set meta description
    if (description) {
      setMetaDescription(description);
    }

    // Set Open Graph tags
    setOpenGraphTags({
      title: title || 'Bommaikadai78 - Toys that Spark Joy!',
      description:
        description ||
        'Discover premium toys for kids of all ages. Shop the latest collections with exciting deals and fast delivery.',
      image,
      url,
    });

    // Cleanup
    return () => {
      setPageTitle('');
    };
  }, [title, description, image, url]);
};
