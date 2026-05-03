import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Signup() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name:"", email:"", password:"", role:"member" });
  const [err, setErr] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    if (form.password.length < 6) return setErr("Password min 6 chars");
    try { await register(form); nav("/dashboard"); }
    catch (e) { setErr(e.response?.data?.message || "Signup failed"); }
  };
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
      <form onSubmit={submit} className="card w-full max-w-md">
        <h2 className="text-2xl font-bold text-slate-800 mb-1">Create your account</h2>
        <p className="text-sm text-slate-500 mb-6">Start managing your team today</p>
        {err && <p className="text-rose-600 text-sm mb-3">{err}</p>}
        <input className="input mb-3" placeholder="Full name" required value={form.name} onChange={(e)=>setForm({...form, name:e.target.value})}/>
        <input className="input mb-3" type="email" placeholder="Email" required value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})}/>
        <input className="input mb-3" type="password" placeholder="Password (min 6)" required value={form.password} onChange={(e)=>setForm({...form, password:e.target.value})}/>
        <select className="input mb-5" value={form.role} onChange={(e)=>setForm({...form, role:e.target.value})}>
          <option value="member">Member</option>
          <option value="admin">Admin</option>
        </select>
        <button className="btn-primary w-full">Create account</button>
        <p className="text-sm text-slate-500 mt-4 text-center">Have an account? <Link to="/login" className="text-brand-600 font-medium">Sign in</Link></p>
      </form>
    </div>
  );
}
