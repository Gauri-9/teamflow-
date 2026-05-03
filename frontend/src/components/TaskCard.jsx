const priorityColor = { low:"bg-emerald-100 text-emerald-700", medium:"bg-amber-100 text-amber-700", high:"bg-rose-100 text-rose-700" };
const statusColor = { todo:"bg-slate-100 text-slate-700", in_progress:"bg-blue-100 text-blue-700", completed:"bg-emerald-100 text-emerald-700" };

export default function TaskCard({ task, onStatusChange, canEdit }) {
  const overdue = new Date(task.deadline) < new Date() && task.status !== "completed";
  return (
    <div className={`card hover:-translate-y-0.5 transition ${overdue ? "ring-2 ring-rose-300" : ""}`}>
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-slate-800">{task.title}</h3>
        <span className={`badge ${priorityColor[task.priority]}`}>{task.priority}</span>
      </div>
      <p className="text-sm text-slate-500 line-clamp-2 mb-3">{task.description || "No description"}</p>
      <div className="flex justify-between items-center text-xs">
        <span className={`badge ${statusColor[task.status]}`}>{task.status.replace("_"," ")}</span>
        <span className={overdue ? "text-rose-600 font-semibold" : "text-slate-500"}>
          {overdue ? "Overdue · " : ""}{new Date(task.deadline).toLocaleDateString()}
        </span>
      </div>
      {task.assignedTo && <p className="text-xs text-slate-500 mt-2">👤 {task.assignedTo.name}</p>}
      {canEdit && (
        <select className="input mt-3 text-sm" value={task.status} onChange={(e) => onStatusChange(task._id, e.target.value)}>
          <option value="todo">To Do</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      )}
    </div>
  );
}
