import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  return (
    <header className="h-16 bg-white/80 backdrop-blur border-b border-slate-100 px-6 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700"></div>
        <Link to="/" className="font-bold text-lg text-slate-800">TaskFlow</Link>
      </div>
      <div className="flex items-center gap-3">
        {user ? (
          <>
            <span className="text-sm text-slate-600">Hi, <b>{user.name}</b> · <span className="badge bg-brand-50 text-brand-700">{user.role}</span></span>
            <button className="btn-ghost" onClick={() => { logout(); nav("/login"); }}>Logout</button>
          </>
        ) : (
          <>
            <Link className="btn-ghost" to="/login">Login</Link>
            <Link className="btn-primary" to="/signup">Get started</Link>
          </>
        )}
      </div>
    </header>
  );
}
