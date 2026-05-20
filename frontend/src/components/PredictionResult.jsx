import { AlertTriangle, CheckCircle2, FlaskConical, HelpCircle, ShieldAlert } from "lucide-react";
import ProbabilityChart from "./ProbabilityChart.jsx";
import RiskBadge from "./RiskBadge.jsx";

const statusMap = {
  accepted: { label: "Prédiction fiable", icon: CheckCircle2, className: "text-emerald-700 bg-emerald-50" },
  uncertain: { label: "Prédiction incertaine", icon: HelpCircle, className: "text-amber-700 bg-amber-50" },
  low_confidence: { label: "Confiance faible", icon: AlertTriangle, className: "text-orange-700 bg-orange-50" }
};

export default function PredictionResult({ result }) {
  if (!result) return null;
  const status = statusMap[result.status] || statusMap.uncertain;
  const Icon = status.icon;
  const confidence = result.confidence ?? 0;
  const scientificAnswer = result.scientific_answer || `Le modèle a détecté ${result.predicted_class || "un micro-organisme"} dans l’image microscopique fournie.`;
  const scientificAnswerWithConfidence = scientificAnswer.replace(/\.$/, "");
  const potabilityStatus = result.potability_status || result.consumption_status;
  const shortDescription = result.short_description || result.scientific_description;
  const scientificIndication = result.scientific_indication || result.water_quality_interpretation;

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className={`mb-3 inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-semibold ${status.className}`}>
            <Icon size={16} />
            {status.label}
          </div>
          <h2 className="text-2xl font-semibold text-slate-950">
            {result.predicted_class || "Image non reconnue"}
          </h2>
          <p className="mt-1 text-sm text-slate-500">{result.message}</p>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-slate-50 p-3">
            <span className="block text-slate-500">Confiance</span>
            <strong className="text-xl text-slate-950">{confidence}%</strong>
          </div>
          <div className="rounded-lg bg-slate-50 p-3">
            <span className="block text-slate-500">Risque</span>
            <RiskBadge level={result.risk_level} color={result.risk_color} />
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4">
          <div className="rounded-lg border border-cyan-100 bg-cyan-50/70 p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 className="text-base font-semibold text-slate-950">Interprétation scientifique</h3>
              <RiskBadge level={result.risk_level} color={result.risk_color} />
            </div>
            <p className="text-sm leading-6 text-slate-700">
              <strong className="text-slate-950">{scientificAnswerWithConfidence}</strong> avec une confiance de{" "}
              <strong className="text-slate-950">{confidence}%</strong>.
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-700">
              <strong>Description :</strong> {shortDescription || "Non disponible"}
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-700">
              <strong>Indication scientifique liée à l’eau :</strong>{" "}
              {scientificIndication || "Non disponible"}
            </p>
          </div>

          <InfoBlock title="Conclusion sur l’eau" value={potabilityStatus} strongLabel="Potabilité" />
          <InfoBlock title="Recommandation" value={result.recommendation} strongLabel="Action recommandée" />
          {result.user_prompt_answer && <InfoBlock title="Réponse au prompt" value={result.user_prompt_answer} />}
        </div>
        <div className="rounded-lg bg-slate-50 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-800">
            <FlaskConical size={16} />
            Probabilités par classe
          </div>
          <ProbabilityChart probabilities={result.probabilities} />
        </div>
      </div>

      <div className="mt-4 flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
        <ShieldAlert className="mt-0.5 shrink-0" size={18} />
        <p>
          <strong>Avertissement scientifique :</strong> {result.scientific_warning}
        </p>
      </div>
    </section>
  );
}

function InfoBlock({ title, value, strongLabel }) {
  return (
    <div className="rounded-lg border border-slate-200 p-4">
      <h3 className="text-sm font-semibold text-slate-950">{title}</h3>
      <p className="mt-1 whitespace-pre-line text-sm leading-6 text-slate-600">
        {strongLabel && <strong className="text-slate-900">{strongLabel} : </strong>}
        {value || "Non disponible"}
      </p>
    </div>
  );
}
