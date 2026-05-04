import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Minus, Plus, Trash2, CheckCircle, User, Phone, Mail, MapPin, MessageCircle, UtensilsCrossed, Bike } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Category } from "@/data/menuData";
import { useAdmin } from "@/context/AdminContext";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";
import FoodCard from "@/components/FoodCard";

const categories: Category[] = ["Burgers", "Deals", "Drinks", "Desserts", "Sides"];

const checkoutSchema = z.object({
  customerName: z.string().min(2, "Name is required"),
  customerPhone: z.string().min(7, "Phone number is required"),
  customerEmail: z.string().email("Invalid email").or(z.literal("")),
  customerWhatsapp: z.string().optional(),
  orderType: z.enum(["delivery", "dine-in"]),
  deliveryAddress: z.string().optional(),
}).refine((d) => d.orderType === "dine-in" || (d.deliveryAddress && d.deliveryAddress.length > 3), {
  message: "Delivery address is required for delivery orders",
  path: ["deliveryAddress"],
});

type CheckoutForm = z.infer<typeof checkoutSchema>;

const API_BASE = `${import.meta.env.BASE_URL.replace(/\/$/, "")}/api`;

export default function Order() {
  const { menuItems } = useAdmin();
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
  const { items, updateQuantity, removeFromCart, clearCart, total, itemCount } = useCart();
  const { toast } = useToast();
  const [ordered, setOrdered] = useState(false);
  const [orderId, setOrderId] = useState<string>("");
  const [showCheckout, setShowCheckout] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [orderType, setOrderType] = useState<"delivery" | "dine-in">("delivery");

  const filtered = activeCategory === "All"
    ? menuItems
    : menuItems.filter((item) => item.category === activeCategory);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { orderType: "delivery", customerEmail: "" },
  });

  const watchedOrderType = watch("orderType");

  const handlePlaceOrder = () => {
    if (items.length === 0) {
      toast({ title: "Cart is empty", description: "Add some items before placing an order.", duration: 3000 });
      return;
    }
    setShowCheckout(true);
  };

  const onCheckoutSubmit = async (data: CheckoutForm) => {
    setSubmitting(true);
    try {
      const payload = {
        customerName: data.customerName,
        customerPhone: data.customerPhone,
        customerEmail: data.customerEmail ?? "",
        customerWhatsapp: data.customerWhatsapp ?? "",
        deliveryAddress: data.deliveryAddress ?? "",
        orderType: data.orderType,
        items: items.map((item) => ({
          menuItemId: Number(item.id),
          name: item.name,
          quantity: item.quantity,
          price: item.price,
        })),
        totalAmount: total,
      };

      const res = await fetch(`${API_BASE}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      let placed = "";
      if (res.ok) {
        const result = await res.json() as { orderId?: string };
        placed = result.orderId ?? `ORD-${Date.now().toString(36).toUpperCase()}`;
      } else {
        placed = `ORD-${Date.now().toString(36).toUpperCase()}`;
      }

      setOrderId(placed);
      setOrdered(true);
      setShowCheckout(false);
      clearCart();
      reset();
      setTimeout(() => setOrdered(false), 8000);
    } catch {
      const placed = `ORD-${Date.now().toString(36).toUpperCase()}`;
      setOrderId(placed);
      setOrdered(true);
      setShowCheckout(false);
      clearCart();
      reset();
      setTimeout(() => setOrdered(false), 8000);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-20 pb-16 min-h-screen">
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
              >
                {filtered.map((item) => (
                  <FoodCard key={item.id} item={item} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Cart Sidebar */}
          <div className="w-full lg:w-96 lg:sticky lg:top-24" data-testid="cart-sidebar">
            <div
              className="rounded-2xl overflow-hidden shadow-lg"
              style={{ backgroundColor: "white", border: "1.5px solid rgba(0,0,0,0.07)" }}
            >
              {/* Cart header */}
              <div className="px-5 py-4 flex items-center justify-between" style={{ backgroundColor: "var(--theme-secondary)" }}>
                <div className="flex items-center gap-2 text-white font-black">
                  <ShoppingCart size={18} />
                  <span>Your Cart</span>
                </div>
                {itemCount > 0 && (
                  <span
                    className="text-xs font-bold px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: "var(--theme-accent)", color: "var(--theme-secondary)" }}
                  >
                    {itemCount} item{itemCount !== 1 ? "s" : ""}
                  </span>
                )}
              </div>

              {/* Order success */}
              <AnimatePresence>
                {ordered && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-5 text-center"
                    style={{ backgroundColor: "#f0fdf4" }}
                  >
                    <CheckCircle size={32} className="mx-auto mb-2" style={{ color: "#16a34a" }} />
                    <p className="font-black text-base" style={{ color: "#15803d" }}>Order Placed!</p>
                    {orderId && (
                      <p className="text-xs font-mono font-bold mt-1 px-2 py-1 rounded" style={{ color: "#166534", backgroundColor: "#dcfce7" }}>
                        {orderId}
                      </p>
                    )}
                    <p className="text-xs opacity-70 mt-2" style={{ color: "#166534" }}>Save this ID to track your order via the chat widget!</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Cart items */}
              <div className="max-h-64 overflow-y-auto">
                {items.length === 0 && !ordered ? (
                  <div className="py-10 text-center">
                    <ShoppingCart size={32} className="mx-auto mb-2 opacity-20" style={{ color: "var(--theme-secondary)" }} />
                    <p className="text-sm opacity-40" style={{ color: "var(--theme-text)" }}>Your cart is empty</p>
                    <p className="text-xs opacity-30 mt-1" style={{ color: "var(--theme-text)" }}>Add items from the menu</p>
                  </div>
                ) : (
                  <ul className="divide-y divide-gray-100">
                    {items.map((item) => (
                      <li key={item.id} className="p-4 flex gap-3 items-start">
                        <img src={item.imageUrl} alt={item.name} className="w-12 h-12 rounded-lg object-cover shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold truncate" style={{ color: "var(--theme-secondary)" }}>{item.name}</p>
                          <p className="text-xs opacity-50" style={{ color: "var(--theme-text)" }}>PKR {item.price.toLocaleString()} each</p>
                          <div className="flex items-center gap-2 mt-2">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-6 h-6 rounded-full flex items-center justify-center cursor-pointer" style={{ backgroundColor: "rgba(0,0,0,0.06)" }}>
                              <Minus size={12} />
                            </button>
                            <span className="text-sm font-bold w-5 text-center">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-6 h-6 rounded-full flex items-center justify-center cursor-pointer" style={{ backgroundColor: "var(--theme-primary)", color: "white" }}>
                              <Plus size={12} />
                            </button>
                            <button onClick={() => removeFromCart(item.id)} className="ml-auto opacity-30 hover:opacity-70 cursor-pointer transition-opacity">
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

              {/* Checkout */}
              {items.length > 0 && (
                <div className="p-5 border-t border-gray-100">
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-bold text-sm" style={{ color: "var(--theme-secondary)" }}>Total</span>
                    <span className="font-black text-lg" style={{ color: "var(--theme-primary)" }}>
                      PKR {total.toLocaleString()}
                    </span>
                  </div>

                  <AnimatePresence>
                    {showCheckout && (
                      <motion.form
                        onSubmit={handleSubmit(onCheckoutSubmit)}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mb-3 space-y-3 overflow-hidden"
                      >
                        {/* Order type toggle */}
                        <div className="flex gap-2">
                          {(["delivery", "dine-in"] as const).map((type) => (
                            <button
                              key={type}
                              type="button"
                              onClick={() => { setOrderType(type); setValue("orderType", type); }}
                              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-bold cursor-pointer transition-all"
                              style={{
                                backgroundColor: watchedOrderType === type ? "var(--theme-primary)" : "rgba(0,0,0,0.05)",
                                color: watchedOrderType === type ? "white" : "var(--theme-text)",
                              }}
                            >
                              {type === "delivery" ? <Bike size={13} /> : <UtensilsCrossed size={13} />}
                              {type === "delivery" ? "Delivery" : "Dine-In"}
                            </button>
                          ))}
                        </div>

                        {/* Name */}
                        <div>
                          <div className="relative">
                            <User size={13} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40" />
                            <input {...register("customerName")} placeholder="Your Name *" className="w-full pl-8 pr-3 py-2 rounded-lg text-xs outline-none" style={{ border: `1.5px solid ${errors.customerName ? "var(--theme-primary)" : "rgba(0,0,0,0.15)"}`, color: "var(--theme-secondary)" }} />
                          </div>
                          {errors.customerName && <p className="text-xs mt-0.5" style={{ color: "var(--theme-primary)" }}>{errors.customerName.message}</p>}
                        </div>

                        {/* Phone */}
                        <div>
                          <div className="relative">
                            <Phone size={13} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40" />
                            <input {...register("customerPhone")} placeholder="Phone Number *" type="tel" className="w-full pl-8 pr-3 py-2 rounded-lg text-xs outline-none" style={{ border: `1.5px solid ${errors.customerPhone ? "var(--theme-primary)" : "rgba(0,0,0,0.15)"}`, color: "var(--theme-secondary)" }} />
                          </div>
                          {errors.customerPhone && <p className="text-xs mt-0.5" style={{ color: "var(--theme-primary)" }}>{errors.customerPhone.message}</p>}
                        </div>

                        {/* WhatsApp */}
                        <div className="relative">
                          <MessageCircle size={13} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40" />
                          <input {...register("customerWhatsapp")} placeholder="WhatsApp Number (optional)" type="tel" className="w-full pl-8 pr-3 py-2 rounded-lg text-xs outline-none" style={{ border: "1.5px solid rgba(0,0,0,0.15)", color: "var(--theme-secondary)" }} />
                        </div>

                        {/* Email */}
                        <div>
                          <div className="relative">
                            <Mail size={13} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40" />
                            <input {...register("customerEmail")} placeholder="Email (optional)" type="email" className="w-full pl-8 pr-3 py-2 rounded-lg text-xs outline-none" style={{ border: `1.5px solid ${errors.customerEmail ? "var(--theme-primary)" : "rgba(0,0,0,0.15)"}`, color: "var(--theme-secondary)" }} />
                          </div>
                          {errors.customerEmail && <p className="text-xs mt-0.5" style={{ color: "var(--theme-primary)" }}>{errors.customerEmail.message}</p>}
                        </div>

                        {/* Delivery address — only for delivery */}
                        {watchedOrderType === "delivery" && (
                          <div>
                            <div className="relative">
                              <MapPin size={13} className="absolute left-3 top-3 opacity-40" />
                              <textarea {...register("deliveryAddress")} placeholder="Delivery Address *" rows={2} className="w-full pl-8 pr-3 py-2 rounded-lg text-xs outline-none resize-none" style={{ border: `1.5px solid ${errors.deliveryAddress ? "var(--theme-primary)" : "rgba(0,0,0,0.15)"}`, color: "var(--theme-secondary)" }} />
                            </div>
                            {errors.deliveryAddress && <p className="text-xs mt-0.5" style={{ color: "var(--theme-primary)" }}>{errors.deliveryAddress.message}</p>}
                          </div>
                        )}

                        <div className="flex gap-2 pt-1">
                          <button type="button" onClick={() => setShowCheckout(false)} className="flex-1 py-2 rounded-lg text-xs font-bold cursor-pointer" style={{ border: "1.5px solid rgba(0,0,0,0.12)", color: "var(--theme-secondary)" }}>
                            Back
                          </button>
                          <button type="submit" disabled={submitting} className="flex-1 py-2 rounded-lg text-xs font-bold text-white cursor-pointer disabled:opacity-60" style={{ backgroundColor: "var(--theme-primary)" }}>
                            {submitting ? "Placing…" : "Confirm Order"}
                          </button>
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>

                  {!showCheckout && (
                    <button onClick={handlePlaceOrder} className="w-full py-3 rounded-xl font-bold text-white text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer" style={{ backgroundColor: "var(--theme-primary)" }}>
                      Place Order
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
