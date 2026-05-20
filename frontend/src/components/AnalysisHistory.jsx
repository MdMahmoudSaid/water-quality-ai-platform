import RiskBadge from "./RiskBadge.jsx";

export default function AnalysisHistory({ items = [] }) {
  if (!items.length) {
    return <div className="rounded-lg border border-slate-200 bg-white p-8 text-center text-slate-500 shadow-soft">Aucune analyse enregistrée.</div>;
  }

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-soft">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Statut</th>
              <th className="px-4 py-3">Classe</th>
              <th className="px-4 py-3">Confiance</th>
              <th className="px-4 py-3">Risque</th>
              <th className="px-4 py-3">Consommation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50">
                <td className="whitespace-nowrap px-4 py-3 text-slate-600">{new Date(item.created_at).toLocaleString("fr-FR")}</td>
                <td className="px-4 py-3"><RiskBadge status={item.status} /></td>
                <td className="px-4 py-3 font-medium text-slate-900">{item.predicted_class || "Non reconnue"}</td>
                <td className="px-4 py-3 text-slate-600">{item.confidence ?? 0}%</td>
                <td className="px-4 py-3"><RiskBadge level={item.risk_level} /></td>
                <td className="px-4 py-3 text-slate-600">{item.consumption_status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
