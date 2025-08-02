import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Download, MessageCircle, Mail } from 'lucide-react';
import { useOrder } from '../context/OrderContext';
import { Order } from '../types';

const OrderSuccessPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const { getOrderById } = useOrder();
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (orderId) {
      const orderData = getOrderById(orderId);
      setOrder(orderData);
    }
  }, [orderId, getOrderById]);

  const handleSendReceipt = (method: 'sms' | 'email') => {
    // Simulate sending receipt
    alert(`Receipt sent via ${method.toUpperCase()}!`);
  };

  const downloadReceipt = () => {
    if (!order) return;
    
    const receiptContent = `
CLOCK OWL STORE - RECEIPT
========================
Order ID: ${order.id}
Date: ${new Date(order.createdAt).toLocaleDateString()}
Customer: ${order.customerInfo.name}
Phone: ${order.customerInfo.phone}
Email: ${order.customerInfo.email}

ITEMS:
${order.items.map(item => `${item.name} x${item.quantity} - ₹${(item.price * item.quantity).toFixed(2)}`).join('\n')}

Pickup: ${order.pickupDateTime}
Payment: ${order.paymentMethod === 'now' ? 'Paid Online' : 'Pay at Pickup'}
Status: ${order.status.toUpperCase()}

TOTAL: ₹${order.totalAmount.toFixed(2)}

Thank you for shopping with Clock Owl!
Visit us at Sector 36D, Chandigarh
    `;
    
    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `receipt-${order.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <p className="text-gray-600">Order not found.</p>
          <Link to="/" className="text-orange-600 hover:text-orange-700 mt-4 inline-block">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-white min-h-screen">
      <div className="bg-white border border-gray-200 p-8 text-center">
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-6" />
        
        <h1 className="text-3xl font-bold text-black mb-4">Order Confirmed!</h1>
        <p className="text-gray-600 mb-8">
          Your order has been successfully placed and we're preparing it for pickup.
        </p>
        
        <div className="bg-gray-50 p-6 mb-8">
          <h2 className="text-xl font-semibold text-black mb-4">Order Details</h2>
          <div className="text-left space-y-2">
            <div className="flex justify-between">
              <span className="font-medium">Order ID:</span>
              <span className="font-mono text-black">{order.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Pickup Date & Time:</span>
              <span>{order.pickupDateTime}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Total Amount:</span>
              <span className="font-bold">₹{order.totalAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Payment Status:</span>
              <span className={`font-semibold ${order.status === 'paid' ? 'text-green-600' : 'text-black'}`}>
                {order.status === 'paid' ? 'Paid' : 'Pay at Pickup'}
              </span>
            </div>
          </div>
        </div>
        
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4">Share Receipt</h3>
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => handleSendReceipt('sms')}
              className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Send SMS</span>
            </button>
            
            <button
              onClick={() => handleSendReceipt('email')}
              className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 transition-colors"
            >
              <Mail className="h-4 w-4" />
              <span>Send Email</span>
            </button>
            
            <button
              onClick={downloadReceipt}
              className="flex items-center space-x-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 transition-colors"
            >
              <Download className="h-4 w-4" />
              <span>Download</span>
            </button>
          </div>
        </div>
        
        <div className="bg-gray-50 p-6 mb-8">
          <h3 className="font-semibold mb-2">Important Instructions</h3>
          <ul className="text-sm text-gray-600 text-left space-y-1">
            <li>• Show this Order ID at the store: <span className="font-mono font-bold">{order.id}</span></li>
            <li>• Arrive at your scheduled pickup time</li>
            <li>• Bring a valid ID for verification</li>
            <li>• Payment due at pickup if not paid online</li>
          </ul>
        </div>
        
        <div className="space-y-4">
          <Link
            to="/"
            className="block w-full bg-black hover:bg-gray-800 text-white py-3 transition-colors"
          >
            Continue Shopping
          </Link>
          
          <p className="text-sm text-gray-500">
            Need help? Contact us at Clock Owl Store, Sector 36D, Chandigarh
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;