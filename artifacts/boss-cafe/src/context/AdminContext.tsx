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

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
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

function toMenuItem(raw: Record<string, unknown>): MenuItem {
  return { id: String(raw.id), name: raw.name as string, description: raw.description as string, price: raw.price as number, category: raw.category as Category, imageUrl: (raw.imageUrl ?? raw.image_url) as string };
}

function toRestaurantInfo(raw: Record<string, unknown>): RestaurantInfo {
  return { name: raw.name as string, tagline: raw.tagline as string, address: raw.address as string, phone: raw.phone as string, email: raw.email as string, hours: (raw.openingHours ?? raw.hours) as string, facebook: raw.facebook as string, instagram: raw.instagram as string, twitter: raw.twitter as string };
}

function toOrder(raw: Record<string, unknown>): Order {
  return { id: raw.id as number, orderId: raw.orderId as string, customerName: raw.customerName as string, customerPhone: (raw.customerPhone as string) ?? "", customerEmail: (raw.customerEmail as string) ?? "", customerWhatsapp: (raw.customerWhatsapp as string) ?? "", deliveryAddress: (raw.deliveryAddress as string) ?? "", orderType: ((raw.orderType as string) === "dine-in" ? "dine-in" : "delivery") as "delivery" | "dine-in", items: (raw.items as Order["items"]) ?? [], totalAmount: raw.totalAmount as number, status: raw.status as Order["status"], createdAt: raw.createdAt as string };
}

function toMessage(raw: Record<string, unknown>): ContactMessage {
  return { id: raw.id as number, name: raw.name as string, email: raw.email as string, subject: (raw.subject as string) ?? "", message: raw.message as string, isRead: raw.isRead as boolean, createdAt: raw.createdAt as string };
}

interface AdminContextType {
  isAuthenticated: boolean;
  token: string | null;
  login: (u: string, p: string) => Promise<boolean>;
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
  messages: ContactMessage[];
  messagesLoading: boolean;
  refreshMessages: () => Promise<void>;
  markMessageRead: (id: number) => Promise<void>;
  deleteMessage: (id: number) => Promise<void>;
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
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const tokenRef = useRef(token);
  tokenRef.current = token;

  const authHeaders = useCallback((): HeadersInit => ({ "Content-Type": "application/json", ...(tokenRef.current ? { Authorization: `Bearer ${tokenRef.current}` } : {}) }), []);

