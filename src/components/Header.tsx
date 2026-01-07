import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Heart, Home } from 'lucide-react';
import { useAppSelector } from '../store/hooks';
import { selectAllFavorites } from '../store/slices/favoritesSlice';
import SearchBar from './SearchBar';

const Header: React.FC = () => {
  const location = useLocation();
  const favorites = useAppSelector(selectAllFavorites);
  const isHomePage = location.pathname === '/';

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <ShoppingBag className="w-8 h-8 text-primary-600" />
              <span className="text-2xl font-bold text-gray-900">ShopHub</span>
            </Link>
            
            <nav className="md:hidden flex items-center gap-4">
              <Link
                to="/favorites"
                className="relative p-2 hover:bg-gray-100 rounded-lg"
                aria-label="Favorites"
              >
                <Heart className="w-6 h-6" />
                {favorites.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </Link>
            </nav>
          </div>

          <div className="flex-1 max-w-2xl">
            {isHomePage && <SearchBar />}
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className="flex items-center gap-2 text-gray-700 hover:text-primary-600 transition-colors"
            >
              <Home className="w-5 h-5" />
              <span>Home</span>
            </Link>
            <Link
              to="/favorites"
              className="relative flex items-center gap-2 text-gray-700 hover:text-primary-600 transition-colors"
            >
              <Heart className="w-5 h-5" />
              <span>Favorites</span>
              {favorites.length > 0 && (
                <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;