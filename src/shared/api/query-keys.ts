export const queryKeys = {
  auth: {
    all: ['auth'] as const,
    profile: () => [...queryKeys.auth.all, 'profile'] as const
  },

  products: {
    all: ['products'] as const,
    lists: () => [...queryKeys.products.all, 'list'] as const,
    list: (filters?: unknown) =>
      [...queryKeys.products.lists(), filters] as const,

    details: () => [...queryKeys.products.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.products.details(), id] as const
  },

  categories: {
    all: ['categories'] as const,
    list: () => [...queryKeys.categories.all, 'list'] as const,
    detail: (id: string) => [...queryKeys.categories.all, 'detail', id] as const
  },

  brands: {
    all: ['brands'] as const,
    list: () => [...queryKeys.brands.all, 'list'] as const,
    detail: (id: string) => [...queryKeys.brands.all, 'detail', id] as const
  },

  cart: {
    all: ['cart'] as const
  },

  reviews: {
    all: ['reviews'] as const,
    latest: () => [...queryKeys.reviews.all, 'latest'] as const,
    product: (productId: string) =>
      [...queryKeys.reviews.all, 'product', productId] as const,
    summary: (productId: string) =>
      [...queryKeys.reviews.all, 'summary', productId] as const
  },

  coupons: {
    all: ['coupons'] as const
  },

  orders: {
    all: ['orders'] as const,
    list: () => [...queryKeys.orders.all, 'list'] as const,
    detail: (id: string) => [...queryKeys.orders.all, 'detail', id] as const
  }
} as const;
