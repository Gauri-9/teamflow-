import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try { await login(form.email, form.password); nav("/dashboard"); }
    catch (e) { setErr(e.response?.data?.message || "Login failed"); }
  };
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
      <form onSubmit={submit} className="card w-full max-w-md">
        <h2 className="text-2xl font-bold text-slate-800 mb-1">Welcome back</h2>
        <p className="text-sm text-slate-500 mb-6">Sign in to your TaskFlow account</p>
        {err && <p className="text-rose-600 text-sm mb-3">{err}</p>}
        <label className="text-sm font-medium text-slate-700">Email</label>
        <input className="input mt-1 mb-3" type="email" required value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})}/>
        <label className="text-sm font-medium text-slate-700">Password</label>
        <input className="input mt-1 mb-5" type="password" required value={form.password} onChange={(e)=>setForm({...form, password:e.target.value})}/>
        <button className="btn-primary w-full">Sign in</button>
        <p className="text-sm text-slate-500 mt-4 text-center">No account? <Link to="/signup" className="text-brand-600 font-medium">Sign up</Link></p>
      </form>
    </div>
  );
}
