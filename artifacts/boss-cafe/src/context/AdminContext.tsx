import { createContext, useContext, useState, useEffect, ReactNode, useCallback, useRef } from "react";
import { menuData as fallbackMenuData } from "@/data/menuData";

export type Category = "Burgers" | "Drinks" | "Deals" | "Desserts" | "Sides";

export interface MenuItem {
  id: string | number;
  name: string;
  description: string;
  price: number;
  category: Category;
  imageUrl: string;
}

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

const API_BASE = `${import.meta.env.BASE_URL.replace(/\/$/, "")}/api`;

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

function toFrontendMenuItem(raw: Record<string, unknown>): MenuItem {
  return {
    id: String(raw.id),
    name: raw.name as string,
    description: raw.description as string,
    price: raw.price as number,
    category: raw.category as Category,
    imageUrl: (raw.imageUrl ?? raw.image_url) as string,
  };
}

function toFrontendRestaurantInfo(raw: Record<string, unknown>): RestaurantInfo {
  return {
    name: raw.name as string,
    tagline: raw.tagline as string,
    address: raw.address as string,
    phone: raw.phone as string,
    email: raw.email as string,
    hours: (raw.openingHours ?? raw.hours) as string,
    facebook: raw.facebook as string,
    instagram: raw.instagram as string,
    twitter: raw.twitter as string,
  };
}

interface AdminContextType {
  isAuthenticated: boolean;
  token: string | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  menuItems: MenuItem[];
  menuLoading: boolean;
  addMenuItem: (item: Omit<MenuItem, "id">) => Promise<void>;
  updateMenuItem: (item: MenuItem) => Promise<void>;
  deleteMenuItem: (id: string | number) => Promise<void>;
  restaurantInfo: RestaurantInfo;
  updateRestaurantInfo: (info: RestaurantInfo) => Promise<void>;
  isRestaurantOpen: boolean;
  toggleRestaurantOpen: () => Promise<void>;
  orders: Order[];
  updateOrderStatus: (id: string, status: Order["status"]) => void;
  todayOrderCount: number;
}

