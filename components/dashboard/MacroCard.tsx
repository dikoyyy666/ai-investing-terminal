type MacroCardProps = {
  title: string;
  value: string;
  subtitle?: string;
  status?: string;
  statusColor?: "green" | "yellow" | "red" | "neutral";
};

export default function MacroCard({
  title,
  value,
  subtitle,
  status,
  statusColor = "neutral",
}: MacroCardProps) {
  const statusClass =
    statusColor === "green"
      ? "text-emerald-400"
      : statusColor === "yellow"
        ? "text-amber-400"
        : statusColor === "red"
          ? "text-red-400"
          : "text-slate-400";

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <p className="text-sm text-slate-400">
        {title}
      </p>

      <p className="mt-3 text-2xl font-bold text-white">
        {value}
      </p>

      {subtitle && (
        <p className="mt-1 text-xs text-slate-500">
          {subtitle}
        </p>
      )}

      {status && (
        <p className={`mt-3 text-sm ${statusClass}`}>
          {status}
        </p>
      )}
    </div>
  );
}