import { pgTable, serial, text, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod";

export interface ThemeConfig {
  name: string;
  label: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
}

export const restaurantInfoTable = pgTable("restaurant_info", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().default("Boss Cafe"),
  tagline: text("tagline").notNull().default("Taste the Difference"),
  address: text("address").notNull().default("Main Boulevard, Gulberg III, Lahore, Pakistan"),
  phone: text("phone").notNull().default("+92 42 3571 0000"),
  email: text("email").notNull().default("hello@bosscafe.pk"),
  openingHours: text("opening_hours").notNull().default("Mon–Sun: 11:00 AM – 1:00 AM"),
  facebook: text("facebook").notNull().default("https://facebook.com"),
  instagram: text("instagram").notNull().default("https://instagram.com"),
  twitter: text("twitter").notNull().default("https://twitter.com"),
  isOpen: boolean("is_open").notNull().default(true),
  activeTheme: text("active_theme").notNull().default("classic"),
  themes: jsonb("themes").$type<ThemeConfig[]>().notNull().default([]),
});

export const insertRestaurantInfoSchema = createInsertSchema(restaurantInfoTable).omit({ id: true });
export const selectRestaurantInfoSchema = createSelectSchema(restaurantInfoTable);

export type RestaurantInfo = typeof restaurantInfoTable.$inferSelect;
export type InsertRestaurantInfo = z.infer<typeof insertRestaurantInfoSchema>;
