export interface OrderItem {
  _id?: string;
  product?: string;
  name?: string;
  image?: { secure_url: string; public_id?: string };
  quantity?: number;
  price?: number;
  subtotal?: number;
}

export interface Order {
  _id: string;
  orderNumber?: string;
  createdAt?: string;
  orderStatus?: string;
  paymentStatus?: string;
  paymentMethod?: string;
  subtotal?: number;
  shippingCost?: number;
  discount?: number;
  total?: number;
  items?: OrderItem[];
  shippingAddress?: {
    address?: string;
    city?: string;
    phone?: string;
    postalCode?: string;
  };
}
