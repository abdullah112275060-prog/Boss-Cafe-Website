import { Router } from "express";
import { getAllMessages, createMessage, markMessageRead, deleteMessage } from "../controllers/messageController";
import { requireAuth } from "../middlewares/auth";
import { requireAdmin } from "../middlewares/admin";

const messagesRouter = Router();

messagesRouter.get("/messages", requireAuth, requireAdmin, getAllMessages);
messagesRouter.post("/messages", createMessage);
messagesRouter.patch("/messages/:id/read", requireAuth, requireAdmin, markMessageRead);
messagesRouter.delete("/messages/:id", requireAuth, requireAdmin, deleteMessage);

export default messagesRouter;
