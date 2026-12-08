import { SAMPLE_CATEGORIES, SAMPLE_PRODUCTS } from '../data/sampleData';

/**
 * Mock catalog service for Phase 1.
 * Backend APIs will replace these methods in later phases.
 */
export function getAllProducts() {
  return SAMPLE_PRODUCTS;
}

export function getFeaturedProducts() {
  return SAMPLE_PRODUCTS.filter((product) => product.featured);
}

export function getProductsByCategory(category) {
  if (!category || category === 'all') {
    return SAMPLE_PRODUCTS;
  }
  return SAMPLE_PRODUCTS.filter((product) => product.category === category);
}

export function getProductBySlug(slug) {
  return SAMPLE_PRODUCTS.find(
    (product) => product.slug === slug || product.id === slug
  );
}

export function getCategories() {
  return SAMPLE_CATEGORIES;
}
