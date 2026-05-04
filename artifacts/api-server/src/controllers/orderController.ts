import { Request, Response } from "express";
import { db } from "@workspace/db";
import { ordersTable, type InsertOrder, type OrderItem } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

function generateOrderId(): string {
  return `ORD-${Date.now().toString(36).toUpperCase()}`;
}

export async function getAllOrders(req: Request, res: Response): Promise<void> {
  try {
    const orders = await db.select().from(ordersTable).orderBy(desc(ordersTable.createdAt));
    res.json(orders);
  } catch (err) {
    req.log.error({ err }, "Get all orders error");
    res.status(500).json({ error: "Internal server error" });
  }
}

export async function getOrderById(req: Request, res: Response): Promise<void> {
  const { id } = req.params;
  try {
    // Support lookup by orderId string (e.g. ORD-ABC123) or numeric DB id
    const numId = Number(id);
    const orders = await db.select().from(ordersTable);
    const order = orders.find((o) =>
      (!isNaN(numId) && o.id === numId) || o.orderId === id
    );
    if (!order) {
      res.status(404).json({ error: "Order not found" });
      return;
    }
    res.json(order);
  } catch (err) {
    req.log.error({ err }, "Get order error");
    res.status(500).json({ error: "Internal server error" });
  }
}

export async function createOrder(req: Request, res: Response): Promise<void> {
  const body = req.body as {
    customerName?: string;
    customerPhone?: string;
    customerEmail?: string;
    customerWhatsapp?: string;
    deliveryAddress?: string;
    orderType?: string;
    items?: OrderItem[];
    totalAmount?: number;
  };

  if (!body.customerName || !body.items || body.items.length === 0 || !body.totalAmount) {
    res.status(400).json({ error: "customerName, items, and totalAmount are required" });
    return;
  }

  try {
    const [order] = await db.insert(ordersTable).values({
      orderId: generateOrderId(),
      customerName: body.customerName,
      customerPhone: body.customerPhone ?? "",
      customerEmail: body.customerEmail ?? "",
      customerWhatsapp: body.customerWhatsapp ?? "",
      deliveryAddress: body.deliveryAddress ?? "",
      orderType: (body.orderType === "dine-in" ? "dine-in" : "delivery") as "delivery" | "dine-in",
      items: body.items,
      totalAmount: body.totalAmount,
      status: "pending",
    } satisfies InsertOrder).returning();
    res.status(201).json({ orderId: order.orderId, id: order.id, ...order });
  } catch (err) {
    req.log.error({ err }, "Create order error");
    res.status(500).json({ error: "Internal server error" });
  }
}

export async function updateOrderStatus(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }
  const { status } = req.body as { status?: string };
  const valid = ["pending", "preparing", "ready", "delivered"];
  if (!status || !valid.includes(status)) {
    res.status(400).json({ error: "Valid status required: pending, preparing, ready, delivered" });
    return;
  }
  try {
    const [updated] = await db
      .update(ordersTable)
      .set({ status: status as InsertOrder["status"] })
      .where(eq(ordersTable.id, id))
      .returning();
    if (!updated) {
      res.status(404).json({ error: "Order not found" });
      return;
    }
    res.json(updated);
  } catch (err) {
    req.log.error({ err }, "Update order status error");
    res.status(500).json({ error: "Internal server error" });
  }
}

export async function deleteOrder(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }
  try {
    const [deleted] = await db.delete(ordersTable).where(eq(ordersTable.id, id)).returning();
    if (!deleted) {
      res.status(404).json({ error: "Order not found" });
      return;
    }
    res.json({ success: true });
  } catch (err) {
    req.log.error({ err }, "Delete order error");
    res.status(500).json({ error: "Internal server error" });
  }
}
