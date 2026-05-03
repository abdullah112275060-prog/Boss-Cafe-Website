import { createContext, useContext, useState, ReactNode, useCallback } from "react";
import { MenuItem, menuData as initialMenuData } from "@/data/menuData";

export interface RestaurantInfo {
  name: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  facebook: string;
  instagram: string;
  twitter: string;
}

export interface Order {
  id: string;
  customerName: string;
  items: string;
  total: number;
  status: "Pending" | "Preparing" | "Ready" | "Delivered";
  time: string;
}

interface AdminContextType {
  isAuthenticated: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  menuItems: MenuItem[];
  addMenuItem: (item: Omit<MenuItem, "id">) => void;
  updateMenuItem: (item: MenuItem) => void;
  deleteMenuItem: (id: string) => void;
  restaurantInfo: RestaurantInfo;
  updateRestaurantInfo: (info: RestaurantInfo) => void;
  isRestaurantOpen: boolean;
  toggleRestaurantOpen: () => void;
  orders: Order[];
  updateOrderStatus: (id: string, status: Order["status"]) => void;
  todayOrderCount: number;
}

const defaultRestaurantInfo: RestaurantInfo = {
  name: "Boss Cafe",
  tagline: "Taste the Difference",
  address: "Main Boulevard, Gulberg III, Lahore, Pakistan",
  phone: "+92 42 3571 0000",
  email: "hello@bosscafe.pk",
  hours: "Mon–Sun: 11:00 AM – 1:00 AM",
  facebook: "https://facebook.com",
  instagram: "https://instagram.com",
  twitter: "https://twitter.com",
};

function generateOrders(): Order[] {
  const names = ["Ahmed Khan", "Sara Malik", "Bilal Hussain", "Fatima Ali", "Usman Raza", "Ayesha Siddiqui", "Hassan Tariq", "Zara Iqbal", "Omar Sheikh", "Nadia Baig"];
  const itemSets = [
    "Classic Boss Burger x2, Boss Cola x2",
    "Family Feast, Crispy Fries x2",
    "Zinger Deal, Oreo Milkshake",
    "Boss Combo, Cheesecake Slice",
    "Double Smash, Loaded Fries, Mango Shake",
    "Student Deal x3",
    "Tower Burger, Vanilla Sundae, Ice Tea",
    "BBQ Crunch x2, Onion Rings, Fresh Lemonade",
    "Weekend Special",
    "Chicken Fillet x2, Garlic Bread, Boss Cola x2",
  ];
  const statuses: Order["status"][] = ["Pending", "Preparing", "Ready", "Delivered"];
  const times = ["11:32 AM", "12:05 PM", "12:48 PM", "1:15 PM", "2:00 PM", "2:33 PM", "3:10 PM", "3:45 PM", "4:22 PM", "5:01 PM"];
  const totals = [899, 2199, 799, 1549, 1199, 2097, 879, 1298, 1499, 1040];

  return names.map((name, i) => ({
    id: `ORD-${1000 + i}`,
    customerName: name,
    items: itemSets[i],
    total: totals[i],
    status: statuses[i % 4],
    time: times[i],
  }));
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem("bosscafe_admin_auth") === "true";
  });
  const [menuItems, setMenuItems] = useState<MenuItem[]>(initialMenuData);
  const [restaurantInfo, setRestaurantInfo] = useState<RestaurantInfo>(defaultRestaurantInfo);
  const [isRestaurantOpen, setIsRestaurantOpen] = useState(true);
  const [orders, setOrders] = useState<Order[]>(generateOrders);
  const todayOrderCount = orders.length;

  const login = useCallback((username: string, password: string): boolean => {
    if (username === "admin" && password === "bosscafe123") {
      setIsAuthenticated(true);
      localStorage.setItem("bosscafe_admin_auth", "true");
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    localStorage.removeItem("bosscafe_admin_auth");
  }, []);

  const addMenuItem = useCallback((item: Omit<MenuItem, "id">) => {
    const newItem: MenuItem = {
      ...item,
      id: `custom-${Date.now()}`,
    };
    setMenuItems((prev) => [...prev, newItem]);
  }, []);

  const updateMenuItem = useCallback((item: MenuItem) => {
    setMenuItems((prev) => prev.map((m) => (m.id === item.id ? item : m)));
  }, []);

  const deleteMenuItem = useCallback((id: string) => {
    setMenuItems((prev) => prev.filter((m) => m.id !== id));
  }, []);

  const updateRestaurantInfo = useCallback((info: RestaurantInfo) => {
    setRestaurantInfo(info);
  }, []);

  const toggleRestaurantOpen = useCallback(() => {
    setIsRestaurantOpen((prev) => !prev);
  }, []);

  const updateOrderStatus = useCallback((id: string, status: Order["status"]) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  }, []);

  return (
    <AdminContext.Provider
      value={{
        isAuthenticated,
        login,
        logout,
        menuItems,
        addMenuItem,
        updateMenuItem,
        deleteMenuItem,
        restaurantInfo,
        updateRestaurantInfo,
        isRestaurantOpen,
        toggleRestaurantOpen,
        orders,
        updateOrderStatus,
        todayOrderCount,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used within AdminProvider");
  return ctx;
}
