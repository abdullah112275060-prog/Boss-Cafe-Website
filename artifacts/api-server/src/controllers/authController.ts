import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db } from "@workspace/db";
import { usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";

function signToken(payload: { id: number; username: string; role: string }) {
  return jwt.sign(payload, process.env.JWT_SECRET!, { expiresIn: "7d" });
}

export async function login(req: Request, res: Response): Promise<void> {
  const { username, password } = req.body as { username?: string; password?: string };
  if (!username || !password) {
    res.status(400).json({ error: "Username and password are required" });
    return;
  }
  try {
    const [user] = await db.select().from(usersTable).where(eq(usersTable.username, username)).limit(1);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }
    const token = signToken({ id: user.id, username: user.username, role: user.role });
    res.json({ token, user: { id: user.id, username: user.username, email: user.email, role: user.role } });
  } catch (err) {
    req.log.error({ err }, "Login error");
    res.status(500).json({ error: "Internal server error" });
  }
}

export async function register(req: Request, res: Response): Promise<void> {
  const { username, email, password } = req.body as { username?: string; email?: string; password?: string };
  if (!username || !email || !password) {
    res.status(400).json({ error: "Username, email, and password are required" });
    return;
  }
  try {
    const existing = await db.select({ id: usersTable.id }).from(usersTable).where(eq(usersTable.username, username)).limit(1);
    if (existing.length > 0) {
      res.status(409).json({ error: "Username already exists" });
      return;
    }
    const hashed = await bcrypt.hash(password, 10);
    const [newUser] = await db.insert(usersTable).values({ username, email, password: hashed, role: "user" }).returning();
    const token = signToken({ id: newUser.id, username: newUser.username, role: newUser.role });
    res.status(201).json({ token, user: { id: newUser.id, username: newUser.username, email: newUser.email, role: newUser.role } });
  } catch (err) {
    req.log.error({ err }, "Register error");
    res.status(500).json({ error: "Internal server error" });
  }
}

export async function me(req: Request, res: Response): Promise<void> {
  try {
    const [user] = await db.select({ id: usersTable.id, username: usersTable.username, email: usersTable.email, role: usersTable.role, createdAt: usersTable.createdAt }).from(usersTable).where(eq(usersTable.id, req.user!.id)).limit(1);
    if (!user) { res.status(404).json({ error: "User not found" }); return; }
    res.json(user);
  } catch (err) {
    req.log.error({ err }, "Me error");
    res.status(500).json({ error: "Internal server error" });
  }
}

export async function changePassword(req: Request, res: Response): Promise<void> {
  const { currentPassword, newPassword, newUsername } = req.body as {
    currentPassword?: string;
    newPassword?: string;
    newUsername?: string;
  };
  if (!currentPassword || (!newPassword && !newUsername)) {
    res.status(400).json({ error: "currentPassword and at least one of newPassword/newUsername required" });
    return;
  }
  try {
    const [user] = await db.select().from(usersTable).where(eq(usersTable.id, req.user!.id)).limit(1);
    if (!user || !(await bcrypt.compare(currentPassword, user.password))) {
      res.status(401).json({ error: "Current password is incorrect" });
      return;
    }
    const updates: Partial<{ password: string; username: string }> = {};
    if (newPassword) {
      if (newPassword.length < 6) { res.status(400).json({ error: "New password must be at least 6 characters" }); return; }
      updates.password = await bcrypt.hash(newPassword, 10);
    }
    if (newUsername) {
      if (newUsername.length < 3) { res.status(400).json({ error: "Username must be at least 3 characters" }); return; }
      const existing = await db.select({ id: usersTable.id }).from(usersTable).where(eq(usersTable.username, newUsername)).limit(1);
      if (existing.length > 0 && existing[0].id !== user.id) {
        res.status(409).json({ error: "Username already taken" }); return;
      }
      updates.username = newUsername;
    }
    const [updated] = await db.update(usersTable).set(updates).where(eq(usersTable.id, user.id)).returning({ username: usersTable.username });
    res.json({ success: true, username: updated.username });
  } catch (err) {
    req.log.error({ err }, "Change password error");
    res.status(500).json({ error: "Internal server error" });
  }
}
