import bcrypt from "bcryptjs";
import { db } from "@workspace/db";
import {
  usersTable,
  menuItemsTable,
  restaurantInfoTable,
} from "@workspace/db";
import { logger } from "./lib/logger";

const MENU_ITEMS = [
  { name: "Classic Boss Burger", description: "Our signature beef patty with classic sauce, cheese, and fresh veggies.", price: 450, category: "Burgers" as const, imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
  { name: "Zinger Burger", description: "Crispy fried chicken breast, spicy mayo, and lettuce.", price: 499, category: "Burgers" as const, imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
  { name: "Double Smash", description: "Two smashed beef patties, double cheese, caramelized onions.", price: 650, category: "Burgers" as const, imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
  { name: "BBQ Crunch", description: "Beef patty, onion rings, BBQ sauce, and cheddar cheese.", price: 520, category: "Burgers" as const, imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
  { name: "Spicy Jalapeño", description: "Beef patty loaded with jalapeños, spicy mayo, and pepper jack.", price: 549, category: "Burgers" as const, imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
  { name: "Tower Burger", description: "Double chicken fillet, hash brown, cheese, and mayo.", price: 699, category: "Burgers" as const, imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
  { name: "Chicken Fillet", description: "Grilled chicken fillet with garlic mayo and fresh lettuce.", price: 420, category: "Burgers" as const, imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
  { name: "Boss Cola", description: "Chilled classic cola.", price: 120, category: "Drinks" as const, imageUrl: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400" },
  { name: "Mango Shake", description: "Fresh and creamy mango shake.", price: 180, category: "Drinks" as const, imageUrl: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400" },
  { name: "Oreo Milkshake", description: "Thick milkshake blended with Oreo cookies.", price: 220, category: "Drinks" as const, imageUrl: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400" },
  { name: "Fresh Lemonade", description: "Minty fresh squeezed lemonade.", price: 150, category: "Drinks" as const, imageUrl: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400" },
  { name: "Strawberry Shake", description: "Sweet and creamy strawberry delight.", price: 200, category: "Drinks" as const, imageUrl: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400" },
  { name: "Ice Tea", description: "Refreshing peach iced tea.", price: 130, category: "Drinks" as const, imageUrl: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400" },
  { name: "Mineral Water", description: "Chilled bottled water.", price: 60, category: "Drinks" as const, imageUrl: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400" },
  { name: "Student Deal", description: "1 Burger, 1 Fries, 1 Drink.", price: 699, category: "Deals" as const, imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400" },
  { name: "Family Feast", description: "4 Burgers, 4 Drinks, 2 Fries.", price: 2199, category: "Deals" as const, imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400" },
  { name: "Boss Combo", description: "2 Burgers, 2 Drinks, 1 Fries.", price: 1299, category: "Deals" as const, imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400" },
  { name: "Zinger Deal", description: "1 Zinger, 1 Fries, 1 Drink.", price: 799, category: "Deals" as const, imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400" },
  { name: "Snack Box", description: "3 Sides, 1 Drink.", price: 549, category: "Deals" as const, imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400" },
  { name: "Weekend Special", description: "2 Burgers, 1 Dessert, 2 Drinks.", price: 1499, category: "Deals" as const, imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400" },
  { name: "Choco Lava", description: "Warm chocolate cake with a gooey center.", price: 250, category: "Desserts" as const, imageUrl: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400" },
  { name: "Vanilla Sundae", description: "Classic vanilla soft serve with chocolate syrup.", price: 180, category: "Desserts" as const, imageUrl: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400" },
  { name: "Brownie", description: "Rich and fudgy chocolate brownie.", price: 220, category: "Desserts" as const, imageUrl: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400" },
  { name: "Ice Cream Cone", description: "Crispy cone with your choice of flavor.", price: 120, category: "Desserts" as const, imageUrl: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400" },
  { name: "Cheesecake Slice", description: "New York style cheesecake with strawberry topping.", price: 280, category: "Desserts" as const, imageUrl: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400" },
  { name: "Banana Split", description: "Classic banana split with three scoops and toppings.", price: 260, category: "Desserts" as const, imageUrl: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400" },
  { name: "Crispy Fries", description: "Golden, crispy, and perfectly salted.", price: 150, category: "Sides" as const, imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400" },
  { name: "Onion Rings", description: "Crispy battered onion rings.", price: 180, category: "Sides" as const, imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400" },
  { name: "Coleslaw", description: "Fresh and creamy cabbage salad.", price: 120, category: "Sides" as const, imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400" },
  { name: "Garlic Bread", description: "Toasted bread with garlic butter and herbs.", price: 130, category: "Sides" as const, imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400" },
  { name: "Mozzarella Sticks", description: "Fried cheese sticks with marinara dip.", price: 220, category: "Sides" as const, imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400" },
  { name: "Loaded Fries", description: "Fries topped with cheese, jalapeños, and chicken bits.", price: 250, category: "Sides" as const, imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400" },
];

export async function autoSeed(): Promise<void> {
  try {
    const [existingUser] = await db
      .select({ id: usersTable.id })
      .from(usersTable)
      .limit(1);

    if (existingUser) {
      logger.debug("Database already seeded — skipping auto-seed");
      return;
    }

    logger.info("Fresh database detected — running auto-seed...");

    const hashed = await bcrypt.hash("bosscafe123", 10);
    await db.insert(usersTable).values({
      username: "admin",
      email: "admin@bosscafe.pk",
      password: hashed,
      role: "admin",
    });

    await db.insert(menuItemsTable).values(
      MENU_ITEMS.map((item) => ({ ...item, isAvailable: true, isSpecial: false }))
    );

    await db.insert(restaurantInfoTable).values({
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

    logger.info(
      { items: MENU_ITEMS.length },
      "Auto-seed complete — admin user, menu items, and restaurant info created"
    );
  } catch (err) {
    logger.error({ err }, "Auto-seed failed — server will continue without seed data");
  }
}
