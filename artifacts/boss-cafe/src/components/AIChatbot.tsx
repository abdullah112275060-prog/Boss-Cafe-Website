import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";

interface Message {
  id: string;
  role: "bot" | "user";
  text: string;
}

const API_BASE = `${import.meta.env.BASE_URL.replace(/\/$/, "")}/api`;

const STATUS_LABELS: Record<string, string> = {
  pending: "⏳ Pending — we received your order!",
  preparing: "👨‍🍳 Preparing — your food is being cooked!",
  ready: "✅ Ready — your order is ready for pickup/delivery!",
  delivered: "🎉 Delivered — enjoy your meal!",
};

async function lookupOrder(orderId: string): Promise<string> {
  try {
    const res = await fetch(`${API_BASE}/orders/${orderId.trim()}`);
    if (!res.ok) return `I couldn't find order **${orderId}**. Please double-check your order ID (e.g. ORD-ABC123).`;
    const order = await res.json() as {
      orderId: string;
      customerName: string;
      status: string;
      totalAmount: number;
      orderType: string;
    };
    const statusLine = STATUS_LABELS[order.status] ?? order.status;
    return `📦 **Order ${order.orderId}**\nCustomer: ${order.customerName}\nType: ${order.orderType}\nTotal: PKR ${order.totalAmount.toLocaleString()}\nStatus: ${statusLine}`;
  } catch {
    return "Sorry, I had trouble looking that up. Please try again.";
  }
}

function getBotReply(input: string): Promise<string> {
  const msg = input.toLowerCase().trim();

  if (/^(hi|hello|hey|salam|assalam|heyy|hiii)/.test(msg)) {
    return Promise.resolve("👋 Hello! Welcome to Boss Café. How can I help you today?\n\nYou can:\n• Check your order status — just say **my order ORD-XXXX**\n• Ask about our menu, hours, or location");
  }
  if (/\b(my order|order id|order status|check order|track order)\b/.test(msg)) {
    const match = msg.match(/ord[-\s]?[a-z0-9]+/i);
    if (match) return lookupOrder(match[0].replace(/\s/, "").toUpperCase());
    return Promise.resolve("Sure! Please share your order ID — it looks like **ORD-ABC123**. You can find it in your order confirmation.");
  }
  if (/ord-[a-z0-9]+/i.test(msg)) {
    const match = msg.match(/ord-[a-z0-9]+/i);
    if (match) return lookupOrder(match[0].toUpperCase());
  }
  if (/\b(menu|food|items|what.*serve|what.*have|burger|drink|deal|dessert|side)\b/.test(msg)) {
    return Promise.resolve("🍔 We serve **Burgers, Deals, Drinks, Desserts & Sides** — all freshly prepared!\n\nPrices start from PKR 60. Visit our **Menu** page to see everything with prices.");
  }
  if (/\b(hour|open|close|time|timing|when)\b/.test(msg)) {
    return Promise.resolve("🕐 Boss Café is open **Mon–Sun: 11:00 AM – 1:00 AM**.\n\nYou can also check the live Open/Closed status in the top left of our website!");
  }
  if (/\b(location|address|where|find you|directions|area)\b/.test(msg)) {
    return Promise.resolve("📍 We're located at **Main Boulevard, Gulberg III, Lahore, Pakistan**.\n\nCome visit us or place an online order for delivery!");
  }
  if (/\b(deliver|delivery|home delivery)\b/.test(msg)) {
    return Promise.resolve("🛵 Yes, we offer **home delivery**! Place your order on the Order page, choose Delivery, and enter your address. We'll get it to you ASAP!");
  }
  if (/\b(dine.?in|eat here|visit|sit|table)\b/.test(msg)) {
    return Promise.resolve("🍽️ Dine-in is available! Come visit us at Gulberg III, Lahore. You can also select **Dine-In** when placing an online order.");
  }
  if (/\b(price|cost|how much|expensive|cheap|pkr)\b/.test(msg)) {
    return Promise.resolve("💰 Our prices range from **PKR 60** (water) to **PKR 2,199** (Family Feast). Check the full menu for all prices!");
  }
  if (/\b(contact|phone|call|number|whatsapp)\b/.test(msg)) {
    return Promise.resolve("📞 You can reach us at **+92 42 3571 0000** or via the Contact page on our website.");
  }
  if (/\b(cancel|cancell?ation|refund)\b/.test(msg)) {
    return Promise.resolve("❌ To cancel an order, please call us immediately at **+92 42 3571 0000**. We can cancel before preparation starts.");
  }
  if (/\b(thank|thanks|thank you|shukriya)\b/.test(msg)) {
    return Promise.resolve("😊 You're welcome! Enjoy your meal. Come back anytime — Boss Café loves its customers! 🍔");
  }
  if (/\b(bye|goodbye|ok|okay|done|noted)\b/.test(msg)) {
    return Promise.resolve("👋 Goodbye! Have a great day and enjoy your food!");
  }
  return Promise.resolve("🤔 I'm not sure I understood that. Here's what I can help with:\n\n• **Order status** — say 'my order ORD-XXXX'\n• **Menu info** — ask about food, prices\n• **Hours & location**\n• **Delivery & dine-in**\n\nOr call us at +92 42 3571 0000 for anything else!");
}

