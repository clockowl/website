import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Order, CartItem } from '../types';

interface CustomerInfo {
  name: string;
  phone: string;
  email: string;
}

interface CreateOrderData {
  customerInfo: CustomerInfo;
  items: CartItem[];
  pickupDateTime: string;
  paymentMethod: 'now' | 'pickup';
  totalAmount: number;
  status: 'paid' | 'pending';
}

interface OrderContextType {
  orders: Order[];
  createOrder: (orderData: CreateOrderData) => Promise<string>;
  getOrderById: (orderId: string) => Order | null;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>([]);

  const generateOrderId = () => {
    return 'CO' + Date.now().toString().slice(-8) + Math.random().toString(36).substr(2, 4).toUpperCase();
  };

  const createOrder = async (orderData: CreateOrderData): Promise<string> => {
    const orderId = generateOrderId();
    
    const newOrder: Order = {
      id: orderId,
      ...orderData,
      createdAt: new Date().toISOString()
    };

    setOrders(prev => [newOrder, ...prev]);
    
    // Simulate sending SMS/Email (in production, integrate with SMS/Email service)
    console.log('Order created:', newOrder);
    
    return orderId;
  };

  const getOrderById = (orderId: string): Order | null => {
    return orders.find(order => order.id === orderId) || null;
  };

  return (
    <OrderContext.Provider value={{
      orders,
      createOrder,
      getOrderById
    }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
};