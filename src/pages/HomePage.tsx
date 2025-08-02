import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { sampleProducts } from '../data/products';

const HomePage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const categories = ['all', 'electronics', 'clothing', 'home', 'sports'];
  
  const filteredProducts = sampleProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <div className="py-20 text-center border-b border-gray-100">
        <h1 className="text-6xl md:text-7xl font-bold text-black mb-6 tracking-tight">
          CLOCK OWL
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Your premium 24/7 neighborhood store in Chandigarh. Curating timeless luxury for modern living.
        </p>
        
        {/* Featured Product Highlight */}
        <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-black p-8 rounded-none mb-12 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Introducing Vedham</h2>
          <p className="text-lg mb-6">100% Pure Desi Cow Ghee - Experience the golden tradition of purity</p>
          <Link 
            to="/vedham" 
            className="inline-flex items-center bg-black text-white px-8 py-3 hover:bg-gray-800 transition-colors"
          >
            Discover Vedham
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center max-w-4xl mx-auto">
          <div className="p-6">
            <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
              📱
            </div>
            <h3 className="font-semibold mb-2 text-black">Order Online</h3>
            <p className="text-gray-600">Browse and add to cart</p>
          </div>
          <div className="p-6">
            <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
              🕒
            </div>
            <h3 className="font-semibold mb-2 text-black">Schedule Pickup</h3>
            <p className="text-gray-600">Choose convenient time</p>
          </div>
          <div className="p-6">
            <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
              💳
            </div>
            <h3 className="font-semibold mb-2 text-black">Flexible Payment</h3>
            <p className="text-gray-600">Pay now or at pickup</p>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="py-12">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-black focus:border-transparent"
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-black focus:border-transparent"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;