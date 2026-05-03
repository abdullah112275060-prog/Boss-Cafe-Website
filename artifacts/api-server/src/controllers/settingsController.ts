import { Request, Response } from "express";
import { db } from "@workspace/db";
import { restaurantInfoTable } from "@workspace/db";
import { eq } from "drizzle-orm";

async function getOrCreateInfo() {
  const rows = await db.select().from(restaurantInfoTable).limit(1);
  if (rows.length > 0) return rows[0];

  const [created] = await db.insert(restaurantInfoTable).values({}).returning();
  return created;
}

export async function getSettings(req: Request, res: Response): Promise<void> {
  try {
    const info = await getOrCreateInfo();
    res.json(info);
  } catch (err) {
    req.log.error({ err }, "Get settings error");
    res.status(500).json({ error: "Internal server error" });
  }
}

export async function updateSettings(req: Request, res: Response): Promise<void> {
  const body = req.body as {
    name?: string;
    tagline?: string;
    address?: string;
    phone?: string;
    email?: string;
    openingHours?: string;
    facebook?: string;
    instagram?: string;
    twitter?: string;
    isOpen?: boolean;
  };

  try {
    const info = await getOrCreateInfo();
    const [updated] = await db
      .update(restaurantInfoTable)
      .set({
        ...(body.name !== undefined && { name: body.name }),
        ...(body.tagline !== undefined && { tagline: body.tagline }),
        ...(body.address !== undefined && { address: body.address }),
        ...(body.phone !== undefined && { phone: body.phone }),
        ...(body.email !== undefined && { email: body.email }),
        ...(body.openingHours !== undefined && { openingHours: body.openingHours }),
        ...(body.facebook !== undefined && { facebook: body.facebook }),
        ...(body.instagram !== undefined && { instagram: body.instagram }),
        ...(body.twitter !== undefined && { twitter: body.twitter }),
        ...(body.isOpen !== undefined && { isOpen: body.isOpen }),
      })
      .where(eq(restaurantInfoTable.id, info.id))
      .returning();
    res.json(updated);
  } catch (err) {
    req.log.error({ err }, "Update settings error");
    res.status(500).json({ error: "Internal server error" });
  }
}

export async function updateTheme(req: Request, res: Response): Promise<void> {
  const { activeTheme } = req.body as { activeTheme?: string };
  const validThemes = ["classic", "dark", "fresh"];
  if (!activeTheme || !validThemes.includes(activeTheme)) {
    res.status(400).json({ error: "Valid activeTheme required: classic, dark, fresh" });
    return;
  }

  try {
    const info = await getOrCreateInfo();
    const [updated] = await db
      .update(restaurantInfoTable)
      .set({ activeTheme })
      .where(eq(restaurantInfoTable.id, info.id))
      .returning();
    res.json(updated);
  } catch (err) {
    req.log.error({ err }, "Update theme error");
    res.status(500).json({ error: "Internal server error" });
  }
}
