export function StatCard({
  label,
  value,
  helper,
}: {
  label: string;
  value: string;
  helper?: string;
}) {
  return (
    <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/34">
        {label}
      </p>
      <p className="mt-3 font-display text-2xl font-semibold text-white">{value}</p>
      {helper ? <p className="mt-1 text-sm text-white/48">{helper}</p> : null}
    </div>
  );
}
