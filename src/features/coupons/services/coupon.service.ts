import api from '@/shared/api/client';

export const couponService = {
  async apply(code: string) {
    const response = await api.post('/coupon/apply-coupon', { code });
    return response.data?.data;
  },
  async remove() {
    const response = await api.delete('/coupon/remove-coupon');
    return response.data?.data;
  }
};
