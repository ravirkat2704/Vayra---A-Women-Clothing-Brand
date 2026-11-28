import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-[90] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-start gap-3 bg-[#242122] text-[#F7F3ED] border border-[#B18A55]/45 px-4 py-3.5 shadow-xl"
          role="status"
        >
          <span className="mt-0.5 shrink-0 text-[#B18A55]">
            {toast.tone === 'error' ? (
              <AlertCircle className="h-4 w-4 text-[#C8A7A0]" />
            ) : toast.tone === 'info' ? (
              <Info className="h-4 w-4" />
            ) : (
              <CheckCircle2 className="h-4 w-4" />
            )}
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium uppercase tracking-[0.14em]">{toast.title}</p>
            {toast.description && (
              <p className="text-xs text-[#DCCDBB] mt-0.5 truncate">{toast.description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-[#DCCDBB] hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
