export default function ChatPrompt({ value, onChange }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-800">Question ou consigne</span>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={5}
        className="focus-ring w-full resize-none rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-900 shadow-sm"
        placeholder="Exemple : Dis-moi le type détecté et si l’eau peut être consommée."
      />
    </label>
  );
}
