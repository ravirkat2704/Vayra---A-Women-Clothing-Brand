import { Button } from '../components/common/Button';
import { useDocumentMeta } from '../utils/seo';

export function NotFoundPage() {
  useDocumentMeta('Page Not Found');
  return (
    <div className="bg-[#F7F3ED] min-h-[70vh] flex items-center justify-center px-4 py-20">
      <div className="text-center max-w-md space-y-4">
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#B18A55] font-semibold">
          404 · Page Not Found
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl text-[#242122]">
          This Look Has Moved.
        </h1>
        <p className="text-sm text-[#242122]/75">
          Return to the VAYRA homepage or explore our multi-category fashion catalog.
        </p>
        <div className="pt-2 flex justify-center gap-3">
          <Button to="/">Homepage</Button>
          <Button to="/shop" variant="outline">Browse Shop</Button>
        </div>
      </div>
    </div>
  );
}
