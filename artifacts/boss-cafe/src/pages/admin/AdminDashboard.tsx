import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  UtensilsCrossed, Tag, ShoppingBag, Power, TrendingUp,
  Clock, ChevronRight, CheckCircle, MessageSquare, Mail, MailOpen,
} from "lucide-react";
import { useAdmin } from "@/context/AdminContext";

const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.45 } } };

const statusColors: Record<string, string> = { pending: "#b45309", preparing: "#1d4ed8", ready: "#065f46", delivered: "#6b7280" };
const statusBg: Record<string, string> = { pending: "rgba(251,191,36,0.15)", preparing: "rgba(59,130,246,0.12)", ready: "rgba(16,185,129,0.12)", delivered: "rgba(156,163,175,0.15)" };

export default function AdminDashboard() {
  const { menuItems, orders, messages, todayOrderCount, isRestaurantOpen, toggleRestaurantOpen, markMessageRead, deleteMessage } = useAdmin();

  const categories = new Set(menuItems.map((i) => i.category)).size;
  const revenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const pending = orders.filter((o) => o.status === "pending").length;
  const delivered = orders.filter((o) => o.status === "delivered").length;
  const unreadMessages = messages.filter((m) => !m.isRead).length;

  const stats = [
    { label: "Menu Items", value: menuItems.length, icon: UtensilsCrossed, color: "var(--theme-primary)", href: "/admin/menu" },
    { label: "Categories", value: categories, icon: Tag, color: "var(--theme-accent)", href: "/admin/menu" },
    { label: "Total Orders", value: todayOrderCount, icon: ShoppingBag, color: "#3b82f6", href: "/admin/orders" },
    { label: "Revenue (PKR)", value: revenue.toLocaleString(), icon: TrendingUp, color: "#10b981", href: "/admin/orders" },
  ];

  const recentOrders = orders.slice(0, 5);
  const recentMessages = messages.slice(0, 5);

  return (
    <div data-testid="page-admin-dashboard">
      <div className="mb-8 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-black" style={{ color: "var(--theme-secondary)" }}>Dashboard</h1>
          <p className="text-sm opacity-50 mt-1" style={{ color: "var(--theme-text)" }}>Welcome back to Boss Cafe Admin</p>
        </div>
        <motion.button
          onClick={() => void toggleRestaurantOpen()}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm text-white cursor-pointer shadow-md"
          style={{ backgroundColor: isRestaurantOpen ? "#10b981" : "#ef4444" }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          data-testid="button-toggle-restaurant-status"
        >
          <Power size={15} />
          {isRestaurantOpen ? "Restaurant Open" : "Restaurant Closed"}
        </motion.button>
      </div>

      {/* Stats */}
      <motion.div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8" variants={stagger} initial="hidden" animate="show">
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            className="rounded-2xl p-5 shadow-sm relative overflow-hidden cursor-pointer"
            style={{ backgroundColor: "white", border: "1.5px solid rgba(0,0,0,0.06)" }}
            variants={fadeUp}
            whileHover={{ y: -4, boxShadow: "0 16px 40px rgba(0,0,0,0.09)" }}
            data-testid={`stat-card-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <div className="absolute -right-4 -bottom-4 w-20 h-20 rounded-full" style={{ backgroundColor: stat.color, opacity: 0.06 }} />
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: stat.color + "18" }}>
              <stat.icon size={20} style={{ color: stat.color }} />
            </div>
            <div className="text-2xl font-black" style={{ color: "var(--theme-secondary)" }}>{stat.value}</div>
            <div className="text-xs opacity-50 mt-1 uppercase tracking-wide" style={{ color: "var(--theme-text)" }}>{stat.label}</div>
            <Link href={stat.href}>
              <div className="flex items-center gap-0.5 mt-3 text-xs font-bold cursor-pointer hover:gap-1 transition-all" style={{ color: stat.color }}>
                View <ChevronRight size={12} />
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Category breakdown */}
        <motion.div className="lg:col-span-1 rounded-2xl shadow-sm overflow-hidden" style={{ backgroundColor: "white", border: "1.5px solid rgba(0,0,0,0.06)" }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <div className="px-5 py-4 border-b" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
            <h2 className="font-black text-sm uppercase tracking-wide" style={{ color: "var(--theme-secondary)" }}>Menu by Category</h2>
          </div>
          <div className="divide-y" style={{ borderColor: "rgba(0,0,0,0.04)" }}>
            {(["Burgers", "Drinks", "Deals", "Desserts", "Sides"] as const).map((cat) => {
              const count = menuItems.filter((i) => i.category === cat).length;
              const pct = menuItems.length ? Math.round((count / menuItems.length) * 100) : 0;
              return (
                <div key={cat} className="px-5 py-3 flex items-center gap-3">
                  <span className="text-sm font-semibold w-20 shrink-0" style={{ color: "var(--theme-secondary)" }}>{cat}</span>
                  <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
                    <motion.div className="h-full rounded-full" style={{ backgroundColor: "var(--theme-primary)" }} initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8, delay: 0.5 }} />
                  </div>
                  <span className="text-xs font-bold w-8 text-right opacity-60" style={{ color: "var(--theme-text)" }}>{count}</span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Recent Orders */}
        <motion.div className="lg:col-span-2 rounded-2xl shadow-sm overflow-hidden" style={{ backgroundColor: "white", border: "1.5px solid rgba(0,0,0,0.06)" }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.42 }}>
          <div className="px-5 py-4 border-b flex items-center justify-between" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
            <h2 className="font-black text-sm uppercase tracking-wide" style={{ color: "var(--theme-secondary)" }}>Recent Orders</h2>
            <div className="flex items-center gap-3 text-xs">
              <span className="opacity-50" style={{ color: "var(--theme-text)" }}>{pending} pending • {delivered} delivered</span>
              <Link href="/admin/orders">
                <span className="font-bold cursor-pointer hover:opacity-70 flex items-center gap-0.5" style={{ color: "var(--theme-primary)" }}>View All <ChevronRight size={12} /></span>
              </Link>
            </div>
          </div>
          {recentOrders.length === 0 ? (
            <div className="py-16 text-center">
              <ShoppingBag size={28} className="mx-auto mb-3 opacity-20" />
              <p className="text-sm opacity-40" style={{ color: "var(--theme-text)" }}>No orders yet</p>
            </div>
          ) : (
            <div className="divide-y" style={{ borderColor: "rgba(0,0,0,0.04)" }}>
              {recentOrders.map((order, i) => (
                <motion.div key={order.id} className="px-5 py-3 flex items-center gap-3" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.06 }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: order.status === "delivered" ? "rgba(16,185,129,0.1)" : "rgba(0,0,0,0.04)" }}>
                    {order.status === "delivered" ? <CheckCircle size={15} style={{ color: "#10b981" }} /> : <Clock size={15} style={{ color: "var(--theme-primary)" }} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold truncate" style={{ color: "var(--theme-secondary)" }}>{order.customerName}</div>
                    <div className="font-mono text-xs opacity-40" style={{ color: "var(--theme-text)" }}>{order.orderId}</div>
                  </div>
                  <div className="text-xs font-black shrink-0" style={{ color: "var(--theme-primary)" }}>PKR {order.totalAmount.toLocaleString()}</div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-lg shrink-0" style={{ backgroundColor: statusBg[order.status], color: statusColors[order.status] }}>{order.status}</span>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Messages Inbox Panel */}
      <motion.div
        className="rounded-2xl shadow-sm overflow-hidden"
        style={{ backgroundColor: "white", border: "1.5px solid rgba(0,0,0,0.06)" }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        data-testid="dashboard-messages-panel"
      >
        <div className="px-5 py-4 border-b flex items-center justify-between" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
          <div className="flex items-center gap-2">
            <MessageSquare size={16} style={{ color: "var(--theme-primary)" }} />
            <h2 className="font-black text-sm uppercase tracking-wide" style={{ color: "var(--theme-secondary)" }}>
              Customer Messages
            </h2>
            {unreadMessages > 0 && (
              <span className="text-xs font-black px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: "var(--theme-primary)" }}>
                {unreadMessages} new
              </span>
            )}
          </div>
          <Link href="/admin/messages">
            <span className="text-xs font-bold cursor-pointer hover:opacity-70 flex items-center gap-0.5" style={{ color: "var(--theme-primary)" }}>
              View All <ChevronRight size={12} />
            </span>
          </Link>
        </div>

        {recentMessages.length === 0 ? (
          <div className="py-14 text-center">
            <Mail size={28} className="mx-auto mb-3 opacity-20" />
            <p className="text-sm opacity-40" style={{ color: "var(--theme-text)" }}>No messages yet — they'll appear here when customers write to you</p>
          </div>
        ) : (
          <div className="divide-y" style={{ borderColor: "rgba(0,0,0,0.04)" }}>
            {recentMessages.map((msg, i) => (
              <motion.div
                key={msg.id}
                className="px-5 py-3 flex items-center gap-3"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.55 + i * 0.06 }}
              >
                <div className="relative shrink-0">
                  {!msg.isRead && <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full" style={{ backgroundColor: "var(--theme-primary)" }} />}
                  {msg.isRead
                    ? <MailOpen size={16} className="opacity-30" style={{ color: "var(--theme-secondary)" }} />
                    : <Mail size={16} style={{ color: "var(--theme-primary)" }} />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className={`text-sm truncate ${msg.isRead ? "font-semibold opacity-70" : "font-black"}`} style={{ color: "var(--theme-secondary)" }}>
                    {msg.name}
                  </div>
                  <div className="text-xs opacity-50 truncate" style={{ color: "var(--theme-text)" }}>
                    {msg.subject || msg.message.slice(0, 50)}
                  </div>
                </div>
                <div className="text-xs opacity-40 shrink-0 hidden sm:block" style={{ color: "var(--theme-text)" }}>
                  {new Date(msg.createdAt).toLocaleDateString([], { month: "short", day: "numeric" })}
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {!msg.isRead && (
                    <button
                      onClick={() => void markMessageRead(msg.id)}
                      className="text-xs font-bold px-2 py-1 rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                      style={{ backgroundColor: "rgba(0,0,0,0.05)", color: "var(--theme-secondary)" }}
                      title="Mark as read"
                    >
                      ✓ Read
                    </button>
                  )}
                  <button
                    onClick={() => void deleteMessage(msg.id)}
                    className="text-xs px-2 py-1 rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                    style={{ color: "var(--theme-primary)", backgroundColor: "rgba(232,53,59,0.08)" }}
                    title="Delete"
                  >
                    ✕
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