function formatText(text: string) {
  return text.split("\n").map((line, i) => {
    const parts = line.split(/\*\*(.+?)\*\*/g);
    return (
      <span key={i}>
        {parts.map((part, j) =>
          j % 2 === 1 ? <strong key={j}>{part}</strong> : part
        )}
        {i < text.split("\n").length - 1 && <br />}
      </span>
    );
  });
}

export default function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "0",
      role: "bot",
      text: "👋 Hi! I'm the Boss Café assistant.\n\nI can help you:\n• Check your **order status**\n• Answer questions about our **menu, hours & location**\n\nJust type below to get started!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    const userMsg: Message = { id: Date.now().toString(), role: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);
    const reply = await getBotReply(text);
    setMessages((prev) => [...prev, { id: Date.now().toString() + "b", role: "bot", text: reply }]);
    setLoading(false);
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 cursor-pointer"
        style={{ backgroundColor: "var(--theme-primary)", color: "white" }}
        data-testid="chatbot-toggle"
        aria-label="Open chat"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div key="x" initial={{ scale: 0.5, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0.5, rotate: 90 }}>
              <X size={22} />
            </motion.div>
          ) : (
            <motion.div key="chat" initial={{ scale: 0.5 }} animate={{ scale: 1 }} exit={{ scale: 0.5 }}>
              <MessageCircle size={22} />
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            style={{ maxHeight: "75vh", backgroundColor: "white", border: "1.5px solid rgba(0,0,0,0.08)" }}
            data-testid="chatbot-window"
          >
            {/* Header */}
            <div
              className="px-4 py-3 flex items-center gap-3"
              style={{ backgroundColor: "var(--theme-secondary)" }}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "var(--theme-primary)" }}
              >
                <Bot size={16} className="text-white" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">Boss Café Assistant</p>
                <p className="text-white/60 text-xs">Order tracking & support</p>
              </div>
              <div className="ml-auto flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-white/60 text-xs">Online</span>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ backgroundColor: "#f9fafb" }}>
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                >
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                    style={{
                      backgroundColor: msg.role === "bot" ? "var(--theme-secondary)" : "var(--theme-primary)",
                    }}
                  >
                    {msg.role === "bot" ? (
                      <Bot size={13} className="text-white" />
                    ) : (
                      <User size={13} className="text-white" />
                    )}
                  </div>
                  <div
                    className="max-w-[80%] px-3 py-2 rounded-2xl text-xs leading-relaxed"
                    style={{
                      backgroundColor: msg.role === "bot" ? "white" : "var(--theme-primary)",
                      color: msg.role === "bot" ? "var(--theme-secondary)" : "white",
                      border: msg.role === "bot" ? "1px solid rgba(0,0,0,0.06)" : "none",
                      borderRadius: msg.role === "bot" ? "4px 16px 16px 16px" : "16px 4px 16px 16px",
                    }}
                  >
                    {formatText(msg.text)}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex gap-2 items-center">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "var(--theme-secondary)" }}
                  >
                    <Bot size={13} className="text-white" />
                  </div>
                  <div
                    className="px-4 py-2 rounded-2xl text-xs"
                    style={{ backgroundColor: "white", border: "1px solid rgba(0,0,0,0.06)", borderRadius: "4px 16px 16px 16px" }}
                  >
                    <span className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="w-1.5 h-1.5 rounded-full inline-block"
                          style={{ backgroundColor: "var(--theme-primary)" }}
                          animate={{ y: [0, -4, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                        />
                      ))}
                    </span>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="px-3 py-3 border-t flex gap-2" style={{ borderColor: "rgba(0,0,0,0.06)", backgroundColor: "white" }}>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && void send()}
                placeholder="Type a message..."
                className="flex-1 text-xs px-3 py-2 rounded-xl outline-none"
                style={{
                  border: "1.5px solid rgba(0,0,0,0.1)",
                  color: "var(--theme-secondary)",
                  backgroundColor: "#f9fafb",
                }}
                data-testid="chatbot-input"
              />
              <button
                onClick={() => void send()}
                disabled={!input.trim() || loading}
                className="w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer disabled:opacity-40 transition-all hover:scale-105"
                style={{ backgroundColor: "var(--theme-primary)", color: "white" }}
                data-testid="chatbot-send"
              >
                <Send size={13} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
