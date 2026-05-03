import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ShoppingCart } from "lucide-react";
import { useTheme, ThemeName } from "@/context/ThemeContext";
import { useCart } from "@/context/CartContext";
import { useAdmin } from "@/context/AdminContext";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const themeColors: Record<ThemeName, { dot: string; label: string }> = {
  classic: { dot: "#E63946", label: "Classic Red" },
  dark: { dot: "#E94560", label: "Dark Luxury" },
  fresh: { dot: "#2D6A4F", label: "Fresh Green" },
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const { itemCount } = useCart();
  const { restaurantInfo, isRestaurantOpen } = useAdmin();
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled || mobileOpen ? "var(--theme-secondary)" : "transparent",
        boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.15)" : "none",
      }}
      data-testid="navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" data-testid="link-logo">
            <div className="flex items-center gap-2 cursor-pointer">
              <span className="text-2xl lg:text-3xl font-black tracking-widest" style={{ color: "var(--theme-primary)" }}>
                BOSS
              </span>
              <span className="text-2xl lg:text-3xl font-black tracking-widest" style={{ color: "var(--theme-accent)" }}>
                CAFÉ
              </span>
              {/* Live status indicator */}
              <span
                className="hidden sm:flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full ml-1"
                style={{
                  backgroundColor: isRestaurantOpen ? "rgba(16,185,129,0.2)" : "rgba(239,68,68,0.2)",
                  color: isRestaurantOpen ? "#10b981" : "#ef4444",
                }}
                data-testid="text-restaurant-status"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: isRestaurantOpen ? "#10b981" : "#ef4444" }}
                />
                {isRestaurantOpen ? "Open" : "Closed"}
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} data-testid={`link-nav-${link.label.toLowerCase()}`}>
                <span
                  className="text-sm font-semibold tracking-wide uppercase cursor-pointer transition-colors duration-200"
                  style={{
                    color: location === link.href ? "var(--theme-accent)" : "#ffffff",
                    opacity: location === link.href ? 1 : 0.85,
                  }}
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </div>

          {/* Right: Theme Switcher + Order */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2" data-testid="theme-switcher">
              {(Object.keys(themeColors) as ThemeName[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setTheme(t)}
                  title={themeColors[t].label}
                  data-testid={`button-theme-${t}`}
                  className="rounded-full transition-all duration-200 cursor-pointer"
                  style={{
                    width: theme === t ? 18 : 14,
                    height: theme === t ? 18 : 14,
                    backgroundColor: themeColors[t].dot,
                    border: theme === t ? "3px solid white" : "2px solid rgba(255,255,255,0.4)",
                    outline: theme === t ? `2px solid ${themeColors[t].dot}` : "none",
                    outlineOffset: 2,
                  }}
                />
              ))}
            </div>
            <Link href="/order" data-testid="link-order-now">
              <button
                className="relative px-5 py-2 rounded-full text-sm font-bold tracking-wide text-white transition-all duration-200 hover:scale-105 cursor-pointer"
                style={{ backgroundColor: "var(--theme-primary)" }}
                data-testid="button-order-now"
              >
                Order Now
                {itemCount > 0 && (
                  <span
                    className="absolute -top-2 -right-2 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
                    style={{ backgroundColor: "var(--theme-accent)", color: "var(--theme-secondary)", fontSize: 10 }}
                  >
                    {itemCount}
                  </span>
                )}
              </button>
            </Link>
          </div>

          {/* Mobile */}
          <div className="flex md:hidden items-center gap-3">
            <Link href="/order" data-testid="link-mobile-cart">
              <button className="relative text-white p-1 cursor-pointer" data-testid="button-mobile-cart">
                <ShoppingCart size={22} />
                {itemCount > 0 && (
                  <span
                    className="absolute -top-1 -right-1 text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center"
                    style={{ backgroundColor: "var(--theme-accent)", color: "var(--theme-secondary)", fontSize: 10 }}
                  >
                    {itemCount}
                  </span>
                )}
              </button>
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="text-white p-1 cursor-pointer"
              data-testid="button-hamburger"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10" style={{ backgroundColor: "var(--theme-secondary)" }}>
          <div className="px-4 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} data-testid={`link-mobile-nav-${link.label.toLowerCase()}`}>
                <span
                  className="block text-sm font-semibold tracking-wide uppercase cursor-pointer transition-colors"
                  style={{ color: location === link.href ? "var(--theme-accent)" : "#ffffff" }}
                >
                  {link.label}
                </span>
              </Link>
            ))}
            <Link href="/order" data-testid="link-mobile-order">
              <button
                className="w-full py-2 rounded-full text-sm font-bold text-white cursor-pointer"
                style={{ backgroundColor: "var(--theme-primary)" }}
              >
                Order Now
              </button>
            </Link>
            <div className="flex items-center gap-3 pt-1" data-testid="theme-switcher-mobile">
              <span className="text-xs text-white/60 uppercase tracking-wide">Theme</span>
              {(Object.keys(themeColors) as ThemeName[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setTheme(t)}
                  data-testid={`button-mobile-theme-${t}`}
                  className="rounded-full transition-all duration-200 cursor-pointer"
                  style={{
                    width: theme === t ? 20 : 16,
                    height: theme === t ? 20 : 16,
                    backgroundColor: themeColors[t].dot,
                    border: theme === t ? "3px solid white" : "2px solid rgba(255,255,255,0.4)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
