import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useAdmin, Order } from "@/context/AdminContext";

const statusColors: Record<Order["status"], { bg: string; text: string }> = {
  Pending: { bg: "rgba(251,191,36,0.15)", text: "#b45309" },
  Preparing: { bg: "rgba(59,130,246,0.12)", text: "#1d4ed8" },
  Ready: { bg: "rgba(16,185,129,0.12)", text: "#065f46" },
  Delivered: { bg: "rgba(156,163,175,0.15)", text: "#4b5563" },
};

const statusOptions: Order["status"][] = ["Pending", "Preparing", "Ready", "Delivered"];

export default function OrdersPage() {
  const { orders, updateOrderStatus, todayOrderCount } = useAdmin();

  const totals = orders.reduce((sum, o) => sum + o.total, 0);
  const delivered = orders.filter((o) => o.status === "Delivered").length;
  const pending = orders.filter((o) => o.status === "Pending" || o.status === "Preparing").length;

  return (
    <div data-testid="page-orders">
      <div className="mb-6">
        <h1 className="text-2xl font-black" style={{ color: "var(--theme-secondary)" }}>Orders</h1>
        <p className="text-sm opacity-50 mt-1" style={{ color: "var(--theme-text)" }}>Today's order activity</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: "Total Orders", value: todayOrderCount, color: "var(--theme-primary)" },
          { label: "Total Revenue", value: `PKR ${totals.toLocaleString()}`, color: "#10b981" },
          { label: "Active Orders", value: pending, color: "#3b82f6" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            className="rounded-2xl p-4 shadow-sm"
            style={{ backgroundColor: "white", border: "1.5px solid rgba(0,0,0,0.06)" }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            data-testid={`order-stat-${s.label.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <div className="text-2xl font-black" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs opacity-50 mt-0.5 uppercase tracking-wide" style={{ color: "var(--theme-text)" }}>{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Orders table */}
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
              Today's Orders
            </h2>
          </div>
          <span className="text-xs opacity-50" style={{ color: "var(--theme-text)" }}>
            {delivered}/{todayOrderCount} delivered
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm" data-testid="orders-table">
            <thead>
              <tr style={{ backgroundColor: "rgba(0,0,0,0.02)", borderBottom: "1.5px solid rgba(0,0,0,0.06)" }}>
                {["Order ID", "Customer", "Items", "Total", "Time", "Status"].map((h) => (
                  <th
                    key={h}
                    className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wide opacity-50"
                    style={{ color: "var(--theme-text)" }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map((order, i) => (
                <motion.tr
                  key={order.id}
                  className="border-b last:border-b-0"
                  style={{ borderColor: "rgba(0,0,0,0.05)" }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  data-testid={`order-row-${order.id}`}
                >
                  <td className="px-5 py-3 font-mono text-xs font-bold" style={{ color: "var(--theme-secondary)" }}>
                    {order.id}
                  </td>
                  <td className="px-5 py-3 font-semibold" style={{ color: "var(--theme-secondary)" }}>
                    {order.customerName}
                  </td>
                  <td className="px-5 py-3 text-xs opacity-60 max-w-[220px]" style={{ color: "var(--theme-text)" }}>
                    <span className="line-clamp-2">{order.items}</span>
                  </td>
                  <td className="px-5 py-3 font-black text-sm" style={{ color: "var(--theme-primary)" }}>
                    PKR {order.total.toLocaleString()}
                  </td>
                  <td className="px-5 py-3 text-xs opacity-60" style={{ color: "var(--theme-text)" }}>
                    {order.time}
                  </td>
                  <td className="px-5 py-3">
                    <select
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order.id, e.target.value as Order["status"])}
                      className="text-xs font-bold px-2.5 py-1.5 rounded-lg cursor-pointer outline-none border-0"
                      style={{
                        backgroundColor: statusColors[order.status].bg,
                        color: statusColors[order.status].text,
                      }}
                      data-testid={`select-order-status-${order.id}`}
                    >
                      {statusOptions.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
