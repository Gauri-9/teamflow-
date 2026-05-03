import { useEffect, useState } from "react";
import api from "../services/api.js";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";

const Stat = ({ label, value, color }) => (
  <div className="card">
    <p className="text-sm text-slate-500">{label}</p>
    <p className={`text-3xl font-bold mt-1 ${color || "text-slate-800"}`}>{value}</p>
  </div>
);

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  useEffect(() => {
    api.get("/projects").then(r => setProjects(r.data));
    api.get("/tasks").then(r => setTasks(r.data));
  }, []);
  const completed = tasks.filter(t => t.status === "completed").length;
  const pending = tasks.filter(t => t.status !== "completed").length;
  const overdue = tasks.filter(t => new Date(t.deadline) < new Date() && t.status !== "completed").length;
  const data = [
    { name: "Completed", value: completed, color: "#10b981" },
    { name: "In Progress", value: tasks.filter(t=>t.status==="in_progress").length, color: "#3b82f6" },
    { name: "To Do", value: tasks.filter(t=>t.status==="todo").length, color: "#94a3b8" },
  ];
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
        <p className="text-slate-500 text-sm">Overview of your team's work</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Stat label="Projects" value={projects.length} />
        <Stat label="Total Tasks" value={tasks.length} />
        <Stat label="Completed" value={completed} color="text-emerald-600" />
        <Stat label="Pending" value={pending} color="text-amber-600" />
        <Stat label="Overdue" value={overdue} color="text-rose-600" />
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold text-slate-800 mb-4">Task status</h3>
          <div className="h-64">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={data} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90} paddingAngle={3}>
                  {data.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
                <Tooltip /><Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card">
          <h3 className="font-semibold text-slate-800 mb-4">Upcoming deadlines</h3>
          <ul className="divide-y divide-slate-100">
            {tasks.slice(0,5).map(t => (
              <li key={t._id} className="py-2 flex justify-between text-sm">
                <span className="text-slate-700">{t.title}</span>
                <span className={new Date(t.deadline) < new Date() ? "text-rose-600 font-semibold" : "text-slate-500"}>
                  {new Date(t.deadline).toLocaleDateString()}
                </span>
              </li>
            ))}
            {tasks.length === 0 && <li className="text-sm text-slate-500 py-4">No tasks yet</li>}
          </ul>
        </div>
      </div>
    </div>
  );
}
