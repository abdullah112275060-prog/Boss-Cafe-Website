import { Router } from "express";
import {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrderStatus,
} from "../controllers/orderController";
import { requireAuth } from "../middlewares/auth";
import { requireAdmin } from "../middlewares/admin";

const ordersRouter = Router();

ordersRouter.get("/orders", requireAuth, requireAdmin, getAllOrders);
ordersRouter.get("/orders/:id", requireAuth, getOrderById);
ordersRouter.post("/orders", createOrder);
ordersRouter.put("/orders/:id/status", requireAuth, requireAdmin, updateOrderStatus);

export default ordersRouter;
