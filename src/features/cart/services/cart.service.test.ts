import { afterEach, describe, expect, it, vi } from 'vitest';
import api from '@/shared/api/client';
import { cartService, type Cart } from './cart.service';

describe('cartService', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('loads and unwraps the current cart', async () => {
    const cart = { items: [], totalPrice: 0 };
    vi.spyOn(api, 'get').mockResolvedValue({ data: { data: cart } });

    await expect(cartService.getCart()).resolves.toEqual(cart);
    expect(api.get).toHaveBeenCalledWith('/cart');
  });

  it('adds a product with its requested quantity', async () => {
    const payload = { productId: 'product-1', quantity: 2 };
    vi.spyOn(api, 'post').mockResolvedValue({ data: { data: { success: true } } });

    await cartService.addToCart(payload);
    expect(api.post).toHaveBeenCalledWith('/cart/add-to-cart', payload);
  });

  it('updates a product quantity', async () => {
    const cart = { items: [], totalPrice: 12 };
    vi.spyOn(api, 'patch').mockResolvedValue({ data: { data: cart } });

    await expect(cartService.updateQuantity('product-1', 3)).resolves.toEqual(cart);
    expect(api.patch).toHaveBeenCalledWith('/cart/update-cart/product-1', { quantity: 3 });
  });

  it('removes a product from the cart', async () => {
    const cart = { items: [], totalPrice: 0 };
    vi.spyOn(api, 'delete').mockResolvedValue({ data: { data: cart } });

    await expect(cartService.removeItem('product-1')).resolves.toEqual(cart);
    expect(api.delete).toHaveBeenCalledWith('/cart/remove-item/product-1');
  });

  it('clears each cart item and returns the last updated cart', async () => {
    const intermediateCart: Cart = {
      _id: 'cart-1', items: [], totalPrice: 1, discountAmount: 0, finalTotal: 1, appliedCoupon: null
    };
    const finalCart: Cart = {
      _id: 'cart-1', items: [], totalPrice: 0, discountAmount: 0, finalTotal: 0, appliedCoupon: null
    };
    const removeItem = vi.spyOn(cartService, 'removeItem')
      .mockResolvedValueOnce(intermediateCart)
      .mockResolvedValueOnce(finalCart);

    await expect(cartService.clearCart(['product-1', 'product-2'])).resolves.toEqual(finalCart);
    expect(removeItem).toHaveBeenNthCalledWith(1, 'product-1');
    expect(removeItem).toHaveBeenNthCalledWith(2, 'product-2');
  });

  it('returns null when clearing an already empty cart', async () => {
    await expect(cartService.clearCart([])).resolves.toBeNull();
  });
});
