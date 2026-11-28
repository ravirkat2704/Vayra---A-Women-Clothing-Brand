import type { EnquiryPayload, EnquirySubmissionResult } from '../types';

const DEMO_ENQUIRIES_KEY = 'vayra_demo_enquiries_v1';
const DEMO_NEWSLETTER_KEY = 'vayra_demo_newsletter_v1';

export const enquiryService = {
  async submitEnquiry(payload: EnquiryPayload): Promise<EnquirySubmissionResult> {
    if (!payload.name.trim() || !payload.email.trim() || !payload.message.trim()) {
      throw new Error('Please fill in your name, email address, and message.');
    }

    const record: EnquirySubmissionResult = {
      id: `ENQ-DEMO-${Date.now().toString().slice(-6)}`,
      submittedAt: new Date().toISOString(),
      isDemoMode: true,
      confirmationMessage:
        'Demo Enquiry Recorded Locally — In Stage 2 production, this connects to the VAYRA Admin Enquiry Desk & transactional email.',
    };

    try {
      const existing = JSON.parse(localStorage.getItem(DEMO_ENQUIRIES_KEY) || '[]');
      localStorage.setItem(
        DEMO_ENQUIRIES_KEY,
        JSON.stringify([{ ...payload, ...record }, ...existing].slice(0, 20))
      );
    } catch {
      // Ignore storage failures
    }

    return record;
  },

  async subscribeNewsletter(email: string): Promise<{ success: boolean; message: string }> {
    const clean = email.trim().toLowerCase();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean);
    if (!valid) {
      throw new Error('Please enter a valid email address.');
    }

    try {
      const existing = JSON.parse(localStorage.getItem(DEMO_NEWSLETTER_KEY) || '[]');
      if (!existing.includes(clean)) {
        localStorage.setItem(DEMO_NEWSLETTER_KEY, JSON.stringify([clean, ...existing]));
      }
    } catch {
      // Ignore storage failures
    }

    return {
      success: true,
      message:
        'Demo Subscription Confirmed — Your email has been saved locally for this presentation. No marketing emails will be sent.',
    };
  },
};
