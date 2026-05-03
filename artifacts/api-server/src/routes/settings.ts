import { Router } from "express";
import { getSettings, updateSettings, updateTheme } from "../controllers/settingsController";
import { requireAuth } from "../middlewares/auth";
import { requireAdmin } from "../middlewares/admin";

const settingsRouter = Router();

settingsRouter.get("/settings", getSettings);
settingsRouter.put("/settings", requireAuth, requireAdmin, updateSettings);
settingsRouter.put("/settings/theme", requireAuth, requireAdmin, updateTheme);

export default settingsRouter;
