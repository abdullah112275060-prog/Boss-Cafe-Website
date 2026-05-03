import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { menuData, Category } from "@/data/menuData";
import FoodCard from "@/components/FoodCard";

const categories: Category[] = ["Burgers", "Drinks", "Deals", "Desserts", "Sides"];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");

  const filtered = activeCategory === "All"
    ? menuData
    : menuData.filter((item) => item.category === activeCategory);

  return (
    <div className="pt-20 pb-16 min-h-screen">
      {/* Header */}
      <div
        className="py-16 px-4 text-center text-white"
        style={{ backgroundColor: "var(--theme-secondary)" }}
        data-testid="section-menu-header"
      >
        <motion.h1
          className="text-4xl sm:text-5xl font-black mb-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Our <span style={{ color: "var(--theme-accent)" }}>Menu</span>
        </motion.h1>
        <motion.p
          className="text-white/70 text-lg"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          Fresh ingredients. Bold flavours. Every day.
        </motion.p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-3 py-8" data-testid="menu-category-filter">
          {(["All", ...categories] as (Category | "All")[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-5 py-2 rounded-full text-sm font-bold transition-all duration-200 cursor-pointer hover:scale-105"
              style={{
                backgroundColor: activeCategory === cat ? "var(--theme-primary)" : "transparent",
                color: activeCategory === cat ? "white" : "var(--theme-text)",
                border: `2px solid ${activeCategory === cat ? "var(--theme-primary)" : "rgba(0,0,0,0.15)"}`,
              }}
              data-testid={`button-category-${cat.toLowerCase()}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Count */}
        <p className="text-sm opacity-50 mb-6 text-center" style={{ color: "var(--theme-text)" }}>
          {filtered.length} item{filtered.length !== 1 ? "s" : ""}{activeCategory !== "All" ? ` in ${activeCategory}` : ""}
        </p>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            data-testid="menu-grid"
          >
            {filtered.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
