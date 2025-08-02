import React, { useState } from 'react';
import { Star, Shield, Heart, Zap, Check, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const VedhamPage: React.FC = () => {
  const { addToCart } = useCart();
  const [showSampleModal, setShowSampleModal] = useState(false);
  const [sampleForm, setSampleForm] = useState({
    name: '',
    address: '',
    phone: '',
    email: ''
  });
  const [sampleSubmitted, setSampleSubmitted] = useState(false);

  const vedhamProducts = [
    {
      id: 'vedham-1kg',
      name: 'Vedham Pure Desi Cow Ghee - 1kg',
      description: 'The Full Jar - Traditional Bilona method ghee from A2 Gir cows',
      price: 1499,
      image: 'https://images.pexels.com/photos/6544373/pexels-photo-6544373.jpeg',
      category: 'ghee',
      inStock: true,
      size: '1 kg'
    },
    {
      id: 'vedham-500g',
      name: 'Vedham Pure Desi Cow Ghee - 500g',
      description: 'The Trial Jar - Perfect size to experience Vedham quality',
      price: 799,
      image: 'https://images.pexels.com/photos/6544373/pexels-photo-6544373.jpeg',
      category: 'ghee',
      inStock: true,
      size: '500 g'
    }
  ];

  const handleSampleRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setSampleSubmitted(true);
    setTimeout(() => {
      setShowSampleModal(false);
      setSampleSubmitted(false);
      setSampleForm({ name: '', address: '', phone: '', email: '' });
    }, 2000);
  };

  const benefits = [
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Aids Digestion",
      description: "Rich in butyric acid that supports gut health"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Boosts Immunity",
      description: "Natural antioxidants strengthen your immune system"
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Rich in Vitamins",
      description: "Contains vitamins A, D, E, and K for overall wellness"
    },
    {
      icon: <Star className="h-8 w-8" />,
      title: "Pure & Natural",
      description: "No additives, preservatives, or artificial ingredients"
    }
  ];

  const processSteps = [
    { step: "1", title: "Curdling", description: "Fresh A2 milk is naturally curdled" },
    { step: "2", title: "Churning", description: "Traditional wooden churner extracts butter" },
    { step: "3", title: "Simmering", description: "Slow heating creates golden pure ghee" }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 text-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
                VEDHAM
              </h1>
              <p className="text-2xl mb-8 font-medium">
                Experience Purity: Traditional Bilona Ghee
              </p>
              <p className="text-lg mb-8 text-black/80">
                Crafted with love using the ancient Bilona method from A2 Gir cow milk. 
                Every jar contains the golden essence of tradition and purity.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-black/10 px-4 py-2 rounded-full">
                  <span className="font-semibold">100% Pure</span>
                </div>
                <div className="bg-black/10 px-4 py-2 rounded-full">
                  <span className="font-semibold">A2 Gir Cow</span>
                </div>
                <div className="bg-black/10 px-4 py-2 rounded-full">
                  <span className="font-semibold">Bilona Method</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/6544373/pexels-photo-6544373.jpeg"
                alt="Vedham Pure Desi Cow Ghee"
                className="w-full h-96 object-cover rounded-lg shadow-2xl"
              />
              <div className="absolute -bottom-4 -right-4 bg-black text-white p-4 rounded-lg">
                <p className="text-sm font-semibold">Golden Purity</p>
                <p className="text-xs">Traditional Craft</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Promise Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-black mb-6">Our Promise</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              At Vedham, we are committed to preserving the ancient art of ghee-making. 
              Every jar represents our dedication to quality, tradition, and the pure essence of nature.
            </p>
          </div>

          {/* The Bilona Method */}
          <div className="mb-16">
            <h3 className="text-3xl font-bold text-center text-black mb-12">The Bilona Method</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {processSteps.map((process, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-yellow-400 text-black rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                    {process.step}
                  </div>
                  <h4 className="text-xl font-semibold text-black mb-2">{process.title}</h4>
                  <p className="text-gray-600">{process.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-black mb-16">Health Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center p-6 border border-gray-200 hover:border-yellow-400 transition-colors">
                <div className="text-yellow-500 mb-4 flex justify-center">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-semibold text-black mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Purchase Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-black mb-16">Choose Your Path to Purity</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Product Cards */}
            {vedhamProducts.map((product) => (
              <div key={product.id} className="bg-white p-8 border border-gray-200 hover:border-yellow-400 transition-colors">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover mb-6"
                />
                <h3 className="text-2xl font-bold text-black mb-2">
                  {product.size === '1 kg' ? 'The Full Jar' : 'The Trial Jar'}
                </h3>
                <p className="text-gray-600 mb-4">Size: {product.size}</p>
                <p className="text-3xl font-bold text-black mb-6">₹{product.price}</p>
                <button
                  onClick={() => addToCart(product)}
                  className="w-full bg-yellow-400 hover:bg-yellow-500 text-black py-3 px-6 font-semibold transition-colors"
                >
                  Add to Cart
                </button>
              </div>
            ))}

            {/* Sample Request Card */}
            <div className="bg-white p-8 border border-gray-200 hover:border-yellow-400 transition-colors">
              <div className="h-48 bg-gradient-to-br from-yellow-100 to-yellow-200 mb-6 flex items-center justify-center">
                <div className="text-center">
                  <Star className="h-16 w-16 text-yellow-500 mx-auto mb-2" />
                  <p className="text-yellow-700 font-semibold">Free Sample</p>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-black mb-2">The Taste of Tradition</h3>
              <p className="text-gray-600 mb-4">Curious? Let us send you a sample to experience the Vedham difference.</p>
              <p className="text-lg font-semibold text-black mb-6">Free</p>
              <button
                onClick={() => setShowSampleModal(true)}
                className="w-full bg-black hover:bg-gray-800 text-white py-3 px-6 font-semibold transition-colors"
              >
                Request Sample
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-black mb-8">Trusted by Thousands</h2>
            <div className="flex justify-center items-center space-x-8 mb-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Check className="h-8 w-8 text-green-600" />
                </div>
                <p className="font-semibold">100% Natural</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Shield className="h-8 w-8 text-blue-600" />
                </div>
                <p className="font-semibold">FSSAI Certified</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Heart className="h-8 w-8 text-orange-600" />
                </div>
                <p className="font-semibold">Made in India</p>
              </div>
            </div>
          </div>

          {/* Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-4">"The quality is exceptional. You can taste the purity in every spoonful."</p>
              <p className="font-semibold text-black">- Priya Sharma</p>
            </div>
            <div className="bg-gray-50 p-6">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-4">"Finally found authentic ghee that reminds me of my grandmother's cooking."</p>
              <p className="font-semibold text-black">- Rajesh Kumar</p>
            </div>
            <div className="bg-gray-50 p-6">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-4">"Best ghee I've ever tasted. The aroma and flavor are incredible."</p>
              <p className="font-semibold text-black">- Meera Patel</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Request Modal */}
      {showSampleModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white max-w-md w-full p-8 relative">
            <button
              onClick={() => setShowSampleModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
            
            {!sampleSubmitted ? (
              <>
                <h3 className="text-2xl font-bold text-black mb-6">Request Free Sample</h3>
                <form onSubmit={handleSampleRequest} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Full Name *"
                    value={sampleForm.name}
                    onChange={(e) => setSampleForm({...sampleForm, name: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                    required
                  />
                  <textarea
                    placeholder="Shipping Address *"
                    value={sampleForm.address}
                    onChange={(e) => setSampleForm({...sampleForm, address: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:border-transparent h-24 resize-none"
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number *"
                    value={sampleForm.phone}
                    onChange={(e) => setSampleForm({...sampleForm, phone: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email *"
                    value={sampleForm.email}
                    onChange={(e) => setSampleForm({...sampleForm, email: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full bg-yellow-400 hover:bg-yellow-500 text-black py-3 px-6 font-semibold transition-colors"
                  >
                    Request Sample
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center">
                <Check className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-black mb-4">Thank You!</h3>
                <p className="text-gray-600">Your sample is on its way. We'll contact you soon with tracking details.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default VedhamPage;