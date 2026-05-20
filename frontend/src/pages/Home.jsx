import { ArrowRight, FlaskConical, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
      <section className="py-10">
        <span className="inline-flex items-center rounded-lg bg-cyan-50 px-3 py-1 text-sm font-semibold text-cyan-700 ring-1 ring-cyan-100">
          Niveau 2 : aide à la décision scientifique
        </span>
        <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">
          Système intelligent d’analyse de la qualité de l’eau à partir d’images microscopiques
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
          Une plateforme IA basée sur ResNet50 pour détecter les micro-organismes visibles,
          estimer un risque microbiologique indicatif et formuler une recommandation prudente.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link to="/register" className="focus-ring inline-flex items-center gap-2 rounded-lg bg-cyan-600 px-5 py-3 font-semibold text-white hover:bg-cyan-700">
            Commencer <ArrowRight size={18} />
          </Link>
          <Link to="/about" className="focus-ring inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50">
            Lire l’approche
          </Link>
        </div>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
        <div className="aspect-[4/3] rounded-lg bg-[radial-gradient(circle_at_30%_30%,#d9f99d,transparent_22%),radial-gradient(circle_at_70%_35%,#bae6fd,transparent_18%),radial-gradient(circle_at_55%_70%,#fecaca,transparent_16%),linear-gradient(135deg,#ecfeff,#ffffff)] p-6">
          <div className="grid h-full place-items-center rounded-lg border border-white/80 bg-white/60 backdrop-blur-sm">
            <div className="text-center">
              <FlaskConical className="mx-auto text-cyan-700" size={54} />
              <p className="mt-4 text-xl font-semibold text-slate-950">ResNet50 + règles scientifiques</p>
              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600">
                Prédiction du micro-organisme, confiance, risque indicatif, recommandation et avertissement de laboratoire.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-4 flex items-start gap-3 rounded-lg bg-amber-50 p-4 text-sm text-amber-900">
          <ShieldCheck size={18} className="mt-0.5 shrink-0" />
          La potabilité n’est jamais confirmée à 100 %. L’application indique un risque, pas un diagnostic officiel.
        </div>
      </section>
    </div>
  );
}
