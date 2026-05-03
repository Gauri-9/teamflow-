import Task from "../models/Task.js";

export const listTasks = async (req, res) => {
  const q = {};
  if (req.query.projectId) q.projectId = req.query.projectId;
  if (req.user.role !== "admin") {
    q.$or = [{ assignedTo: req.user._id }];
  }
  const tasks = await Task.find(q).populate("assignedTo", "name email").populate("projectId", "title");
  res.json(tasks);
};

export const createTask = async (req, res) => {
  const { title, description, status, priority, assignedTo, projectId, deadline } = req.body;
  if (!title || !projectId || !deadline) return res.status(400).json({ message: "Missing fields" });
  if (new Date(deadline) <= new Date()) return res.status(400).json({ message: "Deadline must be in future" });
  const t = await Task.create({ title, description, status, priority, assignedTo, projectId, deadline });
  res.status(201).json(t);
};

export const updateTask = async (req, res) => {
  const t = await Task.findById(req.params.id);
  if (!t) return res.status(404).json({ message: "Not found" });
  // members can only update status of their own tasks
  if (req.user.role !== "admin") {
    if (String(t.assignedTo) !== String(req.user._id))
      return res.status(403).json({ message: "Forbidden" });
    if (req.body.status) t.status = req.body.status;
  } else {
    Object.assign(t, req.body);
  }
  await t.save();
  res.json(t);
};

export const deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
};