  const fetchMenu = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/menu`);
      if (res.ok) setMenuItems((await res.json() as Record<string, unknown>[]).map(toMenuItem));
    } catch { /* keep fallback */ } finally { setMenuLoading(false); }
  }, []);

  const fetchSettings = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/settings`);
      if (!res.ok) return;
      const data = await res.json() as Record<string, unknown>;
      setRestaurantInfo(toRestaurantInfo(data));
      setIsRestaurantOpen((data.isOpen as boolean) ?? true);
    } catch { /* keep defaults */ }
  }, []);

  const refreshOrders = useCallback(async () => {
    if (!tokenRef.current) return;
    setOrdersLoading(true);
    try {
      const res = await fetch(`${API_BASE}/orders`, { headers: { Authorization: `Bearer ${tokenRef.current}` } });
      if (res.ok) setOrders((await res.json() as Record<string, unknown>[]).map(toOrder));
    } catch { /* keep */ } finally { setOrdersLoading(false); }
  }, []);

  const refreshMessages = useCallback(async () => {
    if (!tokenRef.current) return;
    setMessagesLoading(true);
    try {
      const res = await fetch(`${API_BASE}/messages`, { headers: { Authorization: `Bearer ${tokenRef.current}` } });
      if (res.ok) setMessages((await res.json() as Record<string, unknown>[]).map(toMessage));
    } catch { /* keep */ } finally { setMessagesLoading(false); }
  }, []);

  useEffect(() => { void fetchMenu(); void fetchSettings(); }, [fetchMenu, fetchSettings]);
  useEffect(() => { if (isAuthenticated) { void refreshOrders(); void refreshMessages(); } }, [isAuthenticated, refreshOrders, refreshMessages]);
  useEffect(() => { if (!isAuthenticated) return; const iv = setInterval(() => { void refreshOrders(); void refreshMessages(); }, 30_000); return () => clearInterval(iv); }, [isAuthenticated, refreshOrders, refreshMessages]);

  const login = useCallback(async (username: string, password: string): Promise<boolean> => {
    try {
      const res = await fetch(`${API_BASE}/auth/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username, password }) });
      if (!res.ok) return false;
      const data = await res.json() as { token: string };
      setToken(data.token); setIsAuthenticated(true);
      localStorage.setItem("bosscafe_admin_token", data.token);
      return true;
    } catch { return false; }
  }, []);

  const logout = useCallback(() => {
    setToken(null); setIsAuthenticated(false); setOrders([]); setMessages([]);
    localStorage.removeItem("bosscafe_admin_token");
  }, []);

  const addMenuItem = useCallback(async (item: Omit<MenuItem, "id">) => {
    try {
      const res = await fetch(`${API_BASE}/menu`, { method: "POST", headers: authHeaders(), body: JSON.stringify({ ...item, isAvailable: true }) });
      if (res.ok) { const created = await res.json() as Record<string, unknown>; setMenuItems((p) => [...p, toMenuItem(created)]); return; }
    } catch { /* fall through */ }
    setMenuItems((p) => [...p, { ...item, id: `local-${Date.now()}` }]);
  }, [authHeaders]);

  const updateMenuItem = useCallback(async (item: MenuItem) => {
    try {
      const res = await fetch(`${API_BASE}/menu/${item.id}`, { method: "PUT", headers: authHeaders(), body: JSON.stringify(item) });
      if (res.ok) { const u = await res.json() as Record<string, unknown>; setMenuItems((p) => p.map((m) => String(m.id) === String(item.id) ? toMenuItem(u) : m)); return; }
    } catch { /* fall through */ }
    setMenuItems((p) => p.map((m) => String(m.id) === String(item.id) ? item : m));
  }, [authHeaders]);

  const deleteMenuItem = useCallback(async (id: string | number) => {
    try { await fetch(`${API_BASE}/menu/${id}`, { method: "DELETE", headers: authHeaders() }); } catch { /* best effort */ }
    setMenuItems((p) => p.filter((m) => String(m.id) !== String(id)));
  }, [authHeaders]);

  const updateRestaurantInfo = useCallback(async (info: RestaurantInfo) => {
    setRestaurantInfo(info);
    try { await fetch(`${API_BASE}/settings`, { method: "PUT", headers: authHeaders(), body: JSON.stringify({ name: info.name, tagline: info.tagline, address: info.address, phone: info.phone, email: info.email, openingHours: info.hours, facebook: info.facebook, instagram: info.instagram, twitter: info.twitter }) }); } catch { /* optimistic */ }
  }, [authHeaders]);

  const toggleRestaurantOpen = useCallback(async () => {
    const next = !isRestaurantOpen; setIsRestaurantOpen(next);
    try { await fetch(`${API_BASE}/settings`, { method: "PUT", headers: authHeaders(), body: JSON.stringify({ isOpen: next }) }); } catch { /* optimistic */ }
  }, [isRestaurantOpen, authHeaders]);

  const updateOrderStatus = useCallback(async (id: number, status: Order["status"]) => {
    setOrders((p) => p.map((o) => o.id === id ? { ...o, status } : o));
    try { await fetch(`${API_BASE}/orders/${id}/status`, { method: "PUT", headers: authHeaders(), body: JSON.stringify({ status }) }); } catch { /* optimistic */ }
  }, [authHeaders]);

  const deleteOrder = useCallback(async (id: number) => {
    setOrders((p) => p.filter((o) => o.id !== id));
    try { await fetch(`${API_BASE}/orders/${id}`, { method: "DELETE", headers: authHeaders() }); } catch { /* optimistic */ }
  }, [authHeaders]);

  const markMessageRead = useCallback(async (id: number) => {
    setMessages((p) => p.map((m) => m.id === id ? { ...m, isRead: true } : m));
    try { await fetch(`${API_BASE}/messages/${id}/read`, { method: "PATCH", headers: authHeaders() }); } catch { /* optimistic */ }
  }, [authHeaders]);

  const deleteMessage = useCallback(async (id: number) => {
    setMessages((p) => p.filter((m) => m.id !== id));
    try { await fetch(`${API_BASE}/messages/${id}`, { method: "DELETE", headers: authHeaders() }); } catch { /* optimistic */ }
  }, [authHeaders]);

  return (
    <AdminContext.Provider value={{ isAuthenticated, token, login, logout, menuItems, menuLoading, addMenuItem, updateMenuItem, deleteMenuItem, restaurantInfo, updateRestaurantInfo, isRestaurantOpen, toggleRestaurantOpen, orders, ordersLoading, refreshOrders, updateOrderStatus, deleteOrder, todayOrderCount: orders.length, messages, messagesLoading, refreshMessages, markMessageRead, deleteMessage }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used within AdminProvider");
  return ctx;
}
