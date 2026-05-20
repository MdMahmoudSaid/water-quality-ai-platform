import { ImagePlus, Loader2, UploadCloud, X } from "lucide-react";
import { useRef, useState } from "react";

const MAX_SIZE = 5 * 1024 * 1024;
const ACCEPTED = ["image/jpeg", "image/png"];

export default function UploadCard({ file, setFile, loading }) {
  const inputRef = useRef(null);
  const [error, setError] = useState("");
  const preview = file ? URL.createObjectURL(file) : null;

  function selectFile(nextFile) {
    setError("");
    if (!nextFile) return;
    if (!ACCEPTED.includes(nextFile.type)) {
      setError("Format non accepté. Utilisez JPG, JPEG ou PNG.");
      return;
    }
    if (nextFile.size > MAX_SIZE) {
      setError("Image trop volumineuse. La limite est 5 MB.");
      return;
    }
    setFile(nextFile);
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
      <div
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          selectFile(event.dataTransfer.files?.[0]);
        }}
        className="grid min-h-[280px] place-items-center rounded-lg border-2 border-dashed border-cyan-200 bg-cyan-50/50 p-4 text-center"
      >
        {preview ? (
          <div className="w-full">
            <img src={preview} alt="Prévisualisation microscopique" className="mx-auto aspect-video max-h-72 w-full rounded-lg object-contain" />
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <button type="button" onClick={() => inputRef.current?.click()} className="focus-ring inline-flex items-center gap-2 rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-700">
                <ImagePlus size={16} />
                Remplacer
              </button>
              <button type="button" onClick={() => setFile(null)} className="focus-ring inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                <X size={16} />
                Retirer
              </button>
            </div>
          </div>
        ) : (
          <button type="button" onClick={() => inputRef.current?.click()} className="focus-ring flex flex-col items-center gap-3 rounded-lg p-6 text-slate-700">
            <span className="grid h-14 w-14 place-items-center rounded-lg bg-white text-cyan-700 shadow-sm">
              {loading ? <Loader2 className="animate-spin" size={26} /> : <UploadCloud size={28} />}
            </span>
            <span className="text-base font-semibold">Déposer une image microscopique</span>
            <span className="text-sm text-slate-500">JPG, JPEG ou PNG, maximum 5 MB</span>
          </button>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png"
        className="hidden"
        onChange={(event) => selectFile(event.target.files?.[0])}
      />
      {error && <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
    </div>
  );
}
