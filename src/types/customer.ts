import type { DemoDeliveryAddress } from './order';

/** Stage 2 Future Production Customer Model */
export interface CustomerAddress extends DemoDeliveryAddress {
  id: string;
  label: string;
  isDefault: boolean;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  addresses: CustomerAddress[];
  accountStatus: 'active' | 'invited' | 'suspended';
  createdAt: string;
}

export interface EnquiryPayload {
  name: string;
  email: string;
  phone?: string;
  enquiryType: 'styling' | 'bridal_troussseau' | 'retail_partnership' | 'order_support' | 'press';
  message: string;
  preferredContact?: 'email' | 'phone' | 'whatsapp';
}

export interface EnquirySubmissionResult {
  id: string;
  submittedAt: string;
  isDemoMode: true;
  confirmationMessage: string;
}
