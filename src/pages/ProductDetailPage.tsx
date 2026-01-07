import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Star } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorDisplay from '../components/ErrorDisplay';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchProductById } from '../store/slices/productsSlice';
import { addToFavorites, removeFromFavorites, selectIsFavorite } from '../store/slices/favoritesSlice';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const product = useAppSelector((state) =>
    state.products.items.find(p => p.id === Number(id))
  );
  const status = useAppSelector((state) => state.products.status);
  const isFavorite = useAppSelector((state) =>
    selectIsFavorite(state, Number(id))
  );

  useEffect(() => {
    if (id && !product) {
      dispatch(fetchProductById(Number(id)));
    }
  }, [id, product, dispatch]);

  if (status === 'loading' && !product) {
    return <LoadingSpinner />;
  }

  if (!product) {
    return (
      <ErrorDisplay
        message="Product not found"
        onRetry={() => navigate('/')}
      />
    );
  }

  const handleFavoriteToggle = () => {
    if (isFavorite) {
      dispatch(removeFromFavorites(product.id));
    } else {
      dispatch(addToFavorites(product));
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to products
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="aspect-square flex items-center justify-center">
            <img
              src={product.image}
              alt={product.title}
              className="max-h-[400px] object-contain"
            />
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <div className="flex items-start justify-between">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {product.title}
              </h1>
              <button
                onClick={handleFavoriteToggle}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
              >
                <Heart
                  className={`w-6 h-6 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'}`}
                />
              </button>
            </div>
            
            <div className="flex items-center gap-4 mb-4">
              <span className="text-3xl font-bold text-primary-600">
                ${product.price.toFixed(2)}
              </span>
              <div className="flex items-center bg-gray-100 px-3 py-1 rounded-full">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="ml-1 font-semibold">{product.rating.rate}</span>
                <span className="ml-1 text-gray-600">({product.rating.count} reviews)</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Description</h3>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            <div className="flex items-center gap-4">
              <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                {product.category}
              </span>
              <span className="text-gray-600">In Stock</span>
            </div>

            <div className="pt-6 border-t">
              <button
                onClick={() => alert('Added to cart!')}
                className="w-full py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;