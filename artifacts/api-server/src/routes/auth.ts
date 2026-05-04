import { Router } from "express";
import { login, register, me, changePassword } from "../controllers/authController";
import { requireAuth } from "../middlewares/auth";
import { requireAdmin } from "../middlewares/admin";

const authRouter = Router();

authRouter.post("/auth/login", login);
authRouter.post("/auth/register", requireAuth, requireAdmin, register);
authRouter.get("/auth/me", requireAuth, me);
authRouter.put("/auth/change-password", requireAuth, requireAdmin, changePassword);

export default authRouter;
