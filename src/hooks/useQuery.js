import { useLocation } from 'react-router-dom';
import { useMemo } from 'react';

/**
 * Custom hook to parse URL query parameters
 * @returns {URLSearchParams} Query parameters
 */
export const useQuery = () => {
  const { search } = useLocation();

  return useMemo(() => new URLSearchParams(search), [search]);
};

/**
 * Get specific query parameter value
 * @param {string} key - Query parameter key
 * @returns {string|null} Query parameter value
 */
export const useQueryParam = (key) => {
  const query = useQuery();
  return query.get(key);
};
