import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { Category } from "@/data/menuData";
import { useAdmin } from "@/context/AdminContext";
import FoodCard from "@/components/FoodCard";

const categories: Category[] = ["Burgers", "Drinks", "Deals", "Desserts", "Sides"];

const categoryEmojis: Record<string, string> = {
  All: "🍽️",
  Burgers: "🍔",
  Drinks: "🥤",
  Deals: "🎯",
  Desserts: "🍰",
  Sides: "🍟",
};

export default function Menu() {
  const { menuItems } = useAdmin();
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
  const [search, setSearch] = useState("");

  const filtered = menuItems
    .filter((item) => activeCategory === "All" || item.category === activeCategory)
    .filter((item) => !search || item.name.toLowerCase().includes(search.toLowerCase()));

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06 } },
  };
  const cardVariants = {
    hidden: { opacity: 0, scale: 0.92, y: 20 },
    show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  };

  return (
    <div className="pt-20 pb-16 min-h-screen">
      {/* Header */}
      <div
        className="relative py-20 px-4 text-center overflow-hidden"
        style={{ backgroundColor: "var(--theme-secondary)" }}
        data-testid="section-menu-header"
      >
        {/* Decorative circles */}
        {[0, 1].map((i) => (
          <motion.div
            key={i}
            className={`absolute ${i === 0 ? "-left-20 top-1/2 -translate-y-1/2" : "-right-20 top-1/2 -translate-y-1/2"} w-48 h-48 rounded-full pointer-events-none`}
            style={{ backgroundColor: "var(--theme-primary)", opacity: 0.08 }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 4 + i * 2, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl sm:text-6xl font-black text-white mb-3">
            Our <span style={{ color: "var(--theme-accent)" }}>Menu</span>
          </h1>
          <p className="text-white/70 text-lg">Fresh ingredients. Bold flavours. Every day.</p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search + filter bar */}
        <motion.div
          className="sticky top-16 z-30 py-5 flex flex-col sm:flex-row gap-4 items-center"
          style={{ backgroundColor: "var(--theme-background)" }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          {/* Search input */}
          <div className="relative flex-1 max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40" style={{ color: "var(--theme-text)" }} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search menu..."
              className="w-full pl-9 pr-4 py-2 rounded-full text-sm outline-none"
              style={{
                border: "1.5px solid rgba(0,0,0,0.12)",
                backgroundColor: "white",
                color: "var(--theme-secondary)",
              }}
            />
          </div>

          {/* Category pills */}
          <div className="flex flex-wrap items-center gap-2" data-testid="menu-category-filter">
            {(["All", ...categories] as (Category | "All")[]).map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-4 py-2 rounded-full text-sm font-bold cursor-pointer flex items-center gap-1.5"
                style={{
                  backgroundColor: activeCategory === cat ? "var(--theme-primary)" : "transparent",
                  color: activeCategory === cat ? "white" : "var(--theme-text)",
                  border: `2px solid ${activeCategory === cat ? "var(--theme-primary)" : "rgba(0,0,0,0.15)"}`,
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                data-testid={`button-category-${cat.toLowerCase()}`}
              >
                <span className="text-base leading-none">{categoryEmojis[cat]}</span>
                {cat}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Item count */}
        <motion.p
          className="text-sm opacity-50 mb-6 text-center"
          style={{ color: "var(--theme-text)" }}
          key={activeCategory + search}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
        >
          {filtered.length} item{filtered.length !== 1 ? "s" : ""}
          {activeCategory !== "All" ? ` in ${activeCategory}` : ""}
          {search ? ` matching "${search}"` : ""}
        </motion.p>

        {/* Grid */}
        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              className="py-24 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <p className="text-4xl mb-4">🍽️</p>
              <p className="font-bold" style={{ color: "var(--theme-secondary)" }}>No items found</p>
              <p className="text-sm opacity-50 mt-1" style={{ color: "var(--theme-text)" }}>Try a different category or search term</p>
            </motion.div>
          ) : (
            <motion.div
              key={activeCategory + search}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-8"
              variants={containerVariants}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0 }}
              data-testid="menu-grid"
            >
              {filtered.map((item) => (
                <motion.div key={item.id} variants={cardVariants}>
                  <FoodCard item={item} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
