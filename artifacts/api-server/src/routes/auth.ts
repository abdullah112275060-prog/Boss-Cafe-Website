import { Router } from "express";
import { login, register, me } from "../controllers/authController";
import { requireAuth } from "../middlewares/auth";
import { requireAdmin } from "../middlewares/admin";

const authRouter = Router();

authRouter.post("/auth/login", login);
authRouter.post("/auth/register", requireAuth, requireAdmin, register);
authRouter.get("/auth/me", requireAuth, me);

export default authRouter;
