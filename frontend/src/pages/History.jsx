import { RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import AnalysisHistory from "../components/AnalysisHistory.jsx";
import { analysisApi } from "../services/api.js";

export default function History() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const { data } = await analysisApi.history();
      setItems(data);
    } catch (err) {
      setError("Impossible de récupérer l’historique.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-semibold text-slate-950">Historique</h1>
          <p className="mt-2 text-slate-600">Les 50 dernières analyses associées à votre compte.</p>
        </div>
        <button onClick={load} className="focus-ring inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 font-semibold text-slate-700 hover:bg-slate-50">
          <RefreshCw size={16} />
          Actualiser
        </button>
      </div>
      {error && <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">{error}</div>}
      {loading ? <div className="rounded-lg bg-cyan-50 p-5 text-cyan-800">Chargement de l’historique...</div> : <AnalysisHistory items={items} />}
    </div>
  );
}
