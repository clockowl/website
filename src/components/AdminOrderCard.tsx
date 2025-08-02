import React from 'react';
import { Calendar, User, Phone, Mail, CreditCard, Package } from 'lucide-react';
import { Order } from '../types';

interface AdminOrderCardProps {
  order: Order;
}

const AdminOrderCard: React.FC<AdminOrderCardProps> = ({ order }) => {
  const isPaid = order.status === 'paid';
  
  return (
    <div className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-4 h-4 rounded-full ${isPaid ? 'bg-green-600' : 'bg-red-600'}`} />
          <div>
            <h3 className="font-semibold text-black">Order #{order.id}</h3>
            <p className="text-sm text-gray-500">
              {new Date(order.createdAt).toLocaleString()}
            </p>
          </div>
        </div>
        
        <div className="text-right">
          <div className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${
            isPaid 
              ? 'bg-green-600 text-white' 
              : 'bg-red-600 text-white'
          }`}>
            {isPaid ? 'PAID' : 'PENDING'}
          </div>
          <div className="text-lg font-bold text-black mt-1">
            ₹{order.totalAmount.toFixed(2)}
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <div className="flex items-center space-x-2 text-sm">
          <User className="h-4 w-4 text-gray-400" />
          <span className="font-medium">{order.customerInfo.name}</span>
        </div>
        
        <div className="flex items-center space-x-2 text-sm">
          <Phone className="h-4 w-4 text-gray-400" />
          <span>{order.customerInfo.phone}</span>
        </div>
        
        <div className="flex items-center space-x-2 text-sm">
          <Mail className="h-4 w-4 text-gray-400" />
          <span className="truncate">{order.customerInfo.email}</span>
        </div>
        
        <div className="flex items-center space-x-2 text-sm">
          <Calendar className="h-4 w-4 text-gray-400" />
          <span>{order.pickupDateTime}</span>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 text-sm">
          <Package className="h-4 w-4 text-gray-400" />
          <span>{order.items.length} item(s)</span>
        </div>
        
        <div className="flex items-center space-x-2 text-sm">
          <CreditCard className="h-4 w-4 text-gray-400" />
          <span>{order.paymentMethod === 'now' ? 'Paid Online' : 'Pay at Pickup'}</span>
        </div>
      </div>
      
      {/* Order Items */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <h4 className="font-medium text-black mb-2">Items:</h4>
        <div className="space-y-1">
          {order.items.map((item, index) => (
            <div key={index} className="flex justify-between text-sm">
              <span>{item.name} x{item.quantity}</span>
              <span>₹{(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminOrderCard;