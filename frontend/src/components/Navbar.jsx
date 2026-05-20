import { BarChart3, History, Info, LogOut, Microscope, Upload } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { clearSession, getStoredUser } from "../services/api.js";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { to: "/analyze", label: "Analyser", icon: Upload },
  { to: "/history", label: "Historique", icon: History },
  { to: "/about", label: "Notre modèle", icon: Info }
];

export default function Navbar() {
  const navigate = useNavigate();
  const user = getStoredUser();

  function logout() {
    clearSession();
    navigate("/");
  }

  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-cyan-600 text-white">
            <Microscope size={22} />
          </span>
          <span>
            <span className="block text-base font-semibold text-slate-950">Water Quality AI</span>
            <span className="block text-xs text-slate-500">Plateforme IA microscopique</span>
          </span>
        </Link>

        <nav className="flex flex-wrap items-center gap-2">
          {user &&
            navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `focus-ring flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium ${
                      isActive ? "bg-cyan-50 text-cyan-700" : "text-slate-600 hover:bg-slate-100"
                    }`
                  }
                >
                  <Icon size={16} />
                  {item.label}
                </NavLink>
              );
            })}
          {!user ? (
            <>
              <Link className="focus-ring rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100" to="/login">
                Connexion
              </Link>
              <Link className="focus-ring rounded-lg bg-cyan-600 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-700" to="/register">
                Créer un compte
              </Link>
            </>
          ) : (
            <button onClick={logout} className="focus-ring flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">
              <LogOut size={16} />
              Sortir
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
