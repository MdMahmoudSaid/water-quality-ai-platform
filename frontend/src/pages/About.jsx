import { BrainCircuit, Cpu, Layers, Network, ShieldCheck, Sparkles, Target, Zap, CircleDashed } from "lucide-react";

export default function About() {
  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-700">Modèle IA entraîné</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Notre modèle ResNet50 pour l’analyse microscopique
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
            Notre système utilise un modèle ResNet50 entraîné par Transfer Learning pour analyser des images microscopiques
            et identifier automatiquement les micro-organismes visibles dans l’eau.
          </p>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card icon={BrainCircuit} title="Architecture ResNet50" text="ResNet50 extrait des caractéristiques visuelles complexes telles que formes, contours, textures et structures microscopiques." />
        <Card icon={Layers} title="Transfer Learning" text="Le modèle utilise des poids pré-entraînés sur ImageNet, puis il est adapté à notre dataset de micro-organismes." />
        <Card icon={Target} title="Classification intelligente" text="Le modèle classe chaque image dans l’une des 8 classes connues et fournit un score de confiance clair." />
      </div>

      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <h2 className="text-2xl font-semibold text-slate-950">Pourquoi ResNet50 ?</h2>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Nous avons choisi ResNet50 parce qu’il est plus puissant qu’un CNN simple pour extraire des caractéristiques complexes dans les images.
          Les micro-organismes peuvent avoir des formes proches et des textures difficiles à distinguer. Grâce aux connexions résiduelles,
          ResNet50 facilite l’entraînement des réseaux profonds et permet une meilleure extraction des informations visuelles.
        </p>
      </section>

      <section className="grid gap-4 lg:grid-cols-5">
        {pipelineSteps.map((step, index) => (
          <div key={step.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700">
              <step.icon size={20} />
            </div>
            <p className="mt-4 text-sm font-semibold text-slate-900">{`Étape ${index + 1}`}</p>
            <h3 className="mt-2 text-lg font-semibold text-slate-950">{step.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
          </div>
        ))}
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-950">Classes détectées</h2>
            <p className="mt-3 text-slate-600">
              Huit types de micro-organismes sont reconnus par le modèle, avec des scores de confiance pour chaque prédiction.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {classes.map((label) => (
              <span key={label} className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">
                <CircleDashed className="mr-2 h-4 w-4 text-cyan-600" />
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-4">
        {advantages.map((item) => (
          <div key={item.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700">
              <item.icon size={18} />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-950">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
          </div>
        ))}
      </section>

      <section className="rounded-3xl border border-amber-200 bg-amber-50 p-6 text-amber-950 shadow-soft">
        <h2 className="text-xl font-semibold">Limites scientifiques</h2>
        <p className="mt-3 text-sm leading-6">
          Le modèle identifie le micro-organisme visible dans l’image, mais ne remplace pas une analyse officielle de potabilité.
          La qualité réelle de l’eau dépend aussi de paramètres physico-chimiques et microbiologiques comme le pH, la turbidité,
          les nitrates, les coliformes et E. coli.
        </p>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <h2 className="text-2xl font-semibold text-slate-950">Résumé technique</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {summaryItems.map((item) => (
            <div key={item.label} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm uppercase tracking-[0.18em] text-slate-500">{item.label}</p>
              <p className="mt-3 text-base font-semibold text-slate-950">{item.value}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Card({ icon: Icon, title, text }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700">
        <Icon size={20} />
      </div>
      <h2 className="mt-5 text-xl font-semibold text-slate-950">{title}</h2>
      <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
    </div>
  );
}

const pipelineSteps = [
  {
    title: "Upload image microscopique",
    description: "L’utilisateur envoie une image capturée par microscope vers le backend.",
    icon: Zap
  },
  {
    title: "Prétraitement 128×128 RGB",
    description: "L’image est normalisée et redimensionnée pour correspondre à l’entrée du modèle.",
    icon: Cpu
  },
  {
    title: "Extraction par ResNet50",
    description: "ResNet50 extrait des caractéristiques visuelles riches de l’image.",
    icon: BrainCircuit
  },
  {
    title: "Classification Softmax",
    description: "Le modèle prédit la classe la plus probable parmi les 8 micro-organismes.",
    icon: Layers
  },
  {
    title: "Résultat + confiance",
    description: "La prédiction est retournée avec un score de confiance et une interprétation scientifique.",
    icon: ShieldCheck
  }
];

const classes = [
  "Amoeba",
  "Euglena",
  "Hydra",
  "Paramecium",
  "Rod bacteria",
  "Spherical bacteria",
  "Spiral bacteria",
  "Yeast"
];

const advantages = [
  {
    title: "Analyse rapide",
    text: "Analyse rapidement les images microscopiques pour fournir une prédiction en quelques secondes.",
    icon: Sparkles
  },
  {
    title: "Extraction automatique",
    text: "Le modèle identifie automatiquement les caractéristiques visuelles pertinentes.",
    icon: Network
  },
  {
    title: "Multiclasses optimisé",
    text: "Conçu pour classer plusieurs types de micro-organismes avec une structure robuste.",
    icon: Target
  },
  {
    title: "Backend FastAPI",
    text: "S’intègre facilement avec FastAPI pour servir le modèle en production.",
    icon: ShieldCheck
  }
];

const summaryItems = [
  { label: "Modèle", value: "ResNet50" },
  { label: "Type", value: "Transfer Learning" },
  { label: "Entrée", value: "128×128×3 RGB" },
  { label: "Sortie", value: "8 classes" },
  { label: "Optimiseur", value: "Adam" },
  { label: "Loss", value: "Categorical Crossentropy" },
  { label: "Backend", value: "FastAPI" },
  { label: "Fichier", value: "best_resnet_model.h5" }
];
