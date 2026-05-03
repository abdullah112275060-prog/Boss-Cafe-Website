import { Link } from "wouter";
import { motion } from "framer-motion";
import { Star, MapPin, Clock, ChevronRight } from "lucide-react";
import { useAdmin } from "@/context/AdminContext";
import FoodCard from "@/components/FoodCard";

const FEATURED_NAMES = ["Family Feast", "Boss Combo", "Double Smash", "Weekend Special"];

const categoryCards = [
  { name: "Burgers", emoji: "🍔", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400" },
  { name: "Deals", emoji: "🎯", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400" },
  { name: "Drinks", emoji: "🥤", image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400" },
  { name: "Desserts", emoji: "🍰", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400" },
];

const testimonials = [
  { name: "Ayesha R.", text: "Best burger in Lahore, hands down. The Double Smash is absolutely incredible!", stars: 5 },
  { name: "Usman K.", text: "Family Feast deal is unbeatable value. We order every weekend!", stars: 5 },
  { name: "Sara M.", text: "Love the Choco Lava. The staff is always friendly and the food is always fresh.", stars: 5 },
  { name: "Ali H.", text: "Student Deal saved my wallet in university. Still my go-to spot.", stars: 5 },
];

export default function Home() {
  const { menuItems, restaurantInfo } = useAdmin();

  const featured = menuItems.filter((item) => FEATURED_NAMES.includes(item.name)).slice(0, 6);
  const displayFeatured = featured.length >= 3 ? featured : menuItems.slice(0, 6);

  const categoryDisplay = categoryCards.map((cat) => ({
    ...cat,
    count: menuItems.filter((i) => i.category === cat.name).length,
  }));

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
            className="text-xl sm:text-2xl mb-10 font-light opacity-90"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          >
            {restaurantInfo.tagline}
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: "easeOut" }}
          >
            <Link href="/order">
              <button
                className="px-8 py-4 rounded-full font-black text-lg text-white transition-all duration-300 hover:scale-105 shadow-lg cursor-pointer"
                style={{ backgroundColor: "var(--theme-primary)" }}
                data-testid="button-hero-order"
              >
                Order Now
              </button>
            </Link>
            <Link href="/menu">
              <button
                className="px-8 py-4 rounded-full font-black text-lg text-white border-2 border-white/40 hover:border-white transition-all duration-300 hover:scale-105 cursor-pointer backdrop-blur-sm"
                data-testid="button-hero-menu"
              >
                View Menu
              </button>
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <div className="w-5 h-8 rounded-full border-2 border-white flex items-start justify-center p-1">
            <motion.div
              className="w-1 h-2 rounded-full bg-white"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <div className="py-6" style={{ backgroundColor: "var(--theme-secondary)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-4 text-white text-center">
            {[
              { value: "2015", label: "Est." },
              { value: `${menuItems.length}+`, label: "Menu Items" },
              { value: "5★", label: "Rating" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-black" style={{ color: "var(--theme-accent)" }}>{stat.value}</div>
                <div className="text-xs uppercase tracking-widest opacity-60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Category grid */}
      <section className="py-16 px-4" style={{ backgroundColor: "var(--theme-background)" }} data-testid="section-categories">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-black mb-2" style={{ color: "var(--theme-secondary)" }}>
              Browse by <span style={{ color: "var(--theme-primary)" }}>Category</span>
            </h2>
            <p className="opacity-60 text-sm" style={{ color: "var(--theme-text)" }}>
              From juicy burgers to refreshing drinks
            </p>
          </motion.div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {categoryDisplay.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link href={`/menu`}>
                  <div
                    className="relative rounded-2xl overflow-hidden aspect-square cursor-pointer group"
                    data-testid={`card-category-${cat.name.toLowerCase()}`}
                  >
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%)" }} />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <div className="text-2xl mb-1">{cat.emoji}</div>
                      <div className="text-white font-black text-lg">{cat.name}</div>
                      {cat.count > 0 && (
                        <div className="text-white/70 text-xs">{cat.count} items</div>
                      )}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Items */}
      {displayFeatured.length > 0 && (
        <section className="py-16 px-4" style={{ backgroundColor: "var(--theme-secondary)" }} data-testid="section-featured">
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="flex items-center justify-between mb-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div>
                <h2 className="text-3xl sm:text-4xl font-black text-white">
                  Fan <span style={{ color: "var(--theme-accent)" }}>Favourites</span>
                </h2>
                <p className="text-white/60 text-sm mt-1">The most loved items at Boss Cafe</p>
              </div>
              <Link href="/menu">
                <button
                  className="flex items-center gap-1 text-sm font-bold cursor-pointer hover:opacity-80 transition-opacity"
                  style={{ color: "var(--theme-accent)" }}
                >
                  View All <ChevronRight size={16} />
                </button>
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayFeatured.map((item, i) => (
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
      )}

      {/* About snippet */}
      <section className="py-16 px-4" style={{ backgroundColor: "var(--theme-background)" }} data-testid="section-about-snippet">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl font-black mb-4" style={{ color: "var(--theme-secondary)" }}>
                More Than Just <span style={{ color: "var(--theme-primary)" }}>Food</span>
              </h2>
              <p className="opacity-70 leading-relaxed mb-6 text-sm" style={{ color: "var(--theme-text)" }}>
                Since 2015, {restaurantInfo.name} has been serving Lahore's finest fast food. We source the freshest ingredients, craft every burger with love, and deliver an experience you'll come back for again and again.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  { icon: MapPin, label: "Gulberg III, Lahore" },
                  { icon: Clock, label: restaurantInfo.hours },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-2">
                    <item.icon size={16} className="mt-0.5 shrink-0" style={{ color: "var(--theme-primary)" }} />
                    <span className="text-xs opacity-70" style={{ color: "var(--theme-text)" }}>{item.label}</span>
                  </div>
                ))}
              </div>
              <Link href="/about">
                <button
                  className="px-6 py-3 rounded-full font-bold text-sm text-white cursor-pointer hover:scale-105 transition-transform"
                  style={{ backgroundColor: "var(--theme-primary)" }}
                  data-testid="button-learn-more"
                >
                  Learn More About Us
                </button>
              </Link>
            </motion.div>
            <motion.div
              className="relative rounded-3xl overflow-hidden aspect-square shadow-2xl"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=600"
                alt="Boss Cafe interior"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4" style={{ backgroundColor: "var(--theme-secondary)" }} data-testid="section-testimonials">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-2">
              What Our <span style={{ color: "var(--theme-accent)" }}>Customers</span> Say
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                className="rounded-2xl p-5"
                style={{ backgroundColor: "rgba(255,255,255,0.06)" }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star key={j} size={14} fill="currentColor" style={{ color: "var(--theme-accent)" }} />
                  ))}
                </div>
                <p className="text-white/80 text-sm leading-relaxed mb-4">"{t.text}"</p>
                <p className="text-white font-bold text-sm" style={{ color: "var(--theme-accent)" }}>— {t.name}</p>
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
        <motion.h2
          className="text-3xl sm:text-4xl font-black text-white mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Ready to Order?
        </motion.h2>
        <motion.p
          className="text-white/80 mb-8 text-lg"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Fresh food, fast delivery. Order now and taste the difference.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <Link href="/order">
            <button
              className="px-10 py-4 rounded-full font-black text-lg cursor-pointer hover:scale-105 transition-transform shadow-xl"
              style={{ backgroundColor: "white", color: "var(--theme-primary)" }}
              data-testid="button-cta-order"
            >
              Order Now
            </button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
