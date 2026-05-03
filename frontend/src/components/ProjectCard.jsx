import { Link } from "react-router-dom";
export default function ProjectCard({ project, onDelete, isAdmin }) {
  return (
    <div className="card hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-3">
        <Link to={`/projects/${project._id}`} className="font-semibold text-lg text-slate-800 hover:text-brand-600">{project.title}</Link>
        {isAdmin && <button onClick={() => onDelete(project._id)} className="text-rose-500 hover:text-rose-700 text-sm">Delete</button>}
      </div>
      <p className="text-sm text-slate-500 line-clamp-2 mb-4">{project.description || "No description"}</p>
      <div className="flex justify-between items-center text-xs text-slate-500">
        <span>👥 {project.members?.length || 0} members</span>
        <span>By {project.createdBy?.name || "—"}</span>
      </div>
    </div>
  );
}
