export default function Loader({ label = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-ink-muted">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-border border-t-brand" />
      <span className="mt-3 text-sm">{label}</span>
    </div>
  );
}