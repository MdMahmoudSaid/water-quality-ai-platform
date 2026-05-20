import { AlertTriangle, CheckCircle2, Clock3, Database, ShieldAlert, TrendingUp } from "lucide-react";

const cards = [
  { key: "total_analyses", label: "Analyses", icon: Database, color: "text-cyan-700 bg-cyan-50" },
  { key: "accepted", label: "Acceptées", icon: CheckCircle2, color: "text-emerald-700 bg-emerald-50" },
  { key: "uncertain", label: "Incertaines", icon: Clock3, color: "text-amber-700 bg-amber-50" },
  { key: "low_confidence", label: "Confiance faible", icon: AlertTriangle, color: "text-orange-700 bg-orange-50" },
  { key: "high_risk", label: "Risque élevé", icon: ShieldAlert, color: "text-red-700 bg-red-50" },
  { key: "medium_risk", label: "Risque moyen", icon: TrendingUp, color: "text-orange-700 bg-orange-50" }
];

export default function DashboardStats({ stats }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div key={card.key} className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">{card.label}</span>
              <span className={`grid h-10 w-10 place-items-center rounded-lg ${card.color}`}>
                <Icon size={20} />
              </span>
            </div>
            <strong className="mt-4 block text-3xl font-semibold text-slate-950">{stats?.[card.key] ?? 0}</strong>
          </div>
        );
      })}
    </div>
  );
}
