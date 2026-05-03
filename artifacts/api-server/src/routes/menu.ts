import { Router } from "express";
import {
  getAllItems,
  getItemById,
  getByCategory,
  createItem,
  updateItem,
  deleteItem,
} from "../controllers/menuController";
import { requireAuth } from "../middlewares/auth";
import { requireAdmin } from "../middlewares/admin";

const menuRouter = Router();

menuRouter.get("/menu", getAllItems);
menuRouter.get("/menu/category/:category", getByCategory);
menuRouter.get("/menu/:id", getItemById);
menuRouter.post("/menu", requireAuth, requireAdmin, createItem);
menuRouter.put("/menu/:id", requireAuth, requireAdmin, updateItem);
menuRouter.delete("/menu/:id", requireAuth, requireAdmin, deleteItem);

export default menuRouter;
