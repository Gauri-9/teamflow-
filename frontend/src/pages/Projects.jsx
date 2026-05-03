import { useEffect, useState } from "react";
import api from "../services/api.js";
import ProjectCard from "../components/ProjectCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Projects() {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", description: "" });
  const isAdmin = user?.role === "admin";
  const load = () => api.get("/projects").then(r => setProjects(r.data));
  useEffect(() => { load(); }, []);
  const create = async (e) => {
    e.preventDefault();
    await api.post("/projects", form);
    setForm({ title:"", description:"" }); setOpen(false); load();
  };
  const remove = async (id) => { if (confirm("Delete project?")) { await api.delete(`/projects/${id}`); load(); } };
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Projects</h1>
          <p className="text-slate-500 text-sm">All your team projects</p>
        </div>
        {isAdmin && <button className="btn-primary" onClick={()=>setOpen(!open)}>+ New project</button>}
      </div>
      {open && (
        <form onSubmit={create} className="card mb-6 grid md:grid-cols-3 gap-3">
          <input className="input" placeholder="Title" required value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/>
          <input className="input md:col-span-2" placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/>
          <button className="btn-primary md:col-span-3">Create</button>
        </form>
      )}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map(p => <ProjectCard key={p._id} project={p} onDelete={remove} isAdmin={isAdmin} />)}
        {projects.length === 0 && <p className="text-slate-500">No projects yet.</p>}
      </div>
    </div>
  );
}
