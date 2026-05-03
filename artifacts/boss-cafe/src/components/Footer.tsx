import { Link } from "wouter";
import { MapPin, Phone, Clock } from "lucide-react";
import { SiFacebook, SiInstagram, SiX } from "react-icons/si";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Order Online", href: "/order" },
];

export default function Footer() {
  return (
    <footer
      className="mt-auto"
      style={{ backgroundColor: "var(--theme-secondary)", color: "rgba(255,255,255,0.85)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="text-3xl font-black tracking-widest mb-3">
              <span style={{ color: "var(--theme-primary)" }}>BOSS</span>
              <span style={{ color: "var(--theme-accent)" }}>CAFÉ</span>
            </div>
            <p className="text-sm leading-relaxed opacity-70 mb-4">
              Premium Pakistani fast food. Bold flavours, fresh ingredients, and unforgettable experiences — since 2015.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-social-facebook"
                className="opacity-70 hover:opacity-100 transition-opacity"
                style={{ color: "var(--theme-accent)" }}
              >
                <SiFacebook size={20} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-social-instagram"
                className="opacity-70 hover:opacity-100 transition-opacity"
                style={{ color: "var(--theme-accent)" }}
              >
                <SiInstagram size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-social-twitter"
                className="opacity-70 hover:opacity-100 transition-opacity"
                style={{ color: "var(--theme-accent)" }}
              >
                <SiX size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className="text-sm font-bold uppercase tracking-widest mb-4"
              style={{ color: "var(--theme-accent)" }}
            >
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}>
                    <span className="text-sm opacity-70 hover:opacity-100 cursor-pointer transition-opacity hover:text-white">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="text-sm font-bold uppercase tracking-widest mb-4"
              style={{ color: "var(--theme-accent)" }}
            >
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 opacity-70" style={{ color: "var(--theme-accent)" }} />
                <span className="text-sm opacity-70">Main Boulevard, Gulberg III, Lahore, Pakistan</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="shrink-0 opacity-70" style={{ color: "var(--theme-accent)" }} />
                <span className="text-sm opacity-70">+92 42 3571 0000</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={16} className="shrink-0 opacity-70" style={{ color: "var(--theme-accent)" }} />
                <span className="text-sm opacity-70">Mon–Sun: 11:00 AM – 1:00 AM</span>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-10 pt-6 border-t text-center text-xs opacity-50"
          style={{ borderColor: "rgba(255,255,255,0.1)" }}
        >
          © 2024 Boss Cafe. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
