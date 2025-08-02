import React, { useState, useEffect } from 'react';
import { Shield, Eye, EyeOff, LogOut, RefreshCw } from 'lucide-react';
import { useOrder } from '../context/OrderContext';
import AdminOrderCard from '../components/AdminOrderCard';

const AdminPage: React.FC = () => {
  const { orders } = useOrder();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [authError, setAuthError] = useState('');
  const [lastAuthTime, setLastAuthTime] = useState<number | null>(null);
  const [timeUntilReauth, setTimeUntilReauth] = useState<number>(0);

  // Check if re-authentication is needed (24 hours)
  useEffect(() => {
    const checkAuthStatus = () => {
      if (lastAuthTime) {
        const now = Date.now();
        const timePassed = now - lastAuthTime;
        const twentyFourHours = 24 * 60 * 60 * 1000;
        
        if (timePassed >= twentyFourHours) {
          setIsAuthenticated(false);
          setLastAuthTime(null);
          alert('Session expired. Please authenticate again.');
        } else {
          setTimeUntilReauth(twentyFourHours - timePassed);
        }
      }
    };

    checkAuthStatus();
    const interval = setInterval(checkAuthStatus, 60000); // Check every minute
    
    return () => clearInterval(interval);
  }, [lastAuthTime]);

  // Update countdown timer
  useEffect(() => {
    if (isAuthenticated && timeUntilReauth > 0) {
      const interval = setInterval(() => {
        setTimeUntilReauth(prev => prev - 1000);
      }, 1000);
      
      return () => clearInterval(interval);
    }
  }, [isAuthenticated, timeUntilReauth]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    
    // Simple authentication (in production, use proper authentication)
    if (credentials.username === 'admin' && credentials.password === 'clockowl2024') {
      setIsAuthenticated(true);
      setLastAuthTime(Date.now());
      setCredentials({ username: '', password: '' });
    } else {
      setAuthError('Invalid credentials. Please try again.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setLastAuthTime(null);
    setCredentials({ username: '', password: '' });
  };

  const formatTime = (milliseconds: number) => {
    const hours = Math.floor(milliseconds / (1000 * 60 * 60));
    const minutes = Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white border border-gray-200 p-8">
          <div className="text-center mb-8">
            <Shield className="h-16 w-16 text-black mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-black">Admin Panel</h1>
            <p className="text-gray-600 mt-2">Clock Owl Store Management</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Username
              </label>
              <input
                type="text"
                value={credentials.username}
                onChange={(e) => setCredentials({...credentials, username: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-black focus:border-transparent"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={credentials.password}
                  onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 focus:ring-2 focus:ring-black focus:border-transparent pr-12"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>
            
            {authError && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 text-sm">
                {authError}
              </div>
            )}
            
            <button
              type="submit"
              className="w-full bg-black hover:bg-gray-800 text-white py-3 font-semibold transition-colors"
            >
              Login to Admin Panel
            </button>
          </form>
          
          <div className="mt-6 text-center text-sm text-gray-500">
            <p>Demo Credentials:</p>
            <p>Username: admin | Password: clockowl2024</p>
          </div>
        </div>
      </div>
    );
  }

  const paidOrders = orders.filter(order => order.status === 'paid');
  const unpaidOrders = orders.filter(order => order.status === 'pending');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-black">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Clock Owl Store Management</p>
        </div>
        
        <div className="flex items-center space-x-4">
          {timeUntilReauth > 0 && (
            <div className="text-sm text-gray-600">
              Session expires in: {formatTime(timeUntilReauth)}
            </div>
          )}
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
      
      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-500">Total Orders</h3>
          <p className="text-3xl font-bold text-black">{orders.length}</p>
        </div>
        <div className="bg-white border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-500">Paid Orders</h3>
          <p className="text-3xl font-bold text-green-600">{paidOrders.length}</p>
        </div>
        <div className="bg-white border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-500">Pending Payment</h3>
          <p className="text-3xl font-bold text-red-600">{unpaidOrders.length}</p>
        </div>
        <div className="bg-white border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-500">Total Revenue</h3>
          <p className="text-3xl font-bold text-black">
            ₹{paidOrders.reduce((sum, order) => sum + order.totalAmount, 0).toFixed(2)}
          </p>
        </div>
      </div>
      
      {/* Orders List */}
      <div className="bg-white border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-black">Recent Orders</h2>
            <button className="flex items-center space-x-2 text-black hover:text-gray-700">
              <RefreshCw className="h-4 w-4" />
              <span>Refresh</span>
            </button>
          </div>
        </div>
        
        {orders.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            No orders found. Orders will appear here once customers place them.
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {orders.map(order => (
              <AdminOrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPage;