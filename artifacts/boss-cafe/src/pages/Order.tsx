import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Minus, Plus, Trash2, CheckCircle } from "lucide-react";
import { menuData, Category } from "@/data/menuData";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";
import FoodCard from "@/components/FoodCard";

const categories: Category[] = ["Burgers", "Deals", "Drinks", "Desserts", "Sides"];

export default function Order() {
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
  const { items, updateQuantity, removeFromCart, clearCart, total, itemCount } = useCart();
  const { toast } = useToast();
  const [ordered, setOrdered] = useState(false);

  const filtered = activeCategory === "All"
    ? menuData
    : menuData.filter((item) => item.category === activeCategory);

  const handlePlaceOrder = () => {
    if (items.length === 0) {
      toast({
        title: "Cart is empty",
        description: "Add some items before placing an order.",
        duration: 3000,
      });
      return;
    }
    setOrdered(true);
    clearCart();
    setTimeout(() => setOrdered(false), 5000);
  };

  return (
    <div className="pt-20 pb-16 min-h-screen">
      {/* Header */}
      <div
        className="py-16 px-4 text-center"
        style={{ backgroundColor: "var(--theme-secondary)" }}
        data-testid="section-order-header"
      >
        <h1 className="text-4xl sm:text-5xl font-black text-white mb-2">
          Order <span style={{ color: "var(--theme-accent)" }}>Online</span>
        </h1>
        <p className="text-white/70">Pick your favourites and we'll have them ready</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Menu Left */}
          <div className="flex-1">
            {/* Category tabs */}
            <div className="flex flex-wrap gap-2 mb-6" data-testid="order-category-filter">
              {(["All", ...categories] as (Category | "All")[]).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className="px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 cursor-pointer hover:scale-105"
                  style={{
                    backgroundColor: activeCategory === cat ? "var(--theme-primary)" : "transparent",
                    color: activeCategory === cat ? "white" : "var(--theme-text)",
                    border: `2px solid ${activeCategory === cat ? "var(--theme-primary)" : "rgba(0,0,0,0.15)"}`,
                  }}
                  data-testid={`button-order-category-${cat.toLowerCase()}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
                data-testid="order-menu-grid"
              >
                {filtered.map((item) => (
                  <FoodCard key={item.id} item={item} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Cart Sidebar */}
          <div className="w-full lg:w-80 lg:sticky lg:top-24" data-testid="cart-sidebar">
            <div
              className="rounded-2xl overflow-hidden shadow-lg"
              style={{ backgroundColor: "white", border: "1.5px solid rgba(0,0,0,0.07)" }}
            >
              {/* Cart header */}
              <div
                className="px-5 py-4 flex items-center justify-between"
                style={{ backgroundColor: "var(--theme-secondary)" }}
              >
                <div className="flex items-center gap-2 text-white font-black">
                  <ShoppingCart size={18} />
                  <span>Your Cart</span>
                </div>
                {itemCount > 0 && (
                  <span
                    className="text-xs font-bold px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: "var(--theme-accent)", color: "var(--theme-secondary)" }}
                    data-testid="text-cart-item-count"
                  >
                    {itemCount} item{itemCount !== 1 ? "s" : ""}
                  </span>
                )}
              </div>

              {/* Success message */}
              <AnimatePresence>
                {ordered && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-4 text-center"
                    style={{ backgroundColor: "#f0fdf4" }}
                    data-testid="order-success-message"
                  >
                    <CheckCircle size={28} className="mx-auto mb-2" style={{ color: "#16a34a" }} />
                    <p className="font-bold text-sm" style={{ color: "#15803d" }}>Order Placed!</p>
                    <p className="text-xs opacity-70" style={{ color: "#166534" }}>We'll have it ready soon.</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Cart items */}
              <div className="max-h-80 overflow-y-auto">
                {items.length === 0 && !ordered ? (
                  <div className="py-10 text-center" data-testid="cart-empty">
                    <ShoppingCart size={32} className="mx-auto mb-2 opacity-20" style={{ color: "var(--theme-secondary)" }} />
                    <p className="text-sm opacity-40" style={{ color: "var(--theme-text)" }}>Your cart is empty</p>
                    <p className="text-xs opacity-30 mt-1" style={{ color: "var(--theme-text)" }}>Add items from the menu</p>
                  </div>
                ) : (
                  <ul className="divide-y divide-gray-100">
                    {items.map((item) => (
                      <li key={item.id} className="p-4 flex gap-3 items-start" data-testid={`cart-item-${item.id}`}>
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="w-12 h-12 rounded-lg object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold truncate" style={{ color: "var(--theme-secondary)" }}>
                            {item.name}
                          </p>
                          <p className="text-xs opacity-50" style={{ color: "var(--theme-text)" }}>
                            PKR {item.price.toLocaleString()} each
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-6 h-6 rounded-full flex items-center justify-center cursor-pointer transition-colors"
                              style={{ backgroundColor: "rgba(0,0,0,0.06)" }}
                              data-testid={`button-decrease-${item.id}`}
                            >
                              <Minus size={12} />
                            </button>
                            <span className="text-sm font-bold w-5 text-center" data-testid={`text-quantity-${item.id}`}>
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-6 h-6 rounded-full flex items-center justify-center cursor-pointer transition-colors"
                              style={{ backgroundColor: "var(--theme-primary)", color: "white" }}
                              data-testid={`button-increase-${item.id}`}
                            >
                              <Plus size={12} />
                            </button>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="ml-auto opacity-30 hover:opacity-70 cursor-pointer transition-opacity"
                              data-testid={`button-remove-${item.id}`}
                            >
                              <Trash2 size={14} style={{ color: "var(--theme-primary)" }} />
                            </button>
                          </div>
                        </div>
                        <div className="text-sm font-black shrink-0" style={{ color: "var(--theme-primary)" }}>
                          PKR {(item.price * item.quantity).toLocaleString()}
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Cart footer */}
              {items.length > 0 && (
                <div className="p-5 border-t border-gray-100">
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-bold text-sm" style={{ color: "var(--theme-secondary)" }}>Total</span>
                    <span className="font-black text-lg" style={{ color: "var(--theme-primary)" }} data-testid="text-cart-total">
                      PKR {total.toLocaleString()}
                    </span>
                  </div>
                  <button
                    onClick={handlePlaceOrder}
                    className="w-full py-3 rounded-xl font-bold text-white text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                    style={{ backgroundColor: "var(--theme-primary)" }}
                    data-testid="button-place-order"
                  >
                    Place Order
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
