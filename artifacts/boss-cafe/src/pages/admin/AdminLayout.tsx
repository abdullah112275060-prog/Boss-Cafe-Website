import { useState } from "react";
import { Link, useLocation, Redirect } from "wouter";
import {
  LayoutDashboard,
  UtensilsCrossed,
  Palette,
  Info,
  ShoppingBag,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useAdmin } from "@/context/AdminContext";

const navItems = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Menu Manager", href: "/admin/menu", icon: UtensilsCrossed },
  { label: "Theme Settings", href: "/admin/themes", icon: Palette },
  { label: "Restaurant Info", href: "/admin/info", icon: Info },
  { label: "Orders", href: "/admin/orders", icon: ShoppingBag },
];

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const { isAuthenticated, logout, restaurantInfo } = useAdmin();
  const [location, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!isAuthenticated) {
    return <Redirect to="/admin/login" />;
  }

  const handleLogout = () => {
    logout();
    setLocation("/admin/login");
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-6 py-6 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
        <div className="text-xl font-black tracking-widest">
          <span style={{ color: "var(--theme-primary)" }}>BOSS</span>
          <span style={{ color: "var(--theme-accent)" }}>CAFÉ</span>
        </div>
        <div className="text-xs opacity-40 text-white mt-0.5 uppercase tracking-widest">Admin Panel</div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const active = location === item.href || location.startsWith(item.href + "/");
          return (
            <Link key={item.href} href={item.href}>
              <div
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-150 text-sm font-semibold"
                style={{
                  backgroundColor: active ? "var(--theme-primary)" : "transparent",
                  color: active ? "white" : "rgba(255,255,255,0.6)",
                }}
                onClick={() => setSidebarOpen(false)}
                data-testid={`link-admin-nav-${item.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <item.icon size={17} />
                {item.label}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Restaurant status + Logout */}
      <div className="px-3 py-4 border-t" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
        <div className="px-3 py-2 mb-2">
          <div className="text-xs font-bold uppercase tracking-wide opacity-40 text-white mb-1">{restaurantInfo.name}</div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-150 text-sm font-semibold text-red-400 hover:bg-red-500/10"
          data-testid="button-admin-logout"
        >
          <LogOut size={17} />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: "var(--theme-background)" }}>
      {/* Desktop Sidebar */}
      <aside
        className="hidden lg:flex flex-col w-60 shrink-0"
        style={{ backgroundColor: "var(--theme-secondary)" }}
      >
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <aside
            className="relative flex flex-col w-64 h-full"
            style={{ backgroundColor: "var(--theme-secondary)" }}
          >
            <button
              className="absolute top-4 right-4 text-white/60 hover:text-white cursor-pointer"
              onClick={() => setSidebarOpen(false)}
              data-testid="button-close-sidebar"
            >
              <X size={20} />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar (mobile) */}
        <header
          className="lg:hidden flex items-center gap-4 px-4 py-3 border-b"
          style={{ borderColor: "rgba(0,0,0,0.08)", backgroundColor: "white" }}
        >
          <button
            onClick={() => setSidebarOpen(true)}
            className="cursor-pointer"
            style={{ color: "var(--theme-secondary)" }}
            data-testid="button-open-sidebar"
          >
            <Menu size={22} />
          </button>
          <span className="font-black text-lg">
            <span style={{ color: "var(--theme-primary)" }}>BOSS</span>
            <span style={{ color: "var(--theme-accent)" }}>CAFÉ</span>
          </span>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
