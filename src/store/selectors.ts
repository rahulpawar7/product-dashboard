import { createSelector } from '@reduxjs/toolkit';
import { selectAllProducts } from './slices/productsSlice';
import { selectFilters } from './slices/filtersSlice';

export const selectFilteredProducts = createSelector(
  [selectAllProducts, selectFilters],
  (products, filters) => {
    let filtered = [...products];

    // Filter by search query
    if (filters.searchQuery) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(filters.searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (filters.category !== 'all') {
      filtered = filtered.filter(product =>
        product.category === filters.category
      );
    }

    // Sort products
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'price_asc':
          return a.price - b.price;
        case 'price_desc':
          return b.price - a.price;
        case 'title_asc':
          return a.title.localeCompare(b.title);
        case 'title_desc':
          return b.title.localeCompare(a.title);
        default:
          return 0;
      }
    });

    return filtered;
  }
);

export const selectCategories = createSelector(
  [selectAllProducts],
  (products) => {
    const categories = products.map(product => product.category);
    return ['all', ...Array.from(new Set(categories))];
  }
);