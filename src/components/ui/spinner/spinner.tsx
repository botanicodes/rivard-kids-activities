export const Spinner = ({ label = 'Loading' }: { label?: string }) => (
  <div role="status" className="flex flex-col items-center gap-3 text-white">
    <span className="size-12 animate-spin rounded-full border-4 border-white/30 border-t-white" />
    <span className="text-lg font-semibold">{label}…</span>
  </div>
);
