import { describe, it, expect, beforeEach } from 'vitest';
import productsReducer, {
  fetchProducts,
} from './productsSlice';
import type { Product } from '../../types';

describe('products slice', () => {
  const initialState: any = {
    items: [],
    status: 'idle',
    error: null,
  };

  beforeEach(() => {
    localStorage.clear();
  });

  it('should handle initial state', () => {
    expect(productsReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  it('should handle fetchProducts.pending', () => {
    const action = { type: fetchProducts.pending.type };
    const state = productsReducer(initialState, action);
    expect(state.status).toEqual('loading');
  });

  it('should handle fetchProducts.fulfilled', () => {
    const mockProducts: Product[] = [
      {
        id: 1,
        title: 'Test Product',
        price: 19.99,
        description: 'Test description',
        category: 'test',
        image: 'test.jpg',
        rating: { rate: 4.5, count: 100 }
      }
    ];
    
    const action = { type: fetchProducts.fulfilled.type, payload: mockProducts };
    const state = productsReducer(initialState, action);
    expect(state.status).toEqual('succeeded');
    expect(state.items).toEqual(mockProducts);
  });

  it('should handle fetchProducts.rejected', () => {
    const action = { 
      type: fetchProducts.rejected.type, 
      error: { message: 'Failed to fetch' } 
    };
    const state = productsReducer(initialState, action);
    expect(state.status).toEqual('failed');
    expect(state.error).toEqual('Failed to fetch');
  });
});