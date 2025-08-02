import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, CreditCard, User, Phone, Mail } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useOrder } from '../context/OrderContext';

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { cartItems, getTotalPrice, clearCart } = useCart();
  const { createOrder } = useOrder();
  
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    email: ''
  });
  
  const [pickupDateTime, setPickupDateTime] = useState({
    date: '',
    time: ''
  });
  
  const [paymentMethod, setPaymentMethod] = useState<'now' | 'pickup'>('pickup');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    try {
      const orderId = await createOrder({
        customerInfo,
        items: cartItems,
        pickupDateTime: `${pickupDateTime.date} ${pickupDateTime.time}`,
        paymentMethod,
        totalAmount: getTotalPrice(),
        status: paymentMethod === 'now' ? 'paid' : 'pending'
      });
      
      clearCart();
      navigate(`/order-success/${orderId}`);
    } catch (error) {
      console.error('Order creation failed:', error);
      alert('Failed to create order. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  const minDate = new Date().toISOString().split('T')[0];
  const timeSlots = Array.from({ length: 24 }, (_, i) => {
    const hour = i.toString().padStart(2, '0');
    return `${hour}:00`;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white min-h-screen">
      <h1 className="text-3xl font-bold text-black mb-8">Checkout</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Checkout Form */}
        <div className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Customer Information */}
            <div className="bg-white border border-gray-200 p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <User className="h-5 w-5 mr-2" />
                Customer Information
              </h2>
              
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Full Name *"
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-black focus:border-transparent"
                  required
                />
                
                <div className="flex items-center space-x-2">
                  <Phone className="h-5 w-5 text-gray-400" />
                  <input
                    type="tel"
                    placeholder="Phone Number *"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                    className="flex-1 px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-black focus:border-transparent"
                    required
                  />
                </div>
                
                <div className="flex items-center space-x-2">
                  <Mail className="h-5 w-5 text-gray-400" />
                  <input
                    type="email"
                    placeholder="Email Address *"
                    value={customerInfo.email}
                    onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                    className="flex-1 px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-black focus:border-transparent"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Pickup Schedule */}
            <div className="bg-white border border-gray-200 p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Pickup Schedule
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                  <input
                    type="date"
                    min={minDate}
                    value={pickupDateTime.date}
                    onChange={(e) => setPickupDateTime({...pickupDateTime, date: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-black focus:border-transparent"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
                  <select
                    value={pickupDateTime.time}
                    onChange={(e) => setPickupDateTime({...pickupDateTime, time: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-black focus:border-transparent"
                    required
                  >
                    <option value="">Select Time</option>
                    {timeSlots.map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white border border-gray-200 p-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Payment Method
              </h2>
              
              <div className="space-y-3">
                <label className="flex items-center p-4 border border-gray-300 cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="payment"
                    value="pickup"
                    checked={paymentMethod === 'pickup'}
                    onChange={(e) => setPaymentMethod(e.target.value as 'pickup')}
                    className="mr-3"
                  />
                  <div>
                    <div className="font-semibold">Pay at Pickup</div>
                    <div className="text-sm text-gray-600">Pay when you collect your order</div>
                  </div>
                </label>
                
                <label className="flex items-center p-4 border border-gray-300 cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="payment"
                    value="now"
                    checked={paymentMethod === 'now'}
                    onChange={(e) => setPaymentMethod(e.target.value as 'now')}
                    className="mr-3"
                  />
                  <div>
                    <div className="font-semibold">Pay Now</div>
                    <div className="text-sm text-gray-600">Secure online payment</div>
                  </div>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full bg-black hover:bg-gray-800 disabled:bg-gray-400 text-white py-4 font-semibold transition-colors"
            >
              {isProcessing ? 'Processing...' : `Place Order - ₹${getTotalPrice().toFixed(2)}`}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="bg-white border border-gray-200 p-6 h-fit">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
          
          <div className="space-y-3 mb-4">
            {cartItems.map(item => (
              <div key={item.id} className="flex justify-between items-center py-2">
                <div className="flex-1">
                  <div className="font-medium">{item.name}</div>
                  <div className="text-sm text-gray-600">Qty: {item.quantity}</div>
                </div>
                <div className="font-semibold">₹{(item.price * item.quantity).toFixed(2)}</div>
              </div>
            ))}
          </div>
          
          <div className="border-t pt-4">
            <div className="flex justify-between items-center text-xl font-bold">
              <span>Total:</span>
              <span className="text-black">₹{getTotalPrice().toFixed(2)}</span>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-gray-50">
            <h3 className="font-semibold text-black mb-2">Store Information</h3>
            <p className="text-sm text-gray-700">
              Clock Owl Store<br />
              Sector 36D, Chandigarh<br />
              Open 24/7
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;