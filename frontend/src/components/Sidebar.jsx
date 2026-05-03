import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Item = ({ to, label, icon }) => (
  <NavLink to={to} end className={({isActive}) =>
    `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition ${
      isActive ? "bg-brand-600 text-white shadow-soft" : "text-slate-600 hover:bg-slate-100"
    }`}>
    <span className="text-base">{icon}</span>{label}
  </NavLink>
);

export default function Sidebar() {
  const { user } = useAuth();
  return (
    <aside className="w-60 shrink-0 bg-white border-r border-slate-100 p-4 hidden md:flex flex-col gap-1">
      <Item to="/dashboard" label="Dashboard" icon="📊" />
      <Item to="/projects" label="Projects" icon="📁" />
      <Item to="/tasks" label="Tasks" icon="✅" />
      <div className="mt-auto p-3 rounded-xl bg-gradient-to-br from-brand-50 to-white border border-brand-100">
        <p className="text-xs text-slate-500">Logged in as</p>
        <p className="font-semibold text-slate-800">{user?.name}</p>
        <p className="text-xs text-brand-700 capitalize">{user?.role}</p>
      </div>
    </aside>
  );
}
