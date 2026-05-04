import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, RefreshCw, Trash2, ChevronDown, ChevronUp, Bike, UtensilsCrossed } from "lucide-react";
import { useAdmin, Order } from "@/context/AdminContext";

const statusColors: Record<Order["status"], { bg: string; text: string }> = {
  pending: { bg: "rgba(251,191,36,0.15)", text: "#b45309" },
  preparing: { bg: "rgba(59,130,246,0.12)", text: "#1d4ed8" },
  ready: { bg: "rgba(16,185,129,0.12)", text: "#065f46" },
  delivered: { bg: "rgba(156,163,175,0.15)", text: "#4b5563" },
};

const statusOptions: Order["status"][] = ["pending", "preparing", "ready", "delivered"];

const statusLabel: Record<Order["status"], string> = {
  pending: "Pending",
  preparing: "Preparing",
  ready: "Ready",
  delivered: "Delivered",
};

export default function OrdersPage() {
  const { orders, ordersLoading, refreshOrders, updateOrderStatus, deleteOrder, todayOrderCount } = useAdmin();
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const totals = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const active = orders.filter((o) => o.status === "pending" || o.status === "preparing").length;
  const delivered = orders.filter((o) => o.status === "delivered").length;

  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this order? This cannot be undone.")) return;
    setDeletingId(id);
    await deleteOrder(id);
    setDeletingId(null);
  };

  return (
    <div data-testid="page-orders">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black" style={{ color: "var(--theme-secondary)" }}>Orders</h1>
          <p className="text-sm opacity-50 mt-1" style={{ color: "var(--theme-text)" }}>Live order management</p>
        </div>
        <button
          onClick={() => void refreshOrders()}
          disabled={ordersLoading}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all hover:scale-105 disabled:opacity-50"
          style={{ backgroundColor: "var(--theme-secondary)", color: "white" }}
        >
          <RefreshCw size={13} className={ordersLoading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Orders", value: todayOrderCount, color: "var(--theme-primary)" },
          { label: "Revenue", value: `PKR ${totals.toLocaleString()}`, color: "#10b981" },
          { label: "Active", value: active, color: "#3b82f6" },
          { label: "Delivered", value: delivered, color: "#6b7280" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            className="rounded-2xl p-4 shadow-sm"
            style={{ backgroundColor: "white", border: "1.5px solid rgba(0,0,0,0.06)" }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <div className="text-xl font-black" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs opacity-50 mt-0.5 uppercase tracking-wide" style={{ color: "var(--theme-text)" }}>{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Orders list */}
      <motion.div
        className="rounded-2xl shadow-sm overflow-hidden"
        style={{ backgroundColor: "white", border: "1.5px solid rgba(0,0,0,0.06)" }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.24 }}
      >
        <div className="px-6 py-4 border-b flex items-center justify-between" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
          <div className="flex items-center gap-2">
            <ShoppingBag size={16} style={{ color: "var(--theme-primary)" }} />
            <h2 className="font-black text-sm uppercase tracking-wide" style={{ color: "var(--theme-secondary)" }}>
              All Orders
            </h2>
          </div>
          <span className="text-xs opacity-50" style={{ color: "var(--theme-text)" }}>
            {delivered}/{todayOrderCount} delivered
          </span>
        </div>

        {orders.length === 0 ? (
          <div className="py-16 text-center">
            <ShoppingBag size={32} className="mx-auto mb-3 opacity-20" />
            <p className="text-sm opacity-40" style={{ color: "var(--theme-text)" }}>
              {ordersLoading ? "Loading orders..." : "No orders yet. Orders placed online will appear here."}
            </p>
          </div>
        ) : (
          <div className="divide-y" style={{ borderColor: "rgba(0,0,0,0.05)" }}>
            <AnimatePresence>
              {orders.map((order, i) => (
                <motion.div
                  key={order.id}
                  layout
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10, height: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="border-b last:border-b-0"
                  style={{ borderColor: "rgba(0,0,0,0.05)", opacity: deletingId === order.id ? 0.4 : 1 }}
                >
                  {/* Main row */}
                  <div className="px-5 py-4 flex flex-wrap gap-3 items-center">
                    {/* Order ID + type */}
                    <div className="min-w-[100px]">
                      <div className="font-mono text-xs font-black" style={{ color: "var(--theme-secondary)" }}>{order.orderId}</div>
                      <div className="flex items-center gap-1 mt-0.5">
                        {order.orderType === "dine-in" ? (
                          <UtensilsCrossed size={10} style={{ color: "#6b7280" }} />
                        ) : (
                          <Bike size={10} style={{ color: "#6b7280" }} />
                        )}
                        <span className="text-xs opacity-50" style={{ color: "var(--theme-text)" }}>
                          {order.orderType === "dine-in" ? "Dine-In" : "Delivery"}
                        </span>
                      </div>
                    </div>

                    {/* Customer */}
                    <div className="flex-1 min-w-[120px]">
                      <div className="text-sm font-bold" style={{ color: "var(--theme-secondary)" }}>{order.customerName}</div>
                      <div className="text-xs opacity-50" style={{ color: "var(--theme-text)" }}>{order.customerPhone}</div>
                    </div>

                    {/* Total */}
                    <div className="font-black text-sm" style={{ color: "var(--theme-primary)" }}>
                      PKR {order.totalAmount.toLocaleString()}
                    </div>

                    {/* Time */}
                    <div className="text-xs opacity-50 hidden sm:block" style={{ color: "var(--theme-text)" }}>
                      {new Date(order.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </div>

                    {/* Status select */}
                    <select
                      value={order.status}
                      onChange={(e) => void updateOrderStatus(order.id, e.target.value as Order["status"])}
                      className="text-xs font-bold px-2.5 py-1.5 rounded-lg cursor-pointer outline-none border-0"
                      style={{
                        backgroundColor: statusColors[order.status].bg,
                        color: statusColors[order.status].text,
                      }}
                    >
                      {statusOptions.map((s) => (
                        <option key={s} value={s}>{statusLabel[s]}</option>
                      ))}
                    </select>

                    {/* Expand + Delete */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setExpandedId(expandedId === order.id ? null : order.id)}
                        className="p-1.5 rounded-lg cursor-pointer opacity-40 hover:opacity-70 transition-opacity"
                        title="View details"
                      >
                        {expandedId === order.id ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                      </button>
                      <button
                        onClick={() => void handleDelete(order.id)}
                        disabled={deletingId === order.id}
                        className="p-1.5 rounded-lg cursor-pointer opacity-40 hover:opacity-70 transition-opacity disabled:opacity-20"
                        title="Delete order"
                      >
                        <Trash2 size={15} style={{ color: "var(--theme-primary)" }} />
                      </button>
                    </div>
                  </div>

                  {/* Expanded details */}
                  <AnimatePresence>
                    {expandedId === order.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs" style={{ backgroundColor: "rgba(0,0,0,0.01)" }}>
                          {/* Contact info */}
                          <div className="space-y-1">
                            <p className="font-bold uppercase tracking-wide opacity-40 mb-2" style={{ color: "var(--theme-text)" }}>Contact</p>
                            {order.customerEmail && <p style={{ color: "var(--theme-text)" }}>📧 {order.customerEmail}</p>}
                            {order.customerWhatsapp && <p style={{ color: "var(--theme-text)" }}>💬 WhatsApp: {order.customerWhatsapp}</p>}
                            {order.deliveryAddress && <p style={{ color: "var(--theme-text)" }}>📍 {order.deliveryAddress}</p>}
                            <p style={{ color: "var(--theme-text)" }}>🕐 {new Date(order.createdAt).toLocaleString()}</p>
                          </div>
                          {/* Items */}
                          <div>
                            <p className="font-bold uppercase tracking-wide opacity-40 mb-2" style={{ color: "var(--theme-text)" }}>Items</p>
                            <ul className="space-y-1">
                              {order.items.map((item, j) => (
                                <li key={j} className="flex justify-between" style={{ color: "var(--theme-text)" }}>
                                  <span>{item.name} × {item.quantity}</span>
                                  <span className="font-bold" style={{ color: "var(--theme-primary)" }}>PKR {(item.price * item.quantity).toLocaleString()}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </motion.div>
    </div>
  );
}
