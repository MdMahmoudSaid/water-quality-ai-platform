import { LogIn } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authApi, saveSession } from "../services/api.js";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await authApi.login(form);
      saveSession(data);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.detail || "Connexion impossible.");
    } finally {
      setLoading(false);
    }
  }

  return <AuthForm title="Connexion" button="Se connecter" icon={LogIn} form={form} setForm={setForm} submit={submit} error={error} loading={loading} footer={<span>Pas encore de compte ? <Link className="font-semibold text-cyan-700" to="/register">Créer un compte</Link></span>} />;
}

function AuthForm({ title, button, icon: Icon, form, setForm, submit, error, loading, footer }) {
  return (
    <div className="mx-auto max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-soft">
      <div className="mb-6 flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-lg bg-cyan-50 text-cyan-700"><Icon size={22} /></span>
        <h1 className="text-2xl font-semibold text-slate-950">{title}</h1>
      </div>
      <form onSubmit={submit} className="space-y-4">
        <input className="focus-ring w-full rounded-lg border border-slate-200 px-3 py-2.5" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <input className="focus-ring w-full rounded-lg border border-slate-200 px-3 py-2.5" type="password" placeholder="Mot de passe" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <button disabled={loading} className="focus-ring w-full rounded-lg bg-cyan-600 px-4 py-2.5 font-semibold text-white hover:bg-cyan-700 disabled:opacity-60">
          {loading ? "Veuillez patienter..." : button}
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-slate-500">{footer}</p>
    </div>
  );
}
