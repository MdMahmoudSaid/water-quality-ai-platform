import { Loader2, Play } from "lucide-react";
import { useState } from "react";
import ChatPrompt from "../components/ChatPrompt.jsx";
import PredictionResult from "../components/PredictionResult.jsx";
import UploadCard from "../components/UploadCard.jsx";
import { analysisApi } from "../services/api.js";

export default function Analyze() {
  const [file, setFile] = useState(null);
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function analyze() {
    if (!file) {
      setError("Veuillez sélectionner une image microscopique.");
      return;
    }
    setError("");
    setLoading(true);
    setResult(null);
    try {
      const { data } = await analysisApi.predict(file, prompt);
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.detail || "Analyse impossible. Vérifiez le backend FastAPI.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-semibold text-slate-950">Analyse microscopique</h1>
          <p className="mt-2 text-slate-600">Uploader une image, poser une question optionnelle et lancer l’analyse IA.</p>
        </div>
        <button
          onClick={analyze}
          disabled={loading || !file}
          className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-600 px-5 py-3 font-semibold text-white hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? <Loader2 className="animate-spin" size={18} /> : <Play size={18} />}
          {loading ? "Analyse en cours" : "Analyser"}
        </button>
      </div>

      {error && <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div>}

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <UploadCard file={file} setFile={setFile} loading={loading} />
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
          <ChatPrompt value={prompt} onChange={setPrompt} />
          <div className="mt-4 rounded-lg bg-slate-50 p-4 text-sm leading-6 text-slate-600">
            La réponse générée est basée sur la classe prédite, la confiance du modèle et les règles scientifiques Niveau 2.
          </div>
        </div>
      </div>

      {loading && (
        <div className="rounded-lg border border-cyan-200 bg-cyan-50 p-5 text-sm font-medium text-cyan-800">
          Prétraitement ResNet50, prédiction softmax et application des règles de risque...
        </div>
      )}

      <PredictionResult result={result} />
    </div>
  );
}
