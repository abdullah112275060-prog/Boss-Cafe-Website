import { Link } from "wouter";
import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { SiFacebook, SiInstagram, SiX } from "react-icons/si";
import { useAdmin } from "@/context/AdminContext";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Order Online", href: "/order" },
];

export default function Footer() {
  const { restaurantInfo } = useAdmin();

  return (
    <footer className="mt-auto" style={{ backgroundColor: "var(--theme-secondary)", color: "rgba(255,255,255,0.85)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="text-3xl font-black tracking-widest mb-3">
              <span style={{ color: "var(--theme-primary)" }}>BOSS</span>
              <span style={{ color: "var(--theme-accent)" }}>CAFÉ</span>
            </div>
            <p className="text-sm leading-relaxed opacity-70 mb-4">
              {restaurantInfo.tagline} — Premium Pakistani fast food, fresh ingredients, and unforgettable experiences since 2015.
            </p>
            <div className="flex items-center gap-4">
              <a href={restaurantInfo.facebook} target="_blank" rel="noopener noreferrer" data-testid="link-social-facebook"
                className="opacity-70 hover:opacity-100 transition-opacity" style={{ color: "var(--theme-accent)" }}>
                <SiFacebook size={20} />
              </a>
              <a href={restaurantInfo.instagram} target="_blank" rel="noopener noreferrer" data-testid="link-social-instagram"
                className="opacity-70 hover:opacity-100 transition-opacity" style={{ color: "var(--theme-accent)" }}>
                <SiInstagram size={20} />
              </a>
              <a href={restaurantInfo.twitter} target="_blank" rel="noopener noreferrer" data-testid="link-social-twitter"
                className="opacity-70 hover:opacity-100 transition-opacity" style={{ color: "var(--theme-accent)" }}>
                <SiX size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: "var(--theme-accent)" }}>
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, "-")}`}>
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
            <h3 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: "var(--theme-accent)" }}>
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 opacity-70" style={{ color: "var(--theme-accent)" }} />
                <span className="text-sm opacity-70">{restaurantInfo.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="shrink-0 opacity-70" style={{ color: "var(--theme-accent)" }} />
                <span className="text-sm opacity-70">{restaurantInfo.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="shrink-0 opacity-70" style={{ color: "var(--theme-accent)" }} />
                <span className="text-sm opacity-70">{restaurantInfo.email}</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={16} className="shrink-0 opacity-70" style={{ color: "var(--theme-accent)" }} />
                <span className="text-sm opacity-70">{restaurantInfo.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t text-center text-xs opacity-50" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
          © 2024 {restaurantInfo.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
