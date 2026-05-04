import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Trash2, MailOpen, RefreshCw, MessageSquare, ChevronDown, ChevronUp, Reply } from "lucide-react";
import { useAdmin } from "@/context/AdminContext";

export default function MessagesPage() {
  const { messages, messagesLoading, refreshMessages, markMessageRead, deleteMessage } = useAdmin();
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const unread = messages.filter((m) => !m.isRead).length;

  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this message? This cannot be undone.")) return;
    setDeletingId(id);
    await deleteMessage(id);
    setDeletingId(null);
    if (expandedId === id) setExpandedId(null);
  };

  const handleExpand = async (id: number) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
      const msg = messages.find((m) => m.id === id);
      if (msg && !msg.isRead) await markMessageRead(id);
    }
  };

  return (
    <div data-testid="page-messages">
      <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-black flex items-center gap-2" style={{ color: "var(--theme-secondary)" }}>
            Messages
            {unread > 0 && (
              <span className="text-sm font-black px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: "var(--theme-primary)" }}>
                {unread} new
              </span>
            )}
          </h1>
          <p className="text-sm opacity-50 mt-1" style={{ color: "var(--theme-text)" }}>
            Customer feedback &amp; contact form submissions
          </p>
        </div>
        <button
          onClick={() => void refreshMessages()}
          disabled={messagesLoading}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all hover:scale-105 disabled:opacity-50"
          style={{ backgroundColor: "var(--theme-secondary)", color: "white" }}
        >
          <RefreshCw size={13} className={messagesLoading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
        {[
          { label: "Total", value: messages.length, color: "var(--theme-primary)" },
          { label: "Unread", value: unread, color: "#3b82f6" },
          { label: "Read", value: messages.length - unread, color: "#10b981" },
        ].map((s, i) => (
          <motion.div key={s.label} className="rounded-2xl p-4 shadow-sm" style={{ backgroundColor: "white", border: "1.5px solid rgba(0,0,0,0.06)" }} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <div className="text-2xl font-black" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs opacity-50 mt-0.5 uppercase tracking-wide" style={{ color: "var(--theme-text)" }}>{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Messages list */}
      <motion.div className="rounded-2xl shadow-sm overflow-hidden" style={{ backgroundColor: "white", border: "1.5px solid rgba(0,0,0,0.06)" }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }}>
        <div className="px-6 py-4 border-b flex items-center gap-2" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
          <MessageSquare size={16} style={{ color: "var(--theme-primary)" }} />
          <h2 className="font-black text-sm uppercase tracking-wide" style={{ color: "var(--theme-secondary)" }}>All Messages</h2>
        </div>

        {messages.length === 0 ? (
          <div className="py-20 text-center">
            <Mail size={36} className="mx-auto mb-3 opacity-15" />
            <p className="text-sm opacity-40" style={{ color: "var(--theme-text)" }}>
              {messagesLoading ? "Loading messages..." : "No messages yet. They'll appear here when customers write to you."}
            </p>
          </div>
        ) : (
          <div className="divide-y" style={{ borderColor: "rgba(0,0,0,0.05)" }}>
            <AnimatePresence>
              {messages.map((msg, i) => (
                <motion.div
                  key={msg.id}
                  layout
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ delay: i * 0.04 }}
                  style={{ opacity: deletingId === msg.id ? 0.4 : 1, transition: "opacity 0.2s" }}
                >
                  {/* Row */}
                  <div className="px-5 py-4 flex flex-wrap gap-3 items-center">
                    {/* Unread dot + icon */}
                    <div className="relative shrink-0">
                      {!msg.isRead && (
                        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full" style={{ backgroundColor: "var(--theme-primary)" }} />
                      )}
                      {msg.isRead ? (
                        <MailOpen size={18} className="opacity-30" style={{ color: "var(--theme-secondary)" }} />
                      ) : (
                        <Mail size={18} style={{ color: "var(--theme-primary)" }} />
                      )}
                    </div>

                    {/* Name + subject */}
                    <div className="flex-1 min-w-[140px]">
                      <div className={`text-sm ${msg.isRead ? "font-semibold opacity-70" : "font-black"}`} style={{ color: "var(--theme-secondary)" }}>
                        {msg.name}
                      </div>
                      <div className="text-xs opacity-50 truncate max-w-xs" style={{ color: "var(--theme-text)" }}>
                        {msg.subject || "(No subject)"}
                      </div>
                    </div>

                    {/* Email */}
                    <div className="text-xs opacity-50 hidden sm:block truncate max-w-[180px]" style={{ color: "var(--theme-text)" }}>
                      {msg.email}
                    </div>

                    {/* Time */}
                    <div className="text-xs opacity-40 hidden md:block shrink-0" style={{ color: "var(--theme-text)" }}>
                      {new Date(msg.createdAt).toLocaleDateString([], { month: "short", day: "numeric" })}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 shrink-0">
                      <button onClick={() => void handleExpand(msg.id)} className="p-1.5 rounded-lg cursor-pointer opacity-40 hover:opacity-70 transition-opacity" title="View message">
                        {expandedId === msg.id ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                      </button>
                      <button onClick={() => void handleDelete(msg.id)} disabled={deletingId === msg.id} className="p-1.5 rounded-lg cursor-pointer opacity-40 hover:opacity-70 transition-opacity disabled:opacity-20" title="Delete">
                        <Trash2 size={15} style={{ color: "var(--theme-primary)" }} />
                      </button>
                    </div>
                  </div>

                  {/* Expanded */}
                  <AnimatePresence>
                    {expandedId === msg.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-1" style={{ backgroundColor: "rgba(0,0,0,0.015)" }}>
                          {/* Message body */}
                          <div className="rounded-xl p-4 mb-4" style={{ backgroundColor: "white", border: "1.5px solid rgba(0,0,0,0.06)" }}>
                            <div className="flex items-center justify-between mb-3">
                              <div>
                                <span className="text-xs font-bold uppercase tracking-wide opacity-40" style={{ color: "var(--theme-text)" }}>From: </span>
                                <span className="text-xs font-bold" style={{ color: "var(--theme-secondary)" }}>{msg.name} &lt;{msg.email}&gt;</span>
                              </div>
                              <span className="text-xs opacity-40" style={{ color: "var(--theme-text)" }}>
                                {new Date(msg.createdAt).toLocaleString()}
                              </span>
                            </div>
                            {msg.subject && (
                              <div className="text-xs font-bold mb-2 opacity-60" style={{ color: "var(--theme-secondary)" }}>
                                Subject: {msg.subject}
                              </div>
                            )}
                            <p className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: "var(--theme-text)" }}>
                              {msg.message}
                            </p>
                          </div>

                          {/* Reply via email button */}
                          <a
                            href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject || "Your message to Boss Cafe")}&body=Hi ${encodeURIComponent(msg.name)},%0D%0A%0D%0A`}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white cursor-pointer hover:opacity-90 transition-opacity"
                            style={{ backgroundColor: "var(--theme-primary)" }}
                          >
                            <Reply size={13} />
                            Reply via Email
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </motion.div>
    </div>
  );
}
