import { Link } from "react-router-dom";
export default function Landing() {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <span className="badge bg-brand-50 text-brand-700 mb-6">✨ Built for modern teams</span>
        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-tight">
          Manage projects & tasks <span className="bg-gradient-to-r from-brand-500 to-brand-700 bg-clip-text text-transparent">beautifully</span>
        </h1>
        <p className="text-lg text-slate-600 mt-6 max-w-2xl mx-auto">
          TaskFlow helps your team plan projects, assign work, and ship on time — with a clean dashboard, role-based access, and overdue tracking.
        </p>
        <div className="mt-8 flex gap-3 justify-center">
          <Link to="/signup" className="btn-primary">Start free</Link>
          <Link to="/login" className="btn-ghost">I have an account</Link>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-6 pb-24">
        {[
          ["📁","Projects","Group work into projects with members and goals."],
          ["✅","Tasks","Assign, prioritize, and track tasks to completion."],
          ["📊","Dashboards","See progress, deadlines, and overdue items at a glance."],
        ].map(([i,t,d]) => (
          <div key={t} className="card text-center">
            <div className="text-4xl mb-3">{i}</div>
            <h3 className="font-semibold text-slate-800 text-lg">{t}</h3>
            <p className="text-slate-500 text-sm mt-2">{d}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
