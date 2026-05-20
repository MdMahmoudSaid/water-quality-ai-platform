export default function RiskBadge({ level, status, color }) {
  const label = level || status || "Indéterminé";
  const normalized = `${label}`.toLowerCase();
  const colorName = `${color || ""}`.toLowerCase();
  const classes = colorName === "red" || normalized.includes("élev") || normalized.includes("rejected")
    ? "bg-red-50 text-red-700 ring-red-200"
    : colorName === "orange" || normalized.includes("moyen") || normalized.includes("uncertain")
      ? "bg-amber-50 text-amber-700 ring-amber-200"
      : colorName === "green" || normalized.includes("faible")
        ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
        : "bg-slate-100 text-slate-700 ring-slate-200";

  return (
    <span className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-semibold ring-1 ${classes}`}>
      {label}
    </span>
  );
}
