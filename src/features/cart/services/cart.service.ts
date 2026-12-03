import api from '@/shared/api/client';
import type { Product } from '@/features/products/types/product.types';

export interface CartItem {
  product: Product;
  quantity: number;
  pricePerUnit: number;
  subTotal: number;
}

export interface AppliedCoupon {
  _id: string;
  code: string;
  discountPercentage: number;
}

export interface Cart {
  _id: string;
  items: CartItem[];
  totalPrice: number;
  discountAmount: number;
  finalTotal: number;
  appliedCoupon: AppliedCoupon | null;
}

export interface AddToCartPayload {
  productId: string;
  quantity: number;
}

export const cartService = {
  async getCart(): Promise<Cart> {
    const response = await api.get('/cart');
    return response.data.data;
  },

  async addToCart(payload: AddToCartPayload) {
    const response = await api.post('/cart/add-to-cart', payload);
    return response.data.data;
  },

  async updateQuantity(productId: string, quantity: number): Promise<Cart> {
    const response = await api.patch(`/cart/update-cart/${productId}`, { quantity });
    return response.data.data;
  },

  async removeItem(productId: string): Promise<Cart> {
    const response = await api.delete(`/cart/remove-item/${productId}`);
    return response.data.data;
  },

  async clearCart(productIds: string[]): Promise<Cart | null> {
    let cart: Cart | null = null;
    for (const productId of productIds) {
      cart = await this.removeItem(productId);
    }
    return cart;
  }
};
