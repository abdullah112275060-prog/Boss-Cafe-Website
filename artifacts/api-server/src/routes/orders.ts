import { Router } from "express";
import {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrderStatus,
  deleteOrder,
} from "../controllers/orderController";
import { requireAuth } from "../middlewares/auth";
import { requireAdmin } from "../middlewares/admin";

const ordersRouter = Router();

ordersRouter.get("/orders", requireAuth, requireAdmin, getAllOrders);
ordersRouter.get("/orders/:id", getOrderById);
ordersRouter.post("/orders", createOrder);
ordersRouter.put("/orders/:id/status", requireAuth, requireAdmin, updateOrderStatus);
ordersRouter.delete("/orders/:id", requireAuth, requireAdmin, deleteOrder);

export default ordersRouter;
