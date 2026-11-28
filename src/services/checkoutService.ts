import type {
  DemoCheckoutConfirmation,
  DemoCheckoutPayload,
  DemoCustomerDetails,
  DemoDeliveryAddress,
} from '../types';

export interface CheckoutValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export const checkoutService = {
  validateCustomerDetails(details: DemoCustomerDetails): CheckoutValidationResult {
    const errors: Record<string, string> = {};
    if (!details.fullName.trim() || details.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s()-]{8,16}$/.test(details.phone.trim())) {
      errors.phone = 'Please enter a valid demonstration contact number.';
    }
    return { valid: Object.keys(errors).length === 0, errors };
  },

  validateDeliveryAddress(address: DemoDeliveryAddress): CheckoutValidationResult {
    const errors: Record<string, string> = {};
    if (!address.addressLine1.trim()) {
      errors.addressLine1 = 'Street address is required.';
    }
    if (!address.city.trim()) {
      errors.city = 'City is required.';
    }
    if (!address.state.trim()) {
      errors.state = 'State is required.';
    }
    if (!/^\d{5,6}$/.test(address.postalCode.trim())) {
      errors.postalCode = 'Please enter a valid 6-digit PIN / postal code.';
    }
    return { valid: Object.keys(errors).length === 0, errors };
  },

  validateDemoCheckout(payload: DemoCheckoutPayload): CheckoutValidationResult {
    const c = this.validateCustomerDetails(payload.customer);
    const a = this.validateDeliveryAddress(payload.address);
    const errors = { ...c.errors, ...a.errors };
    if (payload.items.length === 0) {
      errors.items = 'Your shopping bag is empty.';
    }
    return { valid: Object.keys(errors).length === 0, errors };
  },

  /**
   * Simulates a clean frontend checkout flow.
   * NEVER processes payments, never stores card data, and never claims a real order was placed.
   */
  async createDemoCheckout(payload: DemoCheckoutPayload): Promise<DemoCheckoutConfirmation> {
    const validation = this.validateDemoCheckout(payload);
    if (!validation.valid) {
      throw new Error('Please review the highlighted fields before continuing.');
    }

    const subtotal = payload.items.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0
    );
    const estimatedShipping =
      payload.address.deliveryPreference === 'express'
        ? 450
        : payload.address.deliveryPreference === 'atelier_pickup'
          ? 0
          : subtotal >= 15000
            ? 0
            : 250;

    return {
      demoReferenceId: `DEMO-VAYRA-${Math.floor(100000 + Math.random() * 900000)}`,
      status: 'DEMO_SIMULATION_ONLY',
      bannerMessage: 'Demo Checkout — No real order has been placed.',
      customer: payload.customer,
      address: payload.address,
      items: payload.items,
      subtotal,
      estimatedShipping,
      estimatedTaxNote: 'Illustrative GST included in demonstration pricing.',
      total: subtotal + estimatedShipping,
      createdAt: new Date().toISOString(),
    };
  },
};
