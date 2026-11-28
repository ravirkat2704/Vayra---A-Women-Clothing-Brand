import { Link, useParams } from 'react-router-dom';
import { siteSettingsData } from '../data/siteSettings';
import { useDocumentMeta } from '../utils/seo';

const POLICIES: Record<string, { title: string; sections: { heading: string; body: string }[] }> = {
  shipping: {
    title: 'Shipping & Dispatch Policy (Sample)',
    sections: [
      {
        heading: '1. Dispatch Timelines (Illustrative)',
        body: 'In a live Stage 2 deployment, ready-to-ship silhouettes dispatch within 2–3 business days, while made-to-order artisanal ensembles carry garment-specific lead times.',
      },
      {
        heading: '2. Courier Integration',
        body: 'Stage 2 integrates server-side shipping provider APIs for automated airway bill generation, real-time tracking, and serviceable PIN code checks.',
      },
    ],
  },
  returns: {
    title: 'Return & Exchange Policy (Sample)',
    sections: [
      {
        heading: '1. Eligibility Window',
        body: 'Sample clause: Unworn garments with original atelier tags and security ribbons may be exchanged within 14 days of delivery, subject to client boutique approval.',
      },
      {
        heading: '2. Bespoke & Altered Pieces',
        body: 'Custom-sized bridal or altered garments are typically non-returnable unless a manufacturing defect is verified.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy (Sample)',
    sections: [
      {
        heading: '1. Demonstration Local Storage',
        body: 'This Stage 1 frontend demo stores only your demonstration shopping bag, wishlist IDs, recent searches, and demo enquiries inside your browser’s localStorage. No server transmits or sells personal data.',
      },
      {
        heading: '2. Stage 2 Data Governance',
        body: 'Production deployment requires client-approved privacy notices covering customer accounts, encrypted session cookies, transactional emails, and payment gateway compliance.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions (Sample)',
    sections: [
      {
        heading: '1. Demonstration Scope',
        body: 'VAYRA is a fictional women’s fashion brand created by ShristiCodex to demonstrate multi-category luxury e-commerce design and architecture. Prices, SKUs, and stock levels are illustrative.',
      },
      {
        heading: '2. Client Approval Prior to Production',
        body: 'All legal terms, tax schedules, and refund clauses must be reviewed by the client’s legal counsel before activating Stage 2 live commerce.',
      },
    ],
  },
};

export function PolicyPage() {
  const { type = 'shipping' } = useParams<{ type: string }>();
  const policy = POLICIES[type] ?? POLICIES.shipping;

  useDocumentMeta(policy.title, siteSettingsData.samplePolicies.notice);

  return (
    <div className="bg-[#F7F3ED] min-h-screen py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 bg-white border border-[#DCCDBB] p-7 sm:p-10">
        <div className="bg-[#54202C]/10 border border-[#54202C]/30 p-4 text-xs text-[#54202C] mb-6">
          {siteSettingsData.samplePolicies.notice}
        </div>
        <h1 className="font-editorial text-3xl sm:text-4xl text-[#242122] mb-6">
          {policy.title}
        </h1>
        <div className="space-y-6">
          {policy.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="font-editorial text-xl text-[#54202C] mb-1.5">{s.heading}</h2>
              <p className="text-sm text-[#242122]/80 leading-relaxed">{s.body}</p>
            </section>
          ))}
        </div>
        <div className="mt-8 pt-6 border-t border-[#DCCDBB] flex flex-wrap gap-4 text-xs uppercase tracking-[0.16em] text-[#54202C]">
          <Link to="/policies/shipping" className="hover:underline">Shipping</Link>
          <Link to="/policies/returns" className="hover:underline">Returns</Link>
          <Link to="/policies/privacy" className="hover:underline">Privacy</Link>
          <Link to="/policies/terms" className="hover:underline">Terms</Link>
        </div>
      </div>
    </div>
  );
}
