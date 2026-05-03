import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import bcrypt from "bcryptjs";
import * as schema from "../../lib/db/src/schema/index.js";

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL must be set");
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool, { schema });

const menuItems: Omit<schema.InsertMenuItem, "isAvailable" | "isSpecial">[] = [
  { name: "Classic Boss Burger", description: "Our signature beef patty with classic sauce, cheese, and fresh veggies.", price: 450, category: "Burgers", imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
  { name: "Zinger Burger", description: "Crispy fried chicken breast, spicy mayo, and lettuce.", price: 499, category: "Burgers", imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
  { name: "Double Smash", description: "Two smashed beef patties, double cheese, caramelized onions.", price: 650, category: "Burgers", imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
  { name: "BBQ Crunch", description: "Beef patty, onion rings, BBQ sauce, and cheddar cheese.", price: 520, category: "Burgers", imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
  { name: "Spicy Jalapeño", description: "Beef patty loaded with jalapeños, spicy mayo, and pepper jack.", price: 549, category: "Burgers", imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
  { name: "Tower Burger", description: "Double chicken fillet, hash brown, cheese, and mayo.", price: 699, category: "Burgers", imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
  { name: "Chicken Fillet", description: "Grilled chicken fillet with garlic mayo and fresh lettuce.", price: 420, category: "Burgers", imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },

  { name: "Boss Cola", description: "Chilled classic cola.", price: 120, category: "Drinks", imageUrl: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400" },
  { name: "Mango Shake", description: "Fresh and creamy mango shake.", price: 180, category: "Drinks", imageUrl: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400" },
  { name: "Oreo Milkshake", description: "Thick milkshake blended with Oreo cookies.", price: 220, category: "Drinks", imageUrl: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400" },
  { name: "Fresh Lemonade", description: "Minty fresh squeezed lemonade.", price: 150, category: "Drinks", imageUrl: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400" },
  { name: "Strawberry Shake", description: "Sweet and creamy strawberry delight.", price: 200, category: "Drinks", imageUrl: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400" },
  { name: "Ice Tea", description: "Refreshing peach iced tea.", price: 130, category: "Drinks", imageUrl: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400" },
  { name: "Mineral Water", description: "Chilled bottled water.", price: 60, category: "Drinks", imageUrl: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400" },

  { name: "Student Deal", description: "1 Burger, 1 Fries, 1 Drink.", price: 699, category: "Deals", imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400" },
  { name: "Family Feast", description: "4 Burgers, 4 Drinks, 2 Fries.", price: 2199, category: "Deals", imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400" },
  { name: "Boss Combo", description: "2 Burgers, 2 Drinks, 1 Fries.", price: 1299, category: "Deals", imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400" },
  { name: "Zinger Deal", description: "1 Zinger, 1 Fries, 1 Drink.", price: 799, category: "Deals", imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400" },
  { name: "Snack Box", description: "3 Sides, 1 Drink.", price: 549, category: "Deals", imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400" },
  { name: "Weekend Special", description: "2 Burgers, 1 Dessert, 2 Drinks.", price: 1499, category: "Deals", imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400" },

  { name: "Choco Lava", description: "Warm chocolate cake with a gooey center.", price: 250, category: "Desserts", imageUrl: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400" },
  { name: "Vanilla Sundae", description: "Classic vanilla soft serve with chocolate syrup.", price: 180, category: "Desserts", imageUrl: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400" },
  { name: "Brownie", description: "Rich and fudgy chocolate brownie.", price: 220, category: "Desserts", imageUrl: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400" },
  { name: "Ice Cream Cone", description: "Crispy cone with your choice of flavor.", price: 120, category: "Desserts", imageUrl: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400" },
  { name: "Cheesecake Slice", description: "New York style cheesecake with strawberry topping.", price: 280, category: "Desserts", imageUrl: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400" },
  { name: "Banana Split", description: "Classic banana split with three scoops and toppings.", price: 260, category: "Desserts", imageUrl: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400" },

  { name: "Crispy Fries", description: "Golden, crispy, and perfectly salted.", price: 150, category: "Sides", imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400" },
  { name: "Onion Rings", description: "Crispy battered onion rings.", price: 180, category: "Sides", imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400" },
  { name: "Coleslaw", description: "Fresh and creamy cabbage salad.", price: 120, category: "Sides", imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400" },
  { name: "Garlic Bread", description: "Toasted bread with garlic butter and herbs.", price: 130, category: "Sides", imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400" },
  { name: "Mozzarella Sticks", description: "Fried cheese sticks with marinara dip.", price: 220, category: "Sides", imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400" },
  { name: "Loaded Fries", description: "Fries topped with cheese, jalapeños, and chicken bits.", price: 250, category: "Sides", imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400" },
];

async function seed() {
  console.log("🌱 Seeding database...");

  // Admin user
  const existing = await db.select({ id: schema.usersTable.id }).from(schema.usersTable).limit(1);
  if (existing.length === 0) {
    const hashed = await bcrypt.hash("bosscafe123", 10);
    await db.insert(schema.usersTable).values({
      username: "admin",
      email: "admin@bosscafe.pk",
      password: hashed,
      role: "admin",
    });
    console.log("✅ Admin user created (admin / bosscafe123)");
  } else {
    console.log("ℹ️  Admin user already exists");
  }

  // Menu items
  const existingMenu = await db.select({ id: schema.menuItemsTable.id }).from(schema.menuItemsTable).limit(1);
  if (existingMenu.length === 0) {
    await db.insert(schema.menuItemsTable).values(
      menuItems.map((item) => ({ ...item, isAvailable: true, isSpecial: false }))
    );
    console.log(`✅ ${menuItems.length} menu items seeded`);
  } else {
    console.log("ℹ️  Menu items already exist");
  }

  // Restaurant info
  const existingInfo = await db.select({ id: schema.restaurantInfoTable.id }).from(schema.restaurantInfoTable).limit(1);
  if (existingInfo.length === 0) {
    await db.insert(schema.restaurantInfoTable).values({
      name: "Boss Cafe",
      tagline: "Taste the Difference",
      address: "Main Boulevard, Gulberg III, Lahore, Pakistan",
      phone: "+92 42 3571 0000",
      email: "hello@bosscafe.pk",
      openingHours: "Mon–Sun: 11:00 AM – 1:00 AM",
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      twitter: "https://twitter.com",
      isOpen: true,
      activeTheme: "classic",
    });
    console.log("✅ Restaurant info seeded");
  } else {
    console.log("ℹ️  Restaurant info already exists");
  }

  console.log("🎉 Seed complete!");
  await pool.end();
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
