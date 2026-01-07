import { describe, it, expect, beforeEach } from 'vitest';
import favoritesReducer, {
  addToFavorites,
  removeFromFavorites,
  clearFavorites,
} from './favoritesSlice';
import type { Product } from '../../types';

describe('favorites slice', () => {
  const mockProduct: Product = {
    id: 1,
    title: 'Test Product',
    price: 19.99,
    description: 'Test description',
    category: 'test',
    image: 'test.jpg',
    rating: { rate: 4.5, count: 100 }
  };

  beforeEach(() => {
    localStorage.clear();
  });

  it('should handle initial state', () => {
    expect(favoritesReducer(undefined, { type: 'unknown' })).toEqual({
      items: [],
    });
  });

  it('should add product to favorites', () => {
    const action = addToFavorites(mockProduct);
    const state = favoritesReducer({ items: [] }, action);
    expect(state.items).toContainEqual(mockProduct);
  });

  it('should not add duplicate product to favorites', () => {
    const initialState = { items: [mockProduct] };
    const action = addToFavorites(mockProduct);
    const state = favoritesReducer(initialState, action);
    expect(state.items.length).toBe(1);
  });

  it('should remove product from favorites', () => {
    const initialState = { items: [mockProduct] };
    const action = removeFromFavorites(mockProduct.id);
    const state = favoritesReducer(initialState, action);
    expect(state.items).toEqual([]);
  });

  it('should clear all favorites', () => {
    const initialState = { items: [mockProduct, { ...mockProduct, id: 2 }] };
    const action = clearFavorites();
    const state = favoritesReducer(initialState, action);
    expect(state.items).toEqual([]);
  });
});