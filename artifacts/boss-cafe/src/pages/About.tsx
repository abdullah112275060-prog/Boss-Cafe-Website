import { motion } from "framer-motion";
import { Heart, Zap, DollarSign, Users, ChefHat, Clock, MapPin, Star } from "lucide-react";

const values = [
  { icon: Heart, title: "Quality First", desc: "Every ingredient is hand-selected. We never cut corners when it comes to taste." },
  { icon: Zap, title: "Lightning Speed", desc: "Your time matters. We deliver hot, fresh food faster than anyone in the city." },
  { icon: DollarSign, title: "Honest Pricing", desc: "Premium food at prices that make sense. No hidden costs, no surprises." },
  { icon: Users, title: "Community", desc: "We're your neighbours. Deeply rooted in Lahore since day one." },
];

const team = [
  { name: "Hamza Malik", role: "Founder & CEO", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80" },
  { name: "Sana Rashid", role: "Head Chef", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80" },
  { name: "Bilal Ahmed", role: "Operations Director", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80" },
  { name: "Fatima Khan", role: "Customer Experience", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80" },
];

const milestones = [
  { year: "2015", title: "Founded", desc: "Started in a tiny kitchen in Gulberg with a dream and a single fryer." },
  { year: "2017", title: "First 1,000 Fans", desc: "Word spread across Lahore. Long queues became our daily normal." },
  { year: "2019", title: "Lahore's #1 Burger", desc: "Voted best burger in Lahore by Food & Eat Magazine." },
  { year: "2022", title: "Online Ordering", desc: "Launched our website and app so fans can order from anywhere." },
  { year: "2025", title: "12 Locations", desc: "Now serving thousands of happy customers daily across Pakistan." },
];

const stats = [
  { value: "12+", label: "Locations", icon: MapPin },
  { value: "50K+", label: "Happy Customers", icon: Users },
  { value: "5★", label: "Avg Rating", icon: Star },
  { value: "10 Yrs", label: "Experience", icon: Clock },
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function About() {
  return (
    <div className="pt-20 pb-16 min-h-screen">
      {/* ─── HERO ─── */}
      <div
        className="relative py-28 px-4 text-center overflow-hidden"
        style={{ backgroundColor: "var(--theme-secondary)" }}
        data-testid="section-about-hero"
      >
        {/* Decorative blobs */}
        {["-left-16 -top-16", "-right-16 -bottom-16"].map((pos, i) => (
          <motion.div
            key={i}
            className={`absolute ${pos} w-64 h-64 rounded-full pointer-events-none`}
            style={{ backgroundColor: "var(--theme-primary)", opacity: 0.08 }}
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 5 + i * 2, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-4 py-1.5 rounded-full" style={{ backgroundColor: "var(--theme-primary)", color: "white" }}>
            Est. 2015 · Lahore, Pakistan
          </span>
          <h1 className="text-4xl sm:text-6xl font-black text-white mb-4">
            Our <span style={{ color: "var(--theme-accent)" }}>Story</span>
          </h1>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            From a single burger joint to Lahore's most-loved restaurant chain
          </p>
        </motion.div>
      </div>

      {/* ─── STATS ROW ─── */}
      <div className="py-8 px-4" style={{ backgroundColor: "var(--theme-primary)" }}>
        <motion.div
          className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 text-center"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {stats.map((s) => (
            <motion.div key={s.label} variants={fadeUp} className="text-white">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2" style={{ backgroundColor: "rgba(255,255,255,0.15)" }}>
                <s.icon size={18} className="text-white" />
              </div>
              <div className="text-2xl font-black">{s.value}</div>
              <div className="text-xs opacity-70 uppercase tracking-wide">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ─── STORY SECTION ─── */}
        <section className="py-20" data-testid="section-story">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <h2 className="text-3xl sm:text-4xl font-black mb-6" style={{ color: "var(--theme-secondary)" }}>
                Born on Lahore's <span style={{ color: "var(--theme-primary)" }}>Food Street</span>
              </h2>
              <div className="space-y-4 opacity-75 leading-relaxed text-sm" style={{ color: "var(--theme-text)" }}>
                <p>
                  Founded in 2015, <strong style={{ color: "var(--theme-secondary)" }}>Boss Cafe</strong> started as a small burger joint in Lahore's legendary food street. With just three employees, a single fryer, and an unshakeable belief in bold flavours, we set out to prove that fast food could be done right.
                </p>
                <p>
                  Within a year, word had spread across the city. The queues grew longer, the regulars became family, and the name "Boss Cafe" became synonymous with the best burger in town.
                </p>
                <p>
                  Today, we serve thousands of happy customers daily across 12 locations nationwide. But the recipe hasn't changed — fresh ingredients, honest prices, and food made with genuine care. That's the <strong style={{ color: "var(--theme-primary)" }}>Boss Cafe</strong> promise.
                </p>
              </div>
            </motion.div>

            <motion.div className="relative" initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <motion.div className="rounded-3xl overflow-hidden shadow-2xl" whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 200 }}>
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80"
                  alt="Boss Cafe restaurant"
                  className="w-full h-80 object-cover"
                />
              </motion.div>
              {/* Floating chef badge */}
              <motion.div
                className="absolute -bottom-5 -right-5 rounded-2xl p-4 shadow-xl flex items-center gap-3"
                style={{ backgroundColor: "var(--theme-secondary)", color: "white" }}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChefHat size={24} style={{ color: "var(--theme-accent)" }} />
                <div>
                  <div className="text-sm font-black">Fresh Daily</div>
                  <div className="text-xs opacity-60">No frozen food</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ─── MISSION ─── */}
        <section
          className="py-14 px-8 rounded-3xl mb-16 text-center relative overflow-hidden"
          style={{ backgroundColor: "var(--theme-secondary)" }}
          data-testid="section-mission"
        >
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            style={{ background: "radial-gradient(ellipse at 30% 50%, rgba(255,255,255,0.03) 0%, transparent 60%)" }}
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative z-10"
          >
            <div className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: "var(--theme-accent)" }}>Our Mission</div>
            <p className="text-2xl sm:text-3xl font-black text-white max-w-2xl mx-auto leading-snug">
              "Fresh ingredients, bold flavours, unforgettable experiences — every single time."
            </p>
          </motion.div>
        </section>

        {/* ─── VALUES ─── */}
        <section className="mb-20" data-testid="section-values">
          <motion.h2
            className="text-3xl font-black text-center mb-10"
            style={{ color: "var(--theme-secondary)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            What We <span style={{ color: "var(--theme-primary)" }}>Stand For</span>
          </motion.h2>
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {values.map((v) => (
              <motion.div
                key={v.title}
                className="p-6 rounded-2xl shadow-md text-center"
                style={{ backgroundColor: "white", border: "1.5px solid rgba(0,0,0,0.06)" }}
                variants={fadeUp}
                whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                data-testid={`card-value-${v.title}`}
              >
                <motion.div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: "var(--theme-primary)" }}
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  <v.icon size={24} className="text-white" />
                </motion.div>
                <h3 className="font-black text-base mb-2" style={{ color: "var(--theme-secondary)" }}>{v.title}</h3>
                <p className="text-xs opacity-60 leading-relaxed" style={{ color: "var(--theme-text)" }}>{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ─── TIMELINE ─── */}
        <section className="mb-20">
          <motion.h2
            className="text-3xl font-black text-center mb-12"
            style={{ color: "var(--theme-secondary)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Our <span style={{ color: "var(--theme-primary)" }}>Journey</span>
          </motion.h2>
          <div className="relative">
            {/* Center line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 hidden lg:block" style={{ backgroundColor: "rgba(0,0,0,0.08)" }} />
            <div className="space-y-8 lg:space-y-0">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  className={`flex flex-col lg:flex-row items-center gap-6 ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                >
                  <div className={`flex-1 ${i % 2 === 0 ? "lg:text-right" : "lg:text-left"}`}>
                    <div
                      className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-2"
                      style={{ backgroundColor: "var(--theme-primary)", color: "white" }}
                    >
                      {m.year}
                    </div>
                    <h3 className="font-black text-lg mb-1" style={{ color: "var(--theme-secondary)" }}>{m.title}</h3>
                    <p className="text-sm opacity-60" style={{ color: "var(--theme-text)" }}>{m.desc}</p>
                  </div>
                  {/* Dot */}
                  <div className="w-5 h-5 rounded-full border-4 shrink-0 z-10 hidden lg:block" style={{ backgroundColor: "var(--theme-primary)", borderColor: "white", boxShadow: "0 0 0 4px var(--theme-primary)" }} />
                  <div className="flex-1 hidden lg:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── TEAM ─── */}
        <section className="mb-20" data-testid="section-team">
          <motion.h2
            className="text-3xl font-black text-center mb-10"
            style={{ color: "var(--theme-secondary)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Meet the <span style={{ color: "var(--theme-primary)" }}>Team</span>
          </motion.h2>
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-6"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {team.map((member) => (
              <motion.div
                key={member.name}
                className="text-center p-5 rounded-2xl"
                style={{ backgroundColor: "white", border: "1.5px solid rgba(0,0,0,0.06)" }}
                variants={fadeUp}
                whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                data-testid={`card-team-${member.name}`}
              >
                <motion.div
                  className="mb-4 mx-auto w-24 h-24 rounded-full overflow-hidden shadow-lg"
                  style={{ border: "3px solid var(--theme-primary)" }}
                  whileHover={{ scale: 1.08 }}
                >
                  <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                </motion.div>
                <div className="font-black text-sm" style={{ color: "var(--theme-secondary)" }}>{member.name}</div>
                <div className="text-xs opacity-60 mt-1" style={{ color: "var(--theme-text)" }}>{member.role}</div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ─── GALLERY ─── */}
        <section className="mb-16">
          <motion.h2
            className="text-3xl font-black text-center mb-10"
            style={{ color: "var(--theme-secondary)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            A Taste of <span style={{ color: "var(--theme-primary)" }}>Boss Cafe</span>
          </motion.h2>
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 gap-4"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {[
              "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80",
              "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500&q=80",
              "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&q=80",
              "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=500&q=80",
              "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&q=80",
              "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500&q=80",
            ].map((src, i) => (
              <motion.div
                key={i}
                className="rounded-2xl overflow-hidden aspect-square"
                variants={fadeUp}
                whileHover={{ scale: 1.04 }}
              >
                <img src={src} alt={`Boss Cafe food ${i + 1}`} className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </motion.div>
        </section>
      </div>
    </div>
  );
}