function generateMockOrders(): Order[] {
  const names = ["Ahmed Khan", "Sara Malik", "Bilal Hussain", "Fatima Ali", "Usman Raza", "Ayesha Siddiqui", "Hassan Tariq", "Zara Iqbal", "Omar Sheikh", "Nadia Baig"];
  const itemSets = ["Classic Boss Burger x2, Boss Cola x2", "Family Feast, Crispy Fries x2", "Zinger Deal, Oreo Milkshake", "Boss Combo, Cheesecake Slice", "Double Smash, Loaded Fries, Mango Shake", "Student Deal x3", "Tower Burger, Vanilla Sundae, Ice Tea", "BBQ Crunch x2, Onion Rings, Fresh Lemonade", "Weekend Special", "Chicken Fillet x2, Garlic Bread, Boss Cola x2"];
  const statuses: Order["status"][] = ["Pending", "Preparing", "Ready", "Delivered"];
  const times = ["11:32 AM", "12:05 PM", "12:48 PM", "1:15 PM", "2:00 PM", "2:33 PM", "3:10 PM", "3:45 PM", "4:22 PM", "5:01 PM"];
  const totals = [899, 2199, 799, 1549, 1199, 2097, 879, 1298, 1499, 1040];
  return names.map((name, i) => ({ id: `ORD-${1000 + i}`, customerName: name, items: itemSets[i], total: totals[i], status: statuses[i % 4], time: times[i] }));
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem("bosscafe_admin_token"));
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => !!localStorage.getItem("bosscafe_admin_token"));
  const [menuItems, setMenuItems] = useState<MenuItem[]>(fallbackMenuData.map((m) => ({ ...m, id: m.id })));
  const [menuLoading, setMenuLoading] = useState(true);
  const [restaurantInfo, setRestaurantInfo] = useState<RestaurantInfo>(defaultRestaurantInfo);
  const [isRestaurantOpen, setIsRestaurantOpen] = useState(true);
  const [orders, setOrders] = useState<Order[]>(generateMockOrders);
  const tokenRef = useRef(token);
  tokenRef.current = token;

  const authHeaders = useCallback((): HeadersInit => ({
    "Content-Type": "application/json",
    ...(tokenRef.current ? { Authorization: `Bearer ${tokenRef.current}` } : {}),
  }), []);

  const fetchMenu = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/menu`);
      if (!res.ok) return;
      const data = await res.json() as Record<string, unknown>[];
      setMenuItems(data.map(toFrontendMenuItem));
    } catch {
      // keep fallback data
    } finally {
      setMenuLoading(false);
    }
  }, []);

  const fetchSettings = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/settings`);
      if (!res.ok) return;
      const data = await res.json() as Record<string, unknown>;
      setRestaurantInfo(toFrontendRestaurantInfo(data));
      setIsRestaurantOpen(data.isOpen as boolean ?? true);
    } catch {
      // keep defaults
    }
  }, []);

  useEffect(() => {
    void fetchMenu();
    void fetchSettings();
  }, [fetchMenu, fetchSettings]);

  const login = useCallback(async (username: string, password: string): Promise<boolean> => {
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) return false;
      const data = await res.json() as { token: string };
      setToken(data.token);
      setIsAuthenticated(true);
      localStorage.setItem("bosscafe_admin_token", data.token);
      localStorage.setItem("bosscafe_admin_auth", "true");
      return true;
    } catch {
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setIsAuthenticated(false);
    localStorage.removeItem("bosscafe_admin_token");
    localStorage.removeItem("bosscafe_admin_auth");
  }, []);

  const addMenuItem = useCallback(async (item: Omit<MenuItem, "id">) => {
    try {
      const res = await fetch(`${API_BASE}/menu`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ ...item, imageUrl: item.imageUrl, isAvailable: true }),
      });
      if (!res.ok) throw new Error("Failed to add item");
      const created = await res.json() as Record<string, unknown>;
      setMenuItems((prev) => [...prev, toFrontendMenuItem(created)]);
    } catch {
      // fallback: add locally
      setMenuItems((prev) => [...prev, { ...item, id: `local-${Date.now()}` }]);
    }
  }, [authHeaders]);

  const updateMenuItem = useCallback(async (item: MenuItem) => {
    try {
      const res = await fetch(`${API_BASE}/menu/${item.id}`, {
        method: "PUT",
        headers: authHeaders(),
        body: JSON.stringify({ ...item, imageUrl: item.imageUrl }),
      });
      if (!res.ok) throw new Error("Failed to update item");
      const updated = await res.json() as Record<string, unknown>;
      setMenuItems((prev) => prev.map((m) => (String(m.id) === String(item.id) ? toFrontendMenuItem(updated) : m)));
    } catch {
      setMenuItems((prev) => prev.map((m) => (String(m.id) === String(item.id) ? item : m)));
    }
  }, [authHeaders]);

  const deleteMenuItem = useCallback(async (id: string | number) => {
    try {
      await fetch(`${API_BASE}/menu/${id}`, { method: "DELETE", headers: authHeaders() });
    } catch {
      // best effort
    }
    setMenuItems((prev) => prev.filter((m) => String(m.id) !== String(id)));
  }, [authHeaders]);

  const updateRestaurantInfo = useCallback(async (info: RestaurantInfo) => {
    setRestaurantInfo(info);
    try {
      await fetch(`${API_BASE}/settings`, {
        method: "PUT",
        headers: authHeaders(),
        body: JSON.stringify({
          name: info.name,
          tagline: info.tagline,
          address: info.address,
          phone: info.phone,
          email: info.email,
          openingHours: info.hours,
          facebook: info.facebook,
          instagram: info.instagram,
          twitter: info.twitter,
        }),
      });
    } catch {
      // optimistic update already applied
    }
  }, [authHeaders]);

  const toggleRestaurantOpen = useCallback(async () => {
    const next = !isRestaurantOpen;
    setIsRestaurantOpen(next);
    try {
      await fetch(`${API_BASE}/settings`, {
        method: "PUT",
        headers: authHeaders(),
        body: JSON.stringify({ isOpen: next }),
      });
    } catch {
      // optimistic
    }
  }, [isRestaurantOpen, authHeaders]);

  const updateOrderStatus = useCallback((id: string, status: Order["status"]) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  }, []);

  return (
    <AdminContext.Provider
      value={{
        isAuthenticated,
        token,
        login,
        logout,
        menuItems,
        menuLoading,
        addMenuItem,
        updateMenuItem,
        deleteMenuItem,
        restaurantInfo,
        updateRestaurantInfo,
        isRestaurantOpen,
        toggleRestaurantOpen,
        orders,
        updateOrderStatus,
        todayOrderCount: orders.length,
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
