import { motion } from "framer-motion";
import { UtensilsCrossed, Tag, ShoppingBag, Power } from "lucide-react";
import { useAdmin } from "@/context/AdminContext";

export default function AdminDashboard() {
  const { menuItems, todayOrderCount, isRestaurantOpen, toggleRestaurantOpen } = useAdmin();

  const categories = new Set(menuItems.map((i) => i.category)).size;

  const stats = [
    {
      label: "Total Menu Items",
      value: menuItems.length,
      icon: UtensilsCrossed,
      color: "var(--theme-primary)",
    },
    {
      label: "Active Categories",
      value: categories,
      icon: Tag,
      color: "var(--theme-accent)",
    },
    {
      label: "Today's Orders",
      value: todayOrderCount,
      icon: ShoppingBag,
      color: "#10b981",
    },
  ];

  return (
    <div data-testid="page-admin-dashboard">
      <div className="mb-8">
        <h1 className="text-2xl font-black" style={{ color: "var(--theme-secondary)" }}>Dashboard</h1>
        <p className="text-sm opacity-50 mt-1" style={{ color: "var(--theme-text)" }}>Overview of your restaurant</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            className="rounded-2xl p-5 shadow-sm"
            style={{ backgroundColor: "white", border: "1.5px solid rgba(0,0,0,0.06)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            data-testid={`stat-card-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
              style={{ backgroundColor: stat.color + "18" }}
            >
              <stat.icon size={20} style={{ color: stat.color }} />
            </div>
            <div className="text-3xl font-black" style={{ color: "var(--theme-secondary)" }}>{stat.value}</div>
            <div className="text-xs opacity-50 mt-1 uppercase tracking-wide" style={{ color: "var(--theme-text)" }}>{stat.label}</div>
          </motion.div>
        ))}

        {/* Restaurant Open/Closed toggle card */}
        <motion.div
          className="rounded-2xl p-5 shadow-sm"
          style={{ backgroundColor: "white", border: "1.5px solid rgba(0,0,0,0.06)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24 }}
          data-testid="stat-card-restaurant-status"
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
            style={{ backgroundColor: (isRestaurantOpen ? "#10b981" : "#ef4444") + "18" }}
          >
            <Power size={20} style={{ color: isRestaurantOpen ? "#10b981" : "#ef4444" }} />
          </div>
          <div className="text-xl font-black" style={{ color: isRestaurantOpen ? "#10b981" : "#ef4444" }}>
            {isRestaurantOpen ? "Open" : "Closed"}
          </div>
          <div className="text-xs opacity-50 mt-1 uppercase tracking-wide mb-3" style={{ color: "var(--theme-text)" }}>
            Restaurant Status
          </div>
          <button
            onClick={toggleRestaurantOpen}
            className="w-full py-1.5 rounded-lg text-xs font-bold text-white cursor-pointer transition-all"
            style={{ backgroundColor: isRestaurantOpen ? "#ef4444" : "#10b981" }}
            data-testid="button-toggle-restaurant-status"
          >
            {isRestaurantOpen ? "Close Restaurant" : "Open Restaurant"}
          </button>
        </motion.div>
      </div>

      {/* Quick summary table */}
      <motion.div
        className="rounded-2xl shadow-sm overflow-hidden"
        style={{ backgroundColor: "white", border: "1.5px solid rgba(0,0,0,0.06)" }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="px-6 py-4 border-b" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
          <h2 className="font-black text-sm uppercase tracking-wide" style={{ color: "var(--theme-secondary)" }}>
            Items by Category
          </h2>
        </div>
        <div className="divide-y" style={{ borderColor: "rgba(0,0,0,0.04)" }}>
          {(["Burgers", "Drinks", "Deals", "Desserts", "Sides"] as const).map((cat) => {
            const count = menuItems.filter((i) => i.category === cat).length;
            const pct = menuItems.length ? Math.round((count / menuItems.length) * 100) : 0;
            return (
              <div key={cat} className="px-6 py-3 flex items-center gap-4" data-testid={`category-row-${cat.toLowerCase()}`}>
                <span className="text-sm font-semibold w-24" style={{ color: "var(--theme-secondary)" }}>{cat}</span>
                <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${pct}%`, backgroundColor: "var(--theme-primary)" }}
                  />
                </div>
                <span className="text-xs font-bold w-16 text-right opacity-60" style={{ color: "var(--theme-text)" }}>
                  {count} items
                </span>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
