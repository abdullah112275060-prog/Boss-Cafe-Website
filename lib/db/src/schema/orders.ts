import { pgTable, serial, text, integer, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod";

export interface OrderItem {
  menuItemId: number;
  name: string;
  quantity: number;
  price: number;
}

export const ordersTable = pgTable("orders", {
  id: serial("id").primaryKey(),
  orderId: text("order_id").notNull().unique(),
  customerName: text("customer_name").notNull(),
  customerPhone: text("customer_phone").notNull().default(""),
  customerEmail: text("customer_email").notNull().default(""),
  customerWhatsapp: text("customer_whatsapp").notNull().default(""),
  deliveryAddress: text("delivery_address").notNull().default(""),
  orderType: text("order_type", { enum: ["delivery", "dine-in"] }).notNull().default("delivery"),
  items: jsonb("items").$type<OrderItem[]>().notNull(),
  totalAmount: integer("total_amount").notNull(),
  status: text("status", { enum: ["pending", "preparing", "ready", "delivered"] }).notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertOrderSchema = createInsertSchema(ordersTable).omit({ id: true, createdAt: true });
export const selectOrderSchema = createSelectSchema(ordersTable);

export type Order = typeof ordersTable.$inferSelect;
export type InsertOrder = z.infer<typeof insertOrderSchema>;
