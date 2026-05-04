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
  id: number;
  orderId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  customerWhatsapp: string;
  deliveryAddress: string;
  orderType: "delivery" | "dine-in";
  items: { menuItemId: number; name: string; quantity: number; price: number }[];
  totalAmount: number;
  status: "pending" | "preparing" | "ready" | "delivered";
  createdAt: string;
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

function toFrontendOrder(raw: Record<string, unknown>): Order {
  return {
    id: raw.id as number,
    orderId: raw.orderId as string,
    customerName: raw.customerName as string,
    customerPhone: (raw.customerPhone as string) ?? "",
    customerEmail: (raw.customerEmail as string) ?? "",
    customerWhatsapp: (raw.customerWhatsapp as string) ?? "",
    deliveryAddress: (raw.deliveryAddress as string) ?? "",
    orderType: ((raw.orderType as string) === "dine-in" ? "dine-in" : "delivery") as "delivery" | "dine-in",
    items: (raw.items as Order["items"]) ?? [],
    totalAmount: raw.totalAmount as number,
    status: raw.status as Order["status"],
    createdAt: raw.createdAt as string,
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
  ordersLoading: boolean;
  refreshOrders: () => Promise<void>;
  updateOrderStatus: (id: number, status: Order["status"]) => Promise<void>;
  deleteOrder: (id: number) => Promise<void>;
  todayOrderCount: number;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem("bosscafe_admin_token"));
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => !!localStorage.getItem("bosscafe_admin_token"));
  const [menuItems, setMenuItems] = useState<MenuItem[]>(fallbackMenuData.map((m) => ({ ...m, id: m.id })));
  const [menuLoading, setMenuLoading] = useState(true);
  const [restaurantInfo, setRestaurantInfo] = useState<RestaurantInfo>(defaultRestaurantInfo);
  const [isRestaurantOpen, setIsRestaurantOpen] = useState(true);
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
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
      setIsRestaurantOpen((data.isOpen as boolean) ?? true);
    } catch {
      // keep defaults
    }
  }, []);

  const refreshOrders = useCallback(async () => {
    if (!tokenRef.current) return;
    setOrdersLoading(true);
    try {
      const res = await fetch(`${API_BASE}/orders`, {
        headers: { Authorization: `Bearer ${tokenRef.current}` },
      });
      if (!res.ok) return;
      const data = await res.json() as Record<string, unknown>[];
      setOrders(data.map(toFrontendOrder));
    } catch {
      // keep existing
    } finally {
      setOrdersLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchMenu();
    void fetchSettings();
  }, [fetchMenu, fetchSettings]);

  useEffect(() => {
    if (isAuthenticated) void refreshOrders();
  }, [isAuthenticated, refreshOrders]);

  // Poll orders every 30s when authenticated
  useEffect(() => {
    if (!isAuthenticated) return;
    const interval = setInterval(() => void refreshOrders(), 30_000);
    return () => clearInterval(interval);
  }, [isAuthenticated, refreshOrders]);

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
    setOrders([]);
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

  const updateOrderStatus = useCallback(async (id: number, status: Order["status"]) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    try {
      await fetch(`${API_BASE}/orders/${id}/status`, {
        method: "PUT",
        headers: authHeaders(),
        body: JSON.stringify({ status }),
      });
    } catch {
      // optimistic already applied
    }
  }, [authHeaders]);

  const deleteOrder = useCallback(async (id: number) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
    try {
      await fetch(`${API_BASE}/orders/${id}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
    } catch {
      // optimistic already applied
    }
  }, [authHeaders]);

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
        ordersLoading,
        refreshOrders,
        updateOrderStatus,
        deleteOrder,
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
