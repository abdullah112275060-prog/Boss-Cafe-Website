import { Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { Star, MapPin, Clock, ChevronRight, Flame, Award, Truck } from "lucide-react";
import { useRef } from "react";
import { useAdmin } from "@/context/AdminContext";
import FoodCard from "@/components/FoodCard";

const FEATURED_NAMES = ["Family Feast", "Boss Combo", "Double Smash", "Weekend Special"];

const categoryCards = [
  { name: "Burgers", emoji: "🍔", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80" },
  { name: "Deals", emoji: "🎯", image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&q=80" },
  { name: "Drinks", emoji: "🥤", image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=80" },
  { name: "Desserts", emoji: "🍰", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80" },
];

const testimonials = [
  { name: "Ayesha R.", text: "Best burger in Lahore, hands down. The Double Smash is absolutely incredible!", stars: 5 },
  { name: "Usman K.", text: "Family Feast deal is unbeatable value. We order every single weekend!", stars: 5 },
  { name: "Sara M.", text: "Love the Choco Lava. Staff is always friendly and food is always fresh.", stars: 5 },
  { name: "Ali H.", text: "Student Deal saved my wallet at university. Still my go-to spot.", stars: 5 },
];

const perks = [
  { icon: Flame, title: "Always Fresh", desc: "Made to order, every single time" },
  { icon: Truck, title: "Fast Delivery", desc: "Hot food at your door, fast" },
  { icon: Award, title: "Award Winning", desc: "Lahore's #1 rated burger since 2019" },
];

function AnimatedCounter({ value, suffix = "" }: { value: string; suffix?: string }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, type: "spring" }}
    >
      {value}{suffix}
    </motion.span>
  );
}

export default function Home() {
  const { menuItems, restaurantInfo } = useAdmin();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const featured = menuItems.filter((item) => FEATURED_NAMES.includes(item.name)).slice(0, 6);
  const displayFeatured = featured.length >= 3 ? featured : menuItems.slice(0, 6);

  const categoryDisplay = categoryCards.map((cat) => ({
    ...cat,
    count: menuItems.filter((i) => i.category === cat.name).length,
  }));

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <div>
      {/* ─── HERO ─── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden" data-testid="section-hero">
        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1800&q=80)",
            y: heroY,
          }}
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.7) 100%)" }} />

        {/* Floating food emoji decorations */}
        {["🍔", "🍟", "🥤", "🍰"].map((emoji, i) => (
          <motion.div
            key={emoji}
            className="absolute text-4xl select-none pointer-events-none hidden lg:block"
            style={{ left: `${8 + i * 24}%`, top: "15%" }}
            animate={{ y: [0, -20, 0], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.7, ease: "easeInOut" }}
          >
            {emoji}
          </motion.div>
        ))}

        <motion.div style={{ opacity: heroOpacity }} className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}>
            <span
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.3em] uppercase px-5 py-2 rounded-full mb-8"
              style={{ backgroundColor: "var(--theme-primary)", color: "white" }}
            >
              <Flame size={13} /> Pakistan's Finest Fast Food
            </span>
          </motion.div>

          <motion.h1
            className="text-5xl sm:text-7xl lg:text-8xl font-black leading-none mb-5 tracking-tight"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
          >
            Welcome to{" "}
            <span className="block sm:inline">
              <span style={{ color: "var(--theme-primary)" }}>Boss</span>
              <span style={{ color: "var(--theme-accent)" }}>Cafe</span>
            </span>
          </motion.h1>

          <motion.p
            className="text-xl sm:text-2xl mb-12 font-light opacity-90 max-w-xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
          >
            {restaurantInfo.tagline}
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          >
            <Link href="/order">
              <motion.button
                className="px-10 py-4 rounded-full font-black text-lg text-white shadow-2xl cursor-pointer"
                style={{ backgroundColor: "var(--theme-primary)" }}
                whileHover={{ scale: 1.06, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
                whileTap={{ scale: 0.97 }}
                data-testid="button-hero-order"
              >
                Order Now 🍔
              </motion.button>
            </Link>
            <Link href="/menu">
              <motion.button
                className="px-10 py-4 rounded-full font-black text-lg text-white border-2 border-white/50 cursor-pointer backdrop-blur-sm"
                whileHover={{ scale: 1.06, borderColor: "rgba(255,255,255,1)" }}
                whileTap={{ scale: 0.97 }}
                data-testid="button-hero-menu"
              >
                View Menu
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <div className="w-5 h-8 rounded-full border-2 border-white flex items-start justify-center p-1">
            <motion.div className="w-1 h-2 rounded-full bg-white" animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }} />
          </div>
        </div>
      </section>

      {/* ─── STATS BAR ─── */}
      <div className="py-6 overflow-hidden" style={{ backgroundColor: "var(--theme-secondary)" }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-3 gap-4 text-white text-center">
            {[
              { value: "2015", label: "Est." },
              { value: `${menuItems.length}+`, label: "Menu Items" },
              { value: "5★", label: "Rating" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div className="text-2xl sm:text-3xl font-black" style={{ color: "var(--theme-accent)" }}>
                  <AnimatedCounter value={stat.value} />
                </div>
                <div className="text-xs uppercase tracking-widest opacity-60 mt-0.5">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── PERKS ─── */}
      <section className="py-12 px-4" style={{ backgroundColor: "var(--theme-background)" }}>
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {perks.map((perk) => (
              <motion.div
                key={perk.title}
                variants={itemVariants}
                className="flex items-center gap-4 p-5 rounded-2xl shadow-sm"
                style={{ backgroundColor: "white", border: "1.5px solid rgba(0,0,0,0.06)" }}
                whileHover={{ y: -4, boxShadow: "0 12px 30px rgba(0,0,0,0.1)" }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: "var(--theme-primary)" }}>
                  <perk.icon size={22} className="text-white" />
                </div>
                <div>
                  <div className="font-black text-sm" style={{ color: "var(--theme-secondary)" }}>{perk.title}</div>
                  <div className="text-xs opacity-60 mt-0.5" style={{ color: "var(--theme-text)" }}>{perk.desc}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── CATEGORY GRID ─── */}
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
            <p className="opacity-60 text-sm" style={{ color: "var(--theme-text)" }}>From juicy burgers to refreshing drinks</p>
          </motion.div>
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {categoryDisplay.map((cat) => (
              <motion.div key={cat.name} variants={itemVariants}>
                <Link href="/menu">
                  <motion.div
                    className="relative rounded-2xl overflow-hidden aspect-square cursor-pointer"
                    whileHover={{ scale: 1.03 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    data-testid={`card-category-${cat.name.toLowerCase()}`}
                  >
                    <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
                    <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 60%)" }} />
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <div className="text-2xl mb-1">{cat.emoji}</div>
                      <div className="text-white font-black text-lg">{cat.name}</div>
                      {cat.count > 0 && <div className="text-white/70 text-xs">{cat.count} items</div>}
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── FEATURED ITEMS ─── */}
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
                <motion.button
                  className="flex items-center gap-1 text-sm font-bold cursor-pointer px-4 py-2 rounded-full"
                  style={{ color: "var(--theme-accent)", border: "1.5px solid rgba(255,255,255,0.15)" }}
                  whileHover={{ scale: 1.05 }}
                >
                  View All <ChevronRight size={16} />
                </motion.button>
              </Link>
            </motion.div>
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              {displayFeatured.map((item) => (
                <motion.div key={item.id} variants={itemVariants}>
                  <FoodCard item={item} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* ─── ABOUT SNIPPET ─── */}
      <section className="py-16 px-4" style={{ backgroundColor: "var(--theme-background)" }} data-testid="section-about-snippet">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <span
                className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full"
                style={{ backgroundColor: "var(--theme-primary)", color: "white" }}
              >
                Our Story
              </span>
              <h2 className="text-3xl sm:text-4xl font-black mb-4" style={{ color: "var(--theme-secondary)" }}>
                More Than Just <span style={{ color: "var(--theme-primary)" }}>Food</span>
              </h2>
              <p className="opacity-70 leading-relaxed mb-6 text-sm" style={{ color: "var(--theme-text)" }}>
                Since 2015, <strong>{restaurantInfo.name}</strong> has been serving Lahore's finest fast food. We source the freshest ingredients, craft every burger with love, and deliver an experience you'll come back for again and again.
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
                <motion.button
                  className="px-6 py-3 rounded-full font-bold text-sm text-white cursor-pointer"
                  style={{ backgroundColor: "var(--theme-primary)" }}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.97 }}
                  data-testid="button-learn-more"
                >
                  Learn More About Us
                </motion.button>
              </Link>
            </motion.div>
            <motion.div
              className="relative rounded-3xl overflow-hidden shadow-2xl"
              style={{ aspectRatio: "1" }}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              whileHover={{ scale: 1.02 }}
            >
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80"
                alt="Boss Cafe restaurant interior"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(0,0,0,0.1) 0%, transparent 60%)" }} />
              {/* Floating badge */}
              <motion.div
                className="absolute bottom-6 left-6 px-5 py-4 rounded-2xl shadow-xl"
                style={{ backgroundColor: "var(--theme-primary)", color: "white" }}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="text-3xl font-black">12+</div>
                <div className="text-xs opacity-80 uppercase tracking-wide">Locations</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="py-16 px-4" style={{ backgroundColor: "var(--theme-secondary)" }} data-testid="section-testimonials">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-10" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-2">
              What Our <span style={{ color: "var(--theme-accent)" }}>Customers</span> Say
            </h2>
            <p className="text-white/50 text-sm">Real reviews from real fans</p>
          </motion.div>
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.name}
                className="rounded-2xl p-5"
                style={{ backgroundColor: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.08)" }}
                variants={itemVariants}
                whileHover={{ y: -6, backgroundColor: "rgba(255,255,255,0.12)" }}
              >
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star key={j} size={14} fill="currentColor" style={{ color: "var(--theme-accent)" }} />
                  ))}
                </div>
                <p className="text-white/80 text-sm leading-relaxed mb-4">"{t.text}"</p>
                <p className="text-sm font-bold" style={{ color: "var(--theme-accent)" }}>— {t.name}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── CTA BANNER ─── */}
      <section
        className="relative py-24 px-4 text-center overflow-hidden"
        style={{ backgroundColor: "var(--theme-primary)" }}
        data-testid="section-cta"
      >
        {/* Animated background circles */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: 200 + i * 100,
              height: 200 + i * 100,
              border: "2px solid rgba(255,255,255,0.08)",
              left: `${10 + i * 30}%`,
              top: "50%",
              translateY: "-50%",
            }}
            animate={{ scale: [1, 1.1, 1], rotate: [0, 10, 0] }}
            transition={{ duration: 6 + i * 2, repeat: Infinity, ease: "easeInOut", delay: i }}
          />
        ))}
        <motion.h2
          className="relative z-10 text-4xl sm:text-5xl font-black text-white mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Ready to Order?
        </motion.h2>
        <motion.p
          className="relative z-10 text-white/80 mb-8 text-lg max-w-md mx-auto"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Fresh food, fast delivery. Order now and taste the difference.
        </motion.p>
        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <Link href="/order">
            <motion.button
              className="px-12 py-4 rounded-full font-black text-lg cursor-pointer shadow-2xl"
              style={{ backgroundColor: "white", color: "var(--theme-primary)" }}
              whileHover={{ scale: 1.06, boxShadow: "0 20px 50px rgba(0,0,0,0.3)" }}
              whileTap={{ scale: 0.97 }}
              data-testid="button-cta-order"
            >
              Order Now 🚀
            </motion.button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
