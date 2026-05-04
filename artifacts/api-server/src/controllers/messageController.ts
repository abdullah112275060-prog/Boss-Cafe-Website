import { Request, Response } from "express";
import { db } from "@workspace/db";
import { messagesTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

export async function getAllMessages(req: Request, res: Response): Promise<void> {
  try {
    const messages = await db.select().from(messagesTable).orderBy(desc(messagesTable.createdAt));
    res.json(messages);
  } catch (err) {
    req.log.error({ err }, "Get messages error");
    res.status(500).json({ error: "Internal server error" });
  }
}

export async function createMessage(req: Request, res: Response): Promise<void> {
  const { name, email, subject, message } = req.body as {
    name?: string; email?: string; subject?: string; message?: string;
  };
  if (!name || !email || !message) {
    res.status(400).json({ error: "name, email, and message are required" });
    return;
  }
  try {
    const [created] = await db.insert(messagesTable).values({
      name,
      email,
      subject: subject ?? "",
      message,
      isRead: false,
    }).returning();
    res.status(201).json(created);
  } catch (err) {
    req.log.error({ err }, "Create message error");
    res.status(500).json({ error: "Internal server error" });
  }
}

export async function markMessageRead(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid ID" }); return; }
  try {
    const [updated] = await db.update(messagesTable).set({ isRead: true }).where(eq(messagesTable.id, id)).returning();
    if (!updated) { res.status(404).json({ error: "Message not found" }); return; }
    res.json(updated);
  } catch (err) {
    req.log.error({ err }, "Mark message read error");
    res.status(500).json({ error: "Internal server error" });
  }
}

export async function deleteMessage(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid ID" }); return; }
  try {
    const [deleted] = await db.delete(messagesTable).where(eq(messagesTable.id, id)).returning();
    if (!deleted) { res.status(404).json({ error: "Message not found" }); return; }
    res.json({ success: true });
  } catch (err) {
    req.log.error({ err }, "Delete message error");
    res.status(500).json({ error: "Internal server error" });
  }
}
