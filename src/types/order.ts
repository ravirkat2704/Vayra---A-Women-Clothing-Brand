import type { CurrencyCode, StandardSize } from './product';

export interface CartItem {
  id: string;
  productId: string;
  variantId: string;
  sku: string;
  name: string;
  slug: string;
  image: string;
  size: StandardSize;
  colour: string;
  unitPrice: number;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  subtotal: number;
  itemCount: number;
  currency: CurrencyCode;
  updatedAt: string;
}

export interface DemoCustomerDetails {
  fullName: string;
  email: string;
  phone: string;
  stylingNote?: string;
}

export interface DemoDeliveryAddress {
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  deliveryPreference: 'standard' | 'express' | 'atelier_pickup';
}

export interface DemoCheckoutPayload {
  customer: DemoCustomerDetails;
  address: DemoDeliveryAddress;
  items: CartItem[];
}

export interface DemoCheckoutConfirmation {
  demoReferenceId: string;
  status: 'DEMO_SIMULATION_ONLY';
  bannerMessage: string;
  customer: DemoCustomerDetails;
  address: DemoDeliveryAddress;
  items: CartItem[];
  subtotal: number;
  estimatedShipping: number;
  estimatedTaxNote: string;
  total: number;
  createdAt: string;
}

/** Stage 2 Future Production Order Schema (Not active in Stage 1 Demo) */
export interface FutureOrderItem {
  id: string;
  orderId: string;
  productId: string;
  variantId: string;
  sku: string;
  productName: string;
  size: StandardSize;
  colour: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface FutureOrder {
  id: string;
  orderNumber: string;
  customerId: string;
  orderItems: FutureOrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  paymentStatus: 'pending' | 'authorized' | 'paid' | 'failed' | 'refunded';
  fulfilmentStatus: 'unfulfilled' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'returned';
  shippingAddress: DemoDeliveryAddress;
  createdAt: string;
}
