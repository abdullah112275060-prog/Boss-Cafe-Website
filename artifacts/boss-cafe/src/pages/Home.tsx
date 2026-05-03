import { Link } from "wouter";
import { motion } from "framer-motion";
import { Star, MapPin, Clock, ChevronRight } from "lucide-react";
import { menuData } from "@/data/menuData";
import FoodCard from "@/components/FoodCard";

const featuredIds = ["dl2", "dl3", "b3", "dl6"];
const featured = menuData.filter((item) => featuredIds.includes(item.id));

const categories = [
  { name: "Burgers", emoji: "🍔", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400", count: 7 },
  { name: "Deals", emoji: "🎯", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400", count: 6 },
  { name: "Drinks", emoji: "🥤", image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400", count: 7 },
  { name: "Desserts", emoji: "🍰", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400", count: 6 },
];

const testimonials = [
  { name: "Ayesha R.", text: "Best burger in Lahore, hands down. The Double Smash is absolutely incredible!", stars: 5 },
  { name: "Usman K.", text: "Family Feast deal is unbeatable value. We order every weekend!", stars: 5 },
  { name: "Sara M.", text: "Love the Choco Lava. The staff is always friendly and the food is always fresh.", stars: 5 },
  { name: "Ali H.", text: "Student Deal saved my wallet in university. Still my go-to spot.", stars: 5 },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        data-testid="section-hero"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1600)",
          }}
        />
        <div className="absolute inset-0" style={{ backgroundColor: "rgba(0,0,0,0.65)" }} />

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <span
              className="inline-block text-xs font-bold tracking-[0.3em] uppercase px-4 py-2 rounded-full mb-6"
              style={{ backgroundColor: "var(--theme-primary)", color: "white" }}
            >
              Pakistan's Finest Fast Food
            </span>
          </motion.div>

          <motion.h1
            className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-4"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          >
            Welcome to{" "}
            <span style={{ color: "var(--theme-primary)" }}>Boss</span>
            <span style={{ color: "var(--theme-accent)" }}>Café</span>
          </motion.h1>

          <motion.p
            className="text-xl sm:text-2xl font-light tracking-wide mb-10 opacity-90"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          >
            Taste the Difference
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: "easeOut" }}
          >
            <Link href="/order" data-testid="link-hero-order">
              <button
                className="px-8 py-4 rounded-full text-base font-bold text-white transition-all duration-200 hover:scale-105 hover:shadow-2xl cursor-pointer"
                style={{ backgroundColor: "var(--theme-primary)" }}
                data-testid="button-hero-order"
              >
                Order Now
              </button>
            </Link>
            <Link href="/menu" data-testid="link-hero-menu">
              <button
                className="px-8 py-4 rounded-full text-base font-bold border-2 border-white text-white hover:bg-white transition-all duration-200 hover:scale-105 cursor-pointer"
                style={{ color: "white" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color = "var(--theme-secondary)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color = "white";
                }}
                data-testid="button-hero-view-menu"
              >
                View Menu
              </button>
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center pt-2">
            <div className="w-1 h-2 rounded-full bg-white/60" />
          </div>
        </motion.div>
      </section>

      {/* Stats bar */}
      <section
        className="py-6"
        style={{ backgroundColor: "var(--theme-primary)" }}
      >
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-3 gap-4 text-white text-center">
          {[
            { value: "12+", label: "Locations" },
            { value: "50K+", label: "Happy Customers" },
            { value: "Since 2015", label: "Serving Lahore" },
          ].map((stat) => (
            <div key={stat.label} data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
              <div className="text-2xl font-black">{stat.value}</div>
              <div className="text-xs opacity-80 uppercase tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 px-4" data-testid="section-categories">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl font-black mb-3" style={{ color: "var(--theme-secondary)" }}>
              Explore Our Menu
            </h2>
            <p className="opacity-60" style={{ color: "var(--theme-text)" }}>Fresh, bold, and made to order</p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link href="/menu" data-testid={`link-category-${cat.name.toLowerCase()}`}>
                  <div className="relative overflow-hidden rounded-2xl cursor-pointer group h-48 shadow-md hover:shadow-xl transition-all duration-300">
                    <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                      <div className="font-black text-lg">{cat.name}</div>
                      <div className="text-xs opacity-70">{cat.count} items</div>
                    </div>
                    <div
                      className="absolute top-3 right-3 text-xs font-bold px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ backgroundColor: "var(--theme-accent)", color: "var(--theme-secondary)" }}
                    >
                      View All
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Items */}
      <section className="py-20 px-4" style={{ backgroundColor: "rgba(0,0,0,0.03)" }} data-testid="section-featured">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="flex items-center justify-between mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <h2 className="text-3xl sm:text-4xl font-black" style={{ color: "var(--theme-secondary)" }}>
                Fan Favourites
              </h2>
              <p className="opacity-60 mt-1" style={{ color: "var(--theme-text)" }}>Our most-loved items</p>
            </div>
            <Link href="/menu" data-testid="link-view-all-menu">
              <button
                className="flex items-center gap-1 text-sm font-bold transition-colors cursor-pointer"
                style={{ color: "var(--theme-primary)" }}
                data-testid="button-view-all-menu"
              >
                View All <ChevronRight size={16} />
              </button>
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <FoodCard item={item} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Boss Cafe */}
      <section className="py-20 px-4" data-testid="section-why-us">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-3xl sm:text-4xl font-black text-center mb-12"
            style={{ color: "var(--theme-secondary)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Why Choose Boss Café?
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { icon: "🍔", title: "Fresh Every Time", desc: "All ingredients sourced daily. No compromises on freshness." },
              { icon: "⚡", title: "Fast Service", desc: "Hot food in your hands in under 5 minutes. Every single time." },
              { icon: "💰", title: "Unbeatable Value", desc: "Premium taste without the premium price. Deals that make sense." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                className="text-center p-8 rounded-2xl shadow-md"
                style={{ backgroundColor: "white" }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                data-testid={`card-feature-${i}`}
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="font-black text-lg mb-2" style={{ color: "var(--theme-secondary)" }}>{item.title}</h3>
                <p className="text-sm opacity-60" style={{ color: "var(--theme-text)" }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        className="py-20 px-4"
        style={{ backgroundColor: "var(--theme-secondary)" }}
        data-testid="section-testimonials"
      >
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-3xl sm:text-4xl font-black text-center mb-12 text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            What Our Customers Say
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                className="rounded-2xl p-5"
                style={{ backgroundColor: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)" }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                data-testid={`card-testimonial-${i}`}
              >
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.stars }).map((_, s) => (
                    <Star key={s} size={14} fill="var(--theme-accent)" style={{ color: "var(--theme-accent)" }} />
                  ))}
                </div>
                <p className="text-sm text-white/80 leading-relaxed mb-4">"{t.text}"</p>
                <div className="font-bold text-sm" style={{ color: "var(--theme-accent)" }}>{t.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section
        className="py-20 px-4 text-center"
        style={{ backgroundColor: "var(--theme-primary)" }}
        data-testid="section-cta"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">
            Hungry? We've Got You.
          </h2>
          <p className="text-white/80 mb-8 text-lg">Order online and pick up in minutes or enjoy dine-in.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/order" data-testid="link-cta-order">
              <button
                className="px-8 py-4 rounded-full font-bold text-base cursor-pointer hover:scale-105 transition-transform"
                style={{ backgroundColor: "white", color: "var(--theme-primary)" }}
                data-testid="button-cta-order"
              >
                Order Now
              </button>
            </Link>
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <MapPin size={16} />
              <span>Main Boulevard, Gulberg III, Lahore</span>
            </div>
            <div className="flex items-center gap-2 text-white/80 text-sm">
              <Clock size={16} />
              <span>Open Daily 11 AM – 1 AM</span>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
