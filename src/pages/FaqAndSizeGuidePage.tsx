import { useEffect, useState } from 'react';
import { ChevronDown, Ruler } from 'lucide-react';
import { siteSettingsData } from '../data/siteSettings';
import { contentService } from '../services';
import type { FAQItem } from '../types';
import { useDocumentMeta } from '../utils/seo';

export function FaqAndSizeGuidePage({ mode = 'faq' }: { mode?: 'faq' | 'size-guide' }) {
  useDocumentMeta(
    mode === 'size-guide' ? 'Size & Fit Guide' : 'Frequently Asked Questions',
    'Illustrative VAYRA size measurements, fabric care guidance, and Stage 1 demo architecture answers.'
  );

  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [openId, setOpenId] = useState<string>('faq-1');
  const [unit, setUnit] = useState<'INCHES' | 'CM'>('INCHES');

  useEffect(() => {
    contentService.getFAQs().then(setFaqs);
  }, []);

  const { sizeGuideChart } = siteSettingsData;

  return (
    <div className="bg-[#F7F3ED] min-h-screen py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-14">
        {mode === 'size-guide' ? (
          <section className="bg-white border border-[#DCCDBB] p-6 sm:p-10">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#B18A55] font-semibold">
              <Ruler className="h-4 w-4" /> Illustrative Measurement Reference
            </div>
            <h1 className="font-editorial text-4xl text-[#242122] mt-2">
              VAYRA Size &amp; Fit Guide
            </h1>
            <p className="mt-3 bg-[#F7F3ED] border border-[#B18A55]/40 p-3.5 text-xs text-[#54202C]">
              {sizeGuideChart.disclaimer}
            </p>

            <div className="mt-6 flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.18em] text-[#242122]/70">Units</span>
              <div className="inline-flex border border-[#DCCDBB]">
                {sizeGuideChart.units.map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUnit(u)}
                    className={`px-4 py-1.5 text-xs uppercase tracking-[0.16em] ${
                      unit === u ? 'bg-[#54202C] text-white' : 'bg-white text-[#242122]'
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#242122]/20 text-[11px] uppercase tracking-[0.18em] text-[#242122]/70">
                    <th className="py-3 pr-4">Size</th>
                    <th className="py-3 px-4">UK</th>
                    <th className="py-3 px-4">Bust</th>
                    <th className="py-3 px-4">Waist</th>
                    <th className="py-3 pl-4">Hip</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCCDBB]/70">
                  {sizeGuideChart.rows.map((r) => (
                    <tr key={r.size}>
                      <td className="py-3 pr-4 font-semibold text-[#54202C]">{r.size}</td>
                      <td className="py-3 px-4">{r.uk}</td>
                      <td className="py-3 px-4">{unit === 'INCHES' ? r.bustIn : r.bustCm}</td>
                      <td className="py-3 px-4">{unit === 'INCHES' ? r.waistIn : r.waistCm}</td>
                      <td className="py-3 pl-4">{unit === 'INCHES' ? r.hipIn : r.hipCm}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : (
          <section>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#B18A55] font-semibold">
              Atelier Support
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl text-[#242122] mt-2 mb-8">
              Frequently Asked Questions.
            </h1>

            <div className="space-y-3">
              {faqs.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div key={faq.id} className="bg-white border border-[#DCCDBB]">
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? '' : faq.id)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 p-5 text-left"
                    >
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.2em] text-[#B18A55] mb-1">
                          {faq.category}
                        </span>
                        <span className="font-editorial text-xl text-[#242122]">
                          {faq.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 text-[#54202C] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-sm text-[#242122]/80 leading-relaxed border-t border-[#F7F3ED]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
