import { motion } from "framer-motion";
import { Heart, Zap, DollarSign, Users } from "lucide-react";

const values = [
  { icon: Heart, title: "Quality First", desc: "Every ingredient is hand-selected. We never cut corners when it comes to taste." },
  { icon: Zap, title: "Lightning Speed", desc: "Your time matters. We deliver hot, fresh food faster than anyone in the city." },
  { icon: DollarSign, title: "Honest Pricing", desc: "Premium food at prices that make sense. No hidden costs, no surprises." },
  { icon: Users, title: "Community", desc: "We're your neighbours. Deeply rooted in Lahore since day one." },
];

const team = [
  { name: "Hamza Malik", role: "Founder & CEO", avatar: "https://i.pravatar.cc/150?img=11" },
  { name: "Sana Rashid", role: "Head Chef", avatar: "https://i.pravatar.cc/150?img=47" },
  { name: "Bilal Ahmed", role: "Operations Director", avatar: "https://i.pravatar.cc/150?img=12" },
  { name: "Fatima Khan", role: "Customer Experience Lead", avatar: "https://i.pravatar.cc/150?img=48" },
];

export default function About() {
  return (
    <div className="pt-20 pb-16 min-h-screen">
      {/* Hero */}
      <div
        className="relative py-24 px-4 text-center overflow-hidden"
        style={{ backgroundColor: "var(--theme-secondary)" }}
        data-testid="section-about-hero"
      >
        <motion.h1
          className="text-4xl sm:text-5xl font-black text-white mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Our <span style={{ color: "var(--theme-accent)" }}>Story</span>
        </motion.h1>
        <motion.p
          className="text-white/70 text-lg max-w-xl mx-auto"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          From a single burger joint to Lahore's favourite restaurant chain
        </motion.p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Story */}
        <section className="py-20" data-testid="section-story">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span
                className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full"
                style={{ backgroundColor: "var(--theme-primary)", color: "white" }}
              >
                Est. 2015
              </span>
              <h2 className="text-3xl sm:text-4xl font-black mb-6" style={{ color: "var(--theme-secondary)" }}>
                Born on Lahore's Food Street
              </h2>
              <div className="space-y-4 opacity-70 leading-relaxed" style={{ color: "var(--theme-text)" }}>
                <p>
                  Founded in 2015, Boss Cafe started as a small burger joint in Lahore's legendary food street. With just three employees, a single fryer, and an unshakeable belief in bold flavours, we set out to prove that fast food could be done right.
                </p>
                <p>
                  Within a year, word had spread across the city. The queues grew longer, the regulars became family, and the name "Boss Cafe" became synonymous with the best burger in town.
                </p>
                <p>
                  Today, we serve thousands of happy customers daily across 12 locations nationwide. But the recipe hasn't changed — fresh ingredients, honest prices, and food made with genuine care. That's the Boss Cafe promise.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600"
                  alt="Boss Cafe restaurant interior"
                  className="w-full h-80 object-cover"
                />
              </div>
              <div
                className="absolute -bottom-6 -left-6 rounded-2xl p-5 shadow-xl"
                style={{ backgroundColor: "var(--theme-primary)", color: "white" }}
              >
                <div className="text-3xl font-black">12+</div>
                <div className="text-xs opacity-80 uppercase tracking-wide">Locations</div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Mission */}
        <section
          className="py-12 px-8 rounded-3xl mb-16 text-center"
          style={{ backgroundColor: "var(--theme-secondary)" }}
          data-testid="section-mission"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: "var(--theme-accent)" }}>
              Our Mission
            </div>
            <p className="text-2xl sm:text-3xl font-black text-white max-w-2xl mx-auto leading-snug">
              "Fresh ingredients, bold flavours, unforgettable experiences — every single time."
            </p>
          </motion.div>
        </section>

        {/* Values */}
        <section className="mb-20" data-testid="section-values">
          <motion.h2
            className="text-3xl font-black text-center mb-10"
            style={{ color: "var(--theme-secondary)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            What We Stand For
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                className="p-6 rounded-2xl shadow-md text-center"
                style={{ backgroundColor: "white" }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                data-testid={`card-value-${i}`}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: "var(--theme-primary)" }}
                >
                  <v.icon size={22} className="text-white" />
                </div>
                <h3 className="font-black text-base mb-2" style={{ color: "var(--theme-secondary)" }}>{v.title}</h3>
                <p className="text-xs opacity-60 leading-relaxed" style={{ color: "var(--theme-text)" }}>{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="mb-16" data-testid="section-team">
          <motion.h2
            className="text-3xl font-black text-center mb-10"
            style={{ color: "var(--theme-secondary)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Meet the Team
          </motion.h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                data-testid={`card-team-${i}`}
              >
                <div className="mb-4 mx-auto w-24 h-24 rounded-full overflow-hidden shadow-lg ring-4" style={{ ringColor: "var(--theme-primary)" }}>
                  <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <div className="font-black text-sm" style={{ color: "var(--theme-secondary)" }}>{member.name}</div>
                <div className="text-xs opacity-60 mt-1" style={{ color: "var(--theme-text)" }}>{member.role}</div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
