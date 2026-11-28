import { useEffect, useState } from 'react';
import { Ruler, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { siteSettingsData } from '../../data/siteSettings';

export function SizeGuideModal() {
  const { isSizeGuideOpen, setSizeGuideOpen } = useStore();
  const [unit, setUnit] = useState<'INCHES' | 'CM'>('INCHES');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSizeGuideOpen) setSizeGuideOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSizeGuideOpen, setSizeGuideOpen]);

  if (!isSizeGuideOpen) return null;

  const { sizeGuideChart } = siteSettingsData;

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="VAYRA Size Guide"
    >
      <div
        className="fixed inset-0 bg-[#242122]/60 backdrop-blur-xs"
        onClick={() => setSizeGuideOpen(false)}
      />
      <div className="relative z-10 w-full max-w-2xl bg-[#FFFFFF] border border-[#DCCDBB] shadow-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#DCCDBB]">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#B18A55] font-semibold">
              <Ruler className="h-3.5 w-3.5" />
              Fit &amp; Measurement Reference
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl text-[#242122] mt-1">
              VAYRA Women’s Size Guide
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setSizeGuideOpen(false)}
            aria-label="Close size guide"
            className="p-2 text-[#242122] hover:text-[#54202C]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 bg-[#F7F3ED] border border-[#B18A55]/40 px-4 py-3 text-xs text-[#54202C]">
          {sizeGuideChart.disclaimer}
        </div>

        <div className="mt-5 flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.18em] text-[#242122]/70">
            Select Unit
          </p>
          <div className="inline-flex border border-[#DCCDBB]">
            {sizeGuideChart.units.map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setUnit(u)}
                className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] transition-colors ${
                  unit === u
                    ? 'bg-[#54202C] text-white'
                    : 'bg-white text-[#242122] hover:bg-[#F7F3ED]'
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
                <th className="py-3 pr-4">VAYRA Size</th>
                <th className="py-3 px-4">UK</th>
                <th className="py-3 px-4">Bust</th>
                <th className="py-3 px-4">Waist</th>
                <th className="py-3 pl-4">Hip</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DCCDBB]/60">
              {sizeGuideChart.rows.map((row) => (
                <tr key={row.size} className="hover:bg-[#F7F3ED]/60">
                  <td className="py-3 pr-4 font-semibold text-[#54202C]">{row.size}</td>
                  <td className="py-3 px-4 text-[#242122]/75">{row.uk}</td>
                  <td className="py-3 px-4">{unit === 'INCHES' ? row.bustIn : row.bustCm}</td>
                  <td className="py-3 px-4">{unit === 'INCHES' ? row.waistIn : row.waistCm}</td>
                  <td className="py-3 pl-4">{unit === 'INCHES' ? row.hipIn : row.hipCm}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#DCCDBB] pt-5 text-xs text-[#242122]/80">
          <div>
            <p className="font-semibold uppercase tracking-[0.14em] text-[#54202C] mb-1">Bust</p>
            <p>Measure horizontally across the fullest part of the bust with arms relaxed.</p>
          </div>
          <div>
            <p className="font-semibold uppercase tracking-[0.14em] text-[#54202C] mb-1">Natural Waist</p>
            <p>Measure around the narrowest point above the navel without pulling tight.</p>
          </div>
          <div>
            <p className="font-semibold uppercase tracking-[0.14em] text-[#54202C] mb-1">Fit Guidance</p>
            <p>Between sizes? Size up for structured blazers &amp; cholis; choose your true size for relaxed kurtas.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
