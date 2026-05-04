export type Category = "Burgers" | "Drinks" | "Deals" | "Desserts" | "Sides";

export interface MenuItem {
  id: string | number;
  category: Category;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

export const menuData: MenuItem[] = [
  { id: "b1", category: "Burgers", name: "Classic Boss Burger", description: "Our signature beef patty with classic sauce, cheese, and fresh veggies.", price: 450, imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
  { id: "b2", category: "Burgers", name: "Zinger Burger", description: "Crispy fried chicken breast, spicy mayo, and lettuce.", price: 499, imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
  { id: "b3", category: "Burgers", name: "Double Smash", description: "Two smashed beef patties, double cheese, caramelized onions.", price: 650, imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
  { id: "b4", category: "Burgers", name: "BBQ Crunch", description: "Beef patty, onion rings, BBQ sauce, and cheddar cheese.", price: 520, imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
  { id: "b5", category: "Burgers", name: "Spicy Jalapeño", description: "Beef patty loaded with jalapeños, spicy mayo, and pepper jack.", price: 549, imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
  { id: "b6", category: "Burgers", name: "Tower Burger", description: "Double chicken fillet, hash brown, cheese, and mayo.", price: 699, imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
  { id: "b7", category: "Burgers", name: "Chicken Fillet", description: "Grilled chicken fillet with garlic mayo and fresh lettuce.", price: 420, imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },

  { id: "d1", category: "Drinks", name: "Boss Cola", description: "Chilled classic cola.", price: 120, imageUrl: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400" },
  { id: "d2", category: "Drinks", name: "Mango Shake", description: "Fresh and creamy mango shake.", price: 180, imageUrl: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400" },
  { id: "d3", category: "Drinks", name: "Oreo Milkshake", description: "Thick milkshake blended with Oreo cookies.", price: 220, imageUrl: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400" },
  { id: "d4", category: "Drinks", name: "Fresh Lemonade", description: "Minty fresh squeezed lemonade.", price: 150, imageUrl: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400" },
  { id: "d5", category: "Drinks", name: "Strawberry Shake", description: "Sweet and creamy strawberry delight.", price: 200, imageUrl: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400" },
  { id: "d6", category: "Drinks", name: "Ice Tea", description: "Refreshing peach iced tea.", price: 130, imageUrl: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400" },
  { id: "d7", category: "Drinks", name: "Mineral Water", description: "Chilled bottled water.", price: 60, imageUrl: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400" },

  { id: "dl1", category: "Deals", name: "Student Deal", description: "1 Burger, 1 Fries, 1 Drink.", price: 699, imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400" },
  { id: "dl2", category: "Deals", name: "Family Feast", description: "4 Burgers, 4 Drinks, 2 Fries.", price: 2199, imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400" },
  { id: "dl3", category: "Deals", name: "Boss Combo", description: "2 Burgers, 2 Drinks, 1 Fries.", price: 1299, imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400" },
  { id: "dl4", category: "Deals", name: "Zinger Deal", description: "1 Zinger, 1 Fries, 1 Drink.", price: 799, imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400" },
  { id: "dl5", category: "Deals", name: "Snack Box", description: "3 Sides, 1 Drink.", price: 549, imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400" },
  { id: "dl6", category: "Deals", name: "Weekend Special", description: "2 Burgers, 1 Dessert, 2 Drinks.", price: 1499, imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400" },

  { id: "ds1", category: "Desserts", name: "Choco Lava", description: "Warm chocolate cake with a gooey center.", price: 250, imageUrl: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400" },
  { id: "ds2", category: "Desserts", name: "Vanilla Sundae", description: "Classic vanilla soft serve with chocolate syrup.", price: 180, imageUrl: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400" },
  { id: "ds3", category: "Desserts", name: "Brownie", description: "Rich and fudgy chocolate brownie.", price: 220, imageUrl: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400" },
  { id: "ds4", category: "Desserts", name: "Ice Cream Cone", description: "Crispy cone with your choice of flavor.", price: 120, imageUrl: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400" },
  { id: "ds5", category: "Desserts", name: "Cheesecake Slice", description: "New York style cheesecake with strawberry topping.", price: 280, imageUrl: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400" },
  { id: "ds6", category: "Desserts", name: "Banana Split", description: "Classic banana split with three scoops and toppings.", price: 260, imageUrl: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400" },

  { id: "s1", category: "Sides", name: "Crispy Fries", description: "Golden, crispy, and perfectly salted.", price: 150, imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400" },
  { id: "s2", category: "Sides", name: "Onion Rings", description: "Crispy battered onion rings.", price: 180, imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400" },
  { id: "s3", category: "Sides", name: "Coleslaw", description: "Fresh and creamy cabbage salad.", price: 120, imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400" },
  { id: "s4", category: "Sides", name: "Garlic Bread", description: "Toasted bread with garlic butter and herbs.", price: 130, imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400" },
  { id: "s5", category: "Sides", name: "Mozzarella Sticks", description: "Fried cheese sticks with marinara dip.", price: 220, imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400" },
  { id: "s6", category: "Sides", name: "Loaded Fries", description: "Fries topped with cheese, jalapeños, and chicken bits.", price: 250, imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400" },
];
