import { useEffect, useState } from "react";
import api from "../services/api.js";
import TaskCard from "../components/TaskCard.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Tasks() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const load = () => api.get("/tasks").then(r => setTasks(r.data));
  useEffect(() => { load(); }, []);
  const updateStatus = async (id, status) => { await api.put(`/tasks/${id}`, { status }); load(); };
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-1">My Tasks</h1>
      <p className="text-slate-500 text-sm mb-6">All tasks assigned to you</p>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tasks.map(t => (
          <TaskCard key={t._id} task={t} onStatusChange={updateStatus}
            canEdit={user.role==="admin" || (t.assignedTo && t.assignedTo._id === user.id)} />
        ))}
        {tasks.length === 0 && <p className="text-slate-500">No tasks assigned.</p>}
      </div>
    </div>
  );
}
