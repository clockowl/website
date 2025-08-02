import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Header: React.FC = () => {
  const { getTotalItems } = useCart();

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          <Link to="/" className="flex items-center space-x-3">
            <img 
              src="/321516d0-2e23-478a-ac86-0e334ec571e9-scaled.png" 
              alt="Clock Owl Logo" 
              className="h-12 w-12 object-contain"
            />
            <div>
              <h1 className="text-2xl font-bold text-black tracking-tight">CLOCK OWL</h1>
              <p className="text-xs text-gray-500 uppercase tracking-wider">Timeless Luxe Nest</p>
            </div>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-900 hover:text-black font-medium transition-colors">
              Home
            </Link>
            <Link to="/vedham" className="text-gray-900 hover:text-black font-medium transition-colors">
              Vedham
            </Link>
          </nav>
          
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center text-sm text-gray-600">
              <span>Sector 36D, Chandigarh</span>
            </div>
            
            <Link 
              to="/cart" 
              className="relative bg-black hover:bg-gray-800 text-white px-4 py-2 transition-colors flex items-center space-x-2"
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="hidden sm:inline">Cart</span>
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;