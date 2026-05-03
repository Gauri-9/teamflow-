import User from "../models/User.js";
export const listUsers = async (_req, res) => res.json(await User.find().select("-password"));
export const me = async (req, res) => res.json(req.user);
