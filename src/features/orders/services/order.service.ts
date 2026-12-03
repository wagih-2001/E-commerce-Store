import api from '@/shared/api/client';
import type { Order } from '../types/order.types';

export interface CreateOrderPayload {
  items: Array<{ product: string; quantity: number }>;
  shippingAddress: {
    fullName: string;
    phone: string;
    address: string;
    city: string;
  };
  couponCode?: string;
  paymentMethod: 'CASH';
}

function unwrapOrderList(value: unknown): Order[] {
  if (Array.isArray(value)) return value as Order[];
  if (value && typeof value === 'object' && 'orders' in value) {
    const orders = (value as { orders?: unknown }).orders;
    if (Array.isArray(orders)) return orders as Order[];
  }
  return [];
}

export const orderService = {
  async createOrder(payload: CreateOrderPayload): Promise<Order> {
    const response = await api.post('/order/create-order', payload);
    const order = response.data?.data as Order | undefined;
    if (!order?._id) throw new Error('Order response is empty');
    return order;
  },

  async getOrders(): Promise<Order[]> {
    const response = await api.get('/order/my-orders', { params: { page: 1, limit: 20 } });
    return unwrapOrderList(response.data?.data);
  },

  async getOrder(id: string): Promise<Order> {
    const response = await api.get(`/order/${id}`);
    const order = response.data?.data as Order | undefined;
    if (!order?._id) throw new Error('Order response is empty');
    return order;
  },

  async cancelOrder(id: string): Promise<Order> {
    const response = await api.patch(`/order/cancel/${id}`);
    const order = response.data?.data as Order | undefined;
    if (!order?._id) throw new Error('Cancelled order response is empty');
    return order;
  }
};
