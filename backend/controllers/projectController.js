import Project from "../models/Project.js";
import Task from "../models/Task.js";

export const listProjects = async (req, res) => {
  const filter = req.user.role === "admin" ? {} : { $or: [{ members: req.user._id }, { createdBy: req.user._id }] };
  const projects = await Project.find(filter).populate("members", "name email role").populate("createdBy", "name email");
  res.json(projects);
};

export const getProject = async (req, res) => {
  const p = await Project.findById(req.params.id).populate("members", "name email role").populate("createdBy", "name email");
  if (!p) return res.status(404).json({ message: "Not found" });
  res.json(p);
};

export const createProject = async (req, res) => {
  const { title, description, members = [] } = req.body;
  if (!title) return res.status(400).json({ message: "Title required" });
  const p = await Project.create({ title, description, members, createdBy: req.user._id });
  res.status(201).json(p);
};

export const updateProject = async (req, res) => {
  const p = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!p) return res.status(404).json({ message: "Not found" });
  res.json(p);
};

export const deleteProject = async (req, res) => {
  await Task.deleteMany({ projectId: req.params.id });
  await Project.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
};

export const addMember = async (req, res) => {
  const { userId } = req.body;
  const p = await Project.findByIdAndUpdate(req.params.id, { $addToSet: { members: userId } }, { new: true });
  res.json(p);
};

export const removeMember = async (req, res) => {
  const p = await Project.findByIdAndUpdate(req.params.id, { $pull: { members: req.params.userId } }, { new: true });
  res.json(p);
};
