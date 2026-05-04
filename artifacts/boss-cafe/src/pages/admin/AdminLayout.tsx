import { useState } from "react";
import { Link, useLocation, Redirect } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  UtensilsCrossed,
  Palette,
  Info,
  ShoppingBag,
  LogOut,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import { useAdmin } from "@/context/AdminContext";

const navItems = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Menu Manager", href: "/admin/menu", icon: UtensilsCrossed },
  { label: "Orders", href: "/admin/orders", icon: ShoppingBag },
  { label: "Theme Settings", href: "/admin/themes", icon: Palette },
  { label: "Restaurant Info", href: "/admin/info", icon: Info },
];

interface AdminLayoutProps { children: React.ReactNode }

export default function AdminLayout({ children }: AdminLayoutProps) {
  const { isAuthenticated, logout, restaurantInfo, orders } = useAdmin();
  const [location, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!isAuthenticated) return <Redirect to="/admin/login" />;

  const handleLogout = () => { logout(); setLocation("/admin/login"); };

  const pendingCount = orders.filter((o) => o.status === "pending").length;

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-6 py-6 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
        <motion.div
          className="text-2xl font-black tracking-widest mb-0.5"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span style={{ color: "var(--theme-primary)" }}>Boss</span>
          <span style={{ color: "var(--theme-accent)" }}>Cafe</span>
        </motion.div>
        <div className="text-xs opacity-35 text-white uppercase tracking-widest">Admin Panel</div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map((item, i) => {
          const active = location === item.href || location.startsWith(item.href + "/");
          return (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
            >
              <Link href={item.href}>
                <motion.div
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-sm font-semibold relative"
                  style={{
                    backgroundColor: active ? "var(--theme-primary)" : "transparent",
                    color: active ? "white" : "rgba(255,255,255,0.55)",
                  }}
                  whileHover={{ backgroundColor: active ? "var(--theme-primary)" : "rgba(255,255,255,0.07)", color: "white" }}
                  onClick={() => setSidebarOpen(false)}
                  data-testid={`link-admin-nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <item.icon size={17} />
                  <span className="flex-1">{item.label}</span>
                  {/* Badge for pending orders */}
                  {item.label === "Orders" && pendingCount > 0 && (
                    <span className="text-xs font-black px-1.5 py-0.5 rounded-full" style={{ backgroundColor: active ? "rgba(255,255,255,0.3)" : "var(--theme-primary)", color: "white", minWidth: 20, textAlign: "center" }}>
                      {pendingCount}
                    </span>
                  )}
                  {active && <ChevronRight size={14} className="opacity-60" />}
                </motion.div>
              </Link>
            </motion.div>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-4 border-t" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
        <div className="px-3 py-2 mb-1 rounded-xl" style={{ backgroundColor: "rgba(255,255,255,0.04)" }}>
          <div className="text-xs font-bold text-white opacity-50 uppercase tracking-wide truncate">{restaurantInfo.name}</div>
          <div className="text-xs text-white/30 truncate">{restaurantInfo.email}</div>
        </div>
        <motion.button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-sm font-semibold"
          style={{ color: "#f87171" }}
          whileHover={{ backgroundColor: "rgba(239,68,68,0.1)", color: "#ef4444" }}
          data-testid="button-admin-logout"
        >
          <LogOut size={17} />
          Logout
        </motion.button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: "var(--theme-background)" }}>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 shrink-0" style={{ backgroundColor: "var(--theme-secondary)" }}>
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              className="relative flex flex-col w-64 h-full"
              style={{ backgroundColor: "var(--theme-secondary)" }}
              initial={{ x: -264 }}
              animate={{ x: 0 }}
              exit={{ x: -264 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <button className="absolute top-4 right-4 text-white/60 hover:text-white cursor-pointer" onClick={() => setSidebarOpen(false)} data-testid="button-close-sidebar">
                <X size={20} />
              </button>
              <SidebarContent />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile topbar */}
        <header className="lg:hidden flex items-center gap-4 px-4 py-3 border-b shadow-sm" style={{ borderColor: "rgba(0,0,0,0.08)", backgroundColor: "white" }}>
          <button onClick={() => setSidebarOpen(true)} className="cursor-pointer" style={{ color: "var(--theme-secondary)" }} data-testid="button-open-sidebar">
            <Menu size={22} />
          </button>
          <span className="font-black text-xl">
            <span style={{ color: "var(--theme-primary)" }}>Boss</span>
            <span style={{ color: "var(--theme-accent)" }}>Cafe</span>
          </span>
          {pendingCount > 0 && (
            <span className="ml-auto text-xs font-black px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: "var(--theme-primary)" }}>
              {pendingCount} pending
            </span>
          )}
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          <motion.div
            key={location}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
