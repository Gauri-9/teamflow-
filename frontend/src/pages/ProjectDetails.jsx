import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api.js";
import TaskCard from "../components/TaskCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProjectDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ title:"", description:"", priority:"medium", assignedTo:"", deadline:"" });
  const isAdmin = user?.role === "admin";
  const load = async () => {
    const p = await api.get(`/projects/${id}`); setProject(p.data);
    const t = await api.get(`/tasks?projectId=${id}`); setTasks(t.data);
    if (isAdmin) { const u = await api.get("/users"); setUsers(u.data); }
  };
  useEffect(() => { load(); }, [id]);
  const createTask = async (e) => {
    e.preventDefault();
    await api.post("/tasks", { ...form, projectId: id });
    setForm({ title:"", description:"", priority:"medium", assignedTo:"", deadline:"" });
    load();
  };
  const updateStatus = async (taskId, status) => { await api.put(`/tasks/${taskId}`, { status }); load(); };
  const addMember = async (userId) => { await api.post(`/projects/${id}/members`, { userId }); load(); };
  const removeMember = async (userId) => { await api.delete(`/projects/${id}/members/${userId}`); load(); };

  if (!project) return <p>Loading…</p>;
  const cols = ["todo","in_progress","completed"];
  const labels = { todo:"To Do", in_progress:"In Progress", completed:"Completed" };

  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-2xl font-bold text-slate-800">{project.title}</h1>
        <p className="text-slate-500 mt-1">{project.description}</p>
        <div className="mt-4">
          <h3 className="font-semibold text-slate-700 text-sm mb-2">Members ({project.members.length})</h3>
          <div className="flex flex-wrap gap-2">
            {project.members.map(m => (
              <span key={m._id} className="badge bg-slate-100 text-slate-700">
                {m.name}
                {isAdmin && <button onClick={()=>removeMember(m._id)} className="ml-2 text-rose-500">×</button>}
              </span>
            ))}
          </div>
          {isAdmin && (
            <select className="input mt-3 max-w-xs" onChange={(e)=>e.target.value && addMember(e.target.value)} value="">
              <option value="">+ Add member…</option>
              {users.filter(u => !project.members.find(m=>m._id===u._id)).map(u =>
                <option key={u._id} value={u._id}>{u.name} ({u.email})</option>
              )}
            </select>
          )}
        </div>
      </div>

      {isAdmin && (
        <form onSubmit={createTask} className="card grid md:grid-cols-6 gap-3">
          <input className="input md:col-span-2" placeholder="Task title" required value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/>
          <input className="input md:col-span-2" placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/>
          <select className="input" value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}>
            <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
          </select>
          <input className="input" type="date" required value={form.deadline} onChange={e=>setForm({...form,deadline:e.target.value})}/>
          <select className="input md:col-span-2" value={form.assignedTo} onChange={e=>setForm({...form,assignedTo:e.target.value})}>
            <option value="">Assign to…</option>
            {project.members.map(m => <option key={m._id} value={m._id}>{m.name}</option>)}
          </select>
          <button className="btn-primary md:col-span-4">+ Add task</button>
        </form>
      )}

      <div className="grid md:grid-cols-3 gap-4">
        {cols.map(col => (
          <div key={col} className="bg-slate-100/60 rounded-2xl p-3 min-h-[200px]">
            <h3 className="font-semibold text-slate-700 mb-3 px-1">{labels[col]} · {tasks.filter(t=>t.status===col).length}</h3>
            <div className="space-y-3">
              {tasks.filter(t=>t.status===col).map(t => (
                <TaskCard key={t._id} task={t} onStatusChange={updateStatus}
                  canEdit={isAdmin || (t.assignedTo && t.assignedTo._id === user.id)} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
