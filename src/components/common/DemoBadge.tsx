export function DemoBadge({ label = 'Frontend Demo' }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 border border-[#B18A55]/50 bg-[#F7F3ED] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#54202C]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#B18A55]" aria-hidden="true" />
      {label}
    </span>
  );
}
