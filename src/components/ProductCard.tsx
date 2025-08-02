import React from 'react';
import { Plus, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="bg-white border border-gray-200 hover:border-black transition-all duration-300 overflow-hidden group">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div 
          className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 cursor-pointer"
          onClick={handleAddToCart}
        />
        <button
          onClick={handleAddToCart}
          className="absolute top-3 right-3 bg-white/90 hover:bg-white p-2 shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <Plus className="h-4 w-4 text-black" />
        </button>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-black mb-2 line-clamp-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-black">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">₹{product.originalPrice}</span>
            )}
          </div>
          
          <button
            onClick={handleAddToCart}
            className="bg-black hover:bg-gray-800 text-white px-4 py-2 flex items-center space-x-1 transition-colors duration-200"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Add</span>
          </button>
        </div>
        
        {product.inStock ? (
          <div className="mt-2 text-sm text-green-600 font-medium">In Stock</div>
        ) : (
          <div className="mt-2 text-sm text-red-600 font-medium">Out of Stock</div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;