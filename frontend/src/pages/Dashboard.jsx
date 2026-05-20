import { useEffect, useState } from "react";
import DashboardStats from "../components/DashboardStats.jsx";
import AnalysisHistory from "../components/AnalysisHistory.jsx";
import { analysisApi, getStoredUser } from "../services/api.js";

export default function Dashboard() {
  const user = getStoredUser();
  const [stats, setStats] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const [statsResponse, historyResponse] = await Promise.all([
          analysisApi.stats(),
          analysisApi.history()
        ]);
        setStats(statsResponse.data);
        setHistory(historyResponse.data.slice(0, 5));
      } catch (err) {
        setError("Impossible de charger les statistiques.");
      }
    }
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-slate-950">Dashboard</h1>
        <p className="mt-2 text-slate-600">Bonjour {user?.full_name || "utilisateur"}, voici le résumé des analyses.</p>
      </div>
      {error && <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">{error}</div>}
      <DashboardStats stats={stats} />
      <section>
        <h2 className="mb-3 text-xl font-semibold text-slate-950">Dernières analyses</h2>
        <AnalysisHistory items={history} />
      </section>
    </div>
  );
}
