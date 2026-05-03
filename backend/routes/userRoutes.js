import { Router } from "express";
import auth from "../middleware/authMiddleware.js";
import { requireRole } from "../middleware/roleMiddleware.js";
import { listUsers, me } from "../controllers/userController.js";
const r = Router();
r.use(auth);
r.get("/me", me);
r.get("/", requireRole("admin"), listUsers);
export default r;
