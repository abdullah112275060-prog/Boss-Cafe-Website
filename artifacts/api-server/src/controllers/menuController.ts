import { Request, Response } from "express";
import { db } from "@workspace/db";
import { menuItemsTable, type InsertMenuItem } from "@workspace/db";
import { eq } from "drizzle-orm";

export async function getAllItems(req: Request, res: Response): Promise<void> {
  try {
    const items = await db.select().from(menuItemsTable).orderBy(menuItemsTable.category);
    res.json(items);
  } catch (err) {
    req.log.error({ err }, "Get all menu items error");
    res.status(500).json({ error: "Internal server error" });
  }
}

export async function getItemById(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }
  try {
    const [item] = await db.select().from(menuItemsTable).where(eq(menuItemsTable.id, id)).limit(1);
    if (!item) {
      res.status(404).json({ error: "Item not found" });
      return;
    }
    res.json(item);
  } catch (err) {
    req.log.error({ err }, "Get menu item error");
    res.status(500).json({ error: "Internal server error" });
  }
}

export async function getByCategory(req: Request, res: Response): Promise<void> {
  const { category } = req.params;
  const validCategories = ["Burgers", "Drinks", "Deals", "Desserts", "Sides"];
  if (!validCategories.includes(category)) {
    res.status(400).json({ error: "Invalid category" });
    return;
  }
  try {
    const items = await db
      .select()
      .from(menuItemsTable)
      .where(eq(menuItemsTable.category, category as InsertMenuItem["category"]));
    res.json(items);
  } catch (err) {
    req.log.error({ err }, "Get by category error");
    res.status(500).json({ error: "Internal server error" });
  }
}

export async function createItem(req: Request, res: Response): Promise<void> {
  const body = req.body as Partial<InsertMenuItem>;
  if (!body.name || !body.description || !body.price || !body.category || !body.imageUrl) {
    res.status(400).json({ error: "name, description, price, category, imageUrl are required" });
    return;
  }
  try {
    const [item] = await db.insert(menuItemsTable).values({
      name: body.name,
      description: body.description,
      price: body.price,
      category: body.category,
      imageUrl: body.imageUrl,
      isAvailable: body.isAvailable ?? true,
      isSpecial: body.isSpecial ?? false,
    }).returning();
    res.status(201).json(item);
  } catch (err) {
    req.log.error({ err }, "Create menu item error");
    res.status(500).json({ error: "Internal server error" });
  }
}

export async function updateItem(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }
  const body = req.body as Partial<InsertMenuItem>;
  try {
    const [updated] = await db
      .update(menuItemsTable)
      .set({
        ...(body.name !== undefined && { name: body.name }),
        ...(body.description !== undefined && { description: body.description }),
        ...(body.price !== undefined && { price: body.price }),
        ...(body.category !== undefined && { category: body.category }),
        ...(body.imageUrl !== undefined && { imageUrl: body.imageUrl }),
        ...(body.isAvailable !== undefined && { isAvailable: body.isAvailable }),
        ...(body.isSpecial !== undefined && { isSpecial: body.isSpecial }),
      })
      .where(eq(menuItemsTable.id, id))
      .returning();
    if (!updated) {
      res.status(404).json({ error: "Item not found" });
      return;
    }
    res.json(updated);
  } catch (err) {
    req.log.error({ err }, "Update menu item error");
    res.status(500).json({ error: "Internal server error" });
  }
}

export async function deleteItem(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }
  try {
    const [deleted] = await db
      .delete(menuItemsTable)
      .where(eq(menuItemsTable.id, id))
      .returning({ id: menuItemsTable.id });
    if (!deleted) {
      res.status(404).json({ error: "Item not found" });
      return;
    }
    res.json({ message: "Item deleted" });
  } catch (err) {
    req.log.error({ err }, "Delete menu item error");
    res.status(500).json({ error: "Internal server error" });
  }
}
