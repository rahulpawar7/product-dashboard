import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { BrowserRouter } from 'react-router-dom';
import App from '../App';
import productsReducer, { fetchProducts } from '../store/slices/productsSlice';
import favoritesReducer from '../store/slices/favoritesSlice';
import filtersReducer from '../store/slices/filtersSlice';
import type { Product } from '../types';

const createMockStore = () => {
  return configureStore({
    reducer: {
      products: productsReducer,
      favorites: favoritesReducer,
      filters: filtersReducer,
    },
  });
};

// Mock API response
const mockProducts: Product[] = [
  {
    id: 1,
    title: 'iPhone 15',
    price: 999.99,
    description: 'Latest iPhone',
    category: 'electronics',
    image: 'iphone.jpg',
    rating: { rate: 4.8, count: 200 }
  },
  {
    id: 2,
    title: 'Samsung TV',
    price: 799.99,
    description: '4K Smart TV',
    category: 'electronics',
    image: 'tv.jpg',
    rating: { rate: 4.6, count: 150 }
  },
  {
    id: 3,
    title: 'Coffee Mug',
    price: 12.99,
    description: 'Ceramic coffee mug',
    category: 'home',
    image: 'mug.jpg',
    rating: { rate: 4.3, count: 80 }
  }
];

describe('Search and Filter Integration', () => {
  let store: ReturnType<typeof createMockStore>;

  beforeEach(() => {
    store = createMockStore();
    // Mock the API call
    vi.spyOn(window, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify(mockProducts), {
        status: 200,
        headers: { 'Content-type': 'application/json' },
      })
    );
  });

  it('filters products by search query', async () => {
    render(
      <Provider store={store}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </Provider>
    );

    // Wait for products to load
    await waitFor(() => {
      expect(screen.getByText('iPhone 15')).toBeInTheDocument();
    });

    // Type in search box
    const searchInput = screen.getByPlaceholderText('Search products...');
    await userEvent.type(searchInput, 'iPhone');

    // Check if only iPhone is shown
    await waitFor(() => {
      expect(screen.getByText('iPhone 15')).toBeInTheDocument();
      expect(screen.queryByText('Samsung TV')).not.toBeInTheDocument();
    });
  });

  it('sorts products by price', async () => {
    render(
      <Provider store={store}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText('iPhone 15')).toBeInTheDocument();
    });

    // Change sort option
    const sortSelect = screen.getByLabelText('Sort products');
    fireEvent.change(sortSelect, { target: { value: 'price_desc' } });

    // Products should be sorted by price descending
    await waitFor(() => {
      const prices = screen.getAllByText(/\$\d+\.\d{2}/);
      expect(prices[0]).toHaveTextContent('$999.99');
      expect(prices[1]).toHaveTextContent('$799.99');
    });
  });
});