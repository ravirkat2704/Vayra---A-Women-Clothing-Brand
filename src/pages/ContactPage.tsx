import { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Button } from '../components/common/Button';
import { siteConfig } from '../config/siteConfig';
import { enquiryService } from '../services';
import type { EnquiryPayload, EnquirySubmissionResult } from '../types';
import { useDocumentMeta } from '../utils/seo';

export function ContactPage() {
  useDocumentMeta(
    'Contact & Atelier Appointments',
    'Connect with the VAYRA demonstration atelier for styling appointments, bridal trousseaus, or retail platform inquiries.'
  );

  const [form, setForm] = useState<EnquiryPayload>({
    name: '',
    email: '',
    phone: '',
    enquiryType: 'styling',
    message: '',
    preferredContact: 'email',
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<EnquirySubmissionResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await enquiryService.submitEnquiry(form);
      setResult(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Please complete required fields.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F7F3ED] min-h-screen py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#B18A55] font-semibold">
            Concierge &amp; Retail Partnerships
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#242122] mt-2">
            Contact the Atelier.
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#242122]/75 leading-relaxed">
            All contact details below are fictional demonstration placeholders configured centrally in `siteConfig.ts`.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-5 bg-[#54202C] text-[#F7F3ED] p-7 sm:p-9 space-y-6">
            <h2 className="font-editorial text-3xl">Kala Ghoda Flagship (Demo)</h2>
            <div className="space-y-4 text-sm text-[#DCCDBB]">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#B18A55] shrink-0 mt-1" />
                <div>
                  <p className="text-white font-medium">{siteConfig.contact.addressLine1}</p>
                  <p>{siteConfig.contact.addressLine2}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#B18A55] shrink-0" />
                <span>{siteConfig.contact.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#B18A55] shrink-0" />
                <span>{siteConfig.contact.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-[#B18A55] shrink-0" />
                <span>{siteConfig.contact.businessHours}</span>
              </div>
            </div>

            <div className="pt-6 border-t border-[#B18A55]/30 text-xs text-[#DCCDBB]/80 leading-relaxed">
              Interested in adapting VAYRA for your fashion boutique or retail label? Reach out to <span className="text-white font-medium">{siteConfig.brand.developedBy}</span> for Stage 2 production deployment.
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#DCCDBB] p-7 sm:p-9">
            {result ? (
              <div className="py-10 space-y-4">
                <CheckCircle2 className="h-8 w-8 text-[#54202C]" />
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#B18A55] font-semibold">
                  {result.id}
                </p>
                <h2 className="font-editorial text-3xl text-[#242122]">Enquiry Recorded (Demo)</h2>
                <p className="text-sm text-[#242122]/80">{result.confirmationMessage}</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setResult(null);
                    setForm({ ...form, message: '' });
                  }}
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <h2 className="font-editorial text-2xl text-[#242122] mb-2">
                  Send an Enquiry
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="enq-name" className="block text-xs uppercase tracking-[0.16em] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      id="enq-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full border border-[#DCCDBB] px-3.5 py-2.5 text-sm focus:border-[#54202C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="enq-email" className="block text-xs uppercase tracking-[0.16em] mb-1.5">
                      Email *
                    </label>
                    <input
                      id="enq-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full border border-[#DCCDBB] px-3.5 py-2.5 text-sm focus:border-[#54202C] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="enq-phone" className="block text-xs uppercase tracking-[0.16em] mb-1.5">
                      Phone / WhatsApp
                    </label>
                    <input
                      id="enq-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full border border-[#DCCDBB] px-3.5 py-2.5 text-sm focus:border-[#54202C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="enq-type" className="block text-xs uppercase tracking-[0.16em] mb-1.5">
                      Enquiry Subject
                    </label>
                    <select
                      id="enq-type"
                      value={form.enquiryType}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          enquiryType: e.target.value as EnquiryPayload['enquiryType'],
                        })
                      }
                      className="w-full border border-[#DCCDBB] px-3.5 py-2.5 text-sm bg-white focus:border-[#54202C] focus:outline-none"
                    >
                      <option value="styling">Private Styling Consultation</option>
                      <option value="bridal_troussseau">Bridal &amp; Trousseau Curation</option>
                      <option value="retail_partnership">Retail / Boutique Platform Demo</option>
                      <option value="order_support">Sizing &amp; Garment Question</option>
                      <option value="press">Editorial &amp; Press</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="enq-msg" className="block text-xs uppercase tracking-[0.16em] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="enq-msg"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share your styling needs or project questions..."
                    className="w-full border border-[#DCCDBB] px-3.5 py-2.5 text-sm focus:border-[#54202C] focus:outline-none"
                  />
                </div>

                {error && (
                  <p className="text-xs text-[#54202C]" role="alert">
                    {error}
                  </p>
                )}

                <Button type="submit" disabled={submitting} size="lg">
                  {submitting ? 'Recording...' : 'Submit Demo Enquiry'}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
