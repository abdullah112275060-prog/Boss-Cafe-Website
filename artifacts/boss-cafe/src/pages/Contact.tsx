import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Mail, Send } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { useAdmin } from "@/context/AdminContext";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  subject: z.string().min(3, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});
type FormData = z.infer<typeof schema>;

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Contact() {
  const { toast } = useToast();
  const { restaurantInfo } = useAdmin();

  const contactInfo = [
    { icon: MapPin, label: "Address", value: restaurantInfo.address, color: "#E8353B" },
    { icon: Phone, label: "Phone", value: restaurantInfo.phone, color: "#3b82f6" },
    { icon: Clock, label: "Hours", value: restaurantInfo.hours, color: "#10b981" },
    { icon: Mail, label: "Email", value: restaurantInfo.email, color: "var(--theme-accent)" },
  ];

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (_data: FormData) => {
    await new Promise((r) => setTimeout(r, 800));
    toast({ title: "Message Sent! 🎉", description: "We'll get back to you shortly.", duration: 4000 });
    reset();
  };

  return (
    <div className="pt-20 pb-16 min-h-screen">
      {/* Header */}
      <div
        className="relative py-24 px-4 text-center overflow-hidden"
        style={{ backgroundColor: "var(--theme-secondary)" }}
        data-testid="section-contact-header"
      >
        {["-left-16 -top-16", "-right-16 bottom-0"].map((pos, i) => (
          <motion.div
            key={i}
            className={`absolute ${pos} w-56 h-56 rounded-full pointer-events-none`}
            style={{ backgroundColor: "var(--theme-primary)", opacity: 0.07 }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 5 + i * 2, repeat: Infinity }}
          />
        ))}
        <motion.div className="relative z-10" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="text-4xl sm:text-6xl font-black text-white mb-3">
            Get in <span style={{ color: "var(--theme-accent)" }}>Touch</span>
          </h1>
          <p className="text-white/70 text-lg">We'd love to hear from you</p>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Info + Map */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="text-2xl font-black mb-8" style={{ color: "var(--theme-secondary)" }}>Visit Us</h2>

            <motion.div className="space-y-4 mb-8" variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
              {contactInfo.map((info) => (
                <motion.div
                  key={info.label}
                  className="flex items-start gap-4 p-4 rounded-2xl"
                  style={{ backgroundColor: "white", border: "1.5px solid rgba(0,0,0,0.06)" }}
                  variants={fadeUp}
                  whileHover={{ x: 4 }}
                  data-testid={`contact-info-${info.label.toLowerCase()}`}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: info.color + "15" }}
                  >
                    <info.icon size={18} style={{ color: info.color }} />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wide opacity-50 mb-0.5" style={{ color: "var(--theme-text)" }}>
                      {info.label}
                    </div>
                    <div className="text-sm font-semibold" style={{ color: "var(--theme-secondary)" }}>{info.value}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* WhatsApp CTA */}
            <motion.a
              href="https://wa.me/924235710000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 w-full justify-center py-3 rounded-2xl text-white font-bold text-sm mb-6 cursor-pointer"
              style={{ backgroundColor: "#25D366" }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <SiWhatsapp size={18} />
              Chat on WhatsApp
            </motion.a>

            {/* Map placeholder */}
            <motion.div
              className="rounded-2xl overflow-hidden h-56 flex flex-col items-center justify-center shadow-sm"
              style={{ background: "linear-gradient(135deg, rgba(0,0,0,0.04) 0%, rgba(0,0,0,0.08) 100%)", border: "2px dashed rgba(0,0,0,0.1)" }}
              data-testid="map-placeholder"
              whileHover={{ scale: 1.01 }}
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <MapPin size={36} className="mb-2" style={{ color: "var(--theme-primary)" }} />
              </motion.div>
              <p className="font-bold text-sm" style={{ color: "var(--theme-secondary)" }}>Find us on Google Maps</p>
              <p className="text-xs opacity-50 mt-1 text-center px-4" style={{ color: "var(--theme-text)" }}>{restaurantInfo.address}</p>
            </motion.div>
          </motion.div>

          {/* Right: Form */}
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="text-2xl font-black mb-8" style={{ color: "var(--theme-secondary)" }}>Send a Message</h2>

            <motion.div
              className="rounded-2xl p-6 shadow-sm"
              style={{ backgroundColor: "white", border: "1.5px solid rgba(0,0,0,0.06)" }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" data-testid="contact-form">
                {/* Name */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide mb-1.5 opacity-60" style={{ color: "var(--theme-text)" }}>Your Name</label>
                  <input
                    {...register("name")}
                    placeholder="e.g. Ahmed Khan"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                    style={{ border: `1.5px solid ${errors.name ? "var(--theme-primary)" : "rgba(0,0,0,0.12)"}`, color: "var(--theme-secondary)", backgroundColor: "#fafafa" }}
                    data-testid="input-name"
                  />
                  {errors.name && <p className="text-xs mt-1" style={{ color: "var(--theme-primary)" }}>{errors.name.message}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide mb-1.5 opacity-60" style={{ color: "var(--theme-text)" }}>Email Address</label>
                  <input
                    {...register("email")}
                    type="email"
                    placeholder="e.g. ahmed@email.com"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                    style={{ border: `1.5px solid ${errors.email ? "var(--theme-primary)" : "rgba(0,0,0,0.12)"}`, color: "var(--theme-secondary)", backgroundColor: "#fafafa" }}
                    data-testid="input-email"
                  />
                  {errors.email && <p className="text-xs mt-1" style={{ color: "var(--theme-primary)" }}>{errors.email.message}</p>}
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide mb-1.5 opacity-60" style={{ color: "var(--theme-text)" }}>Subject</label>
                  <input
                    {...register("subject")}
                    placeholder="e.g. Feedback about my order"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                    style={{ border: `1.5px solid ${errors.subject ? "var(--theme-primary)" : "rgba(0,0,0,0.12)"}`, color: "var(--theme-secondary)", backgroundColor: "#fafafa" }}
                  />
                  {errors.subject && <p className="text-xs mt-1" style={{ color: "var(--theme-primary)" }}>{errors.subject.message}</p>}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide mb-1.5 opacity-60" style={{ color: "var(--theme-text)" }}>Message</label>
                  <textarea
                    {...register("message")}
                    rows={4}
                    placeholder="Tell us what's on your mind..."
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all resize-none"
                    style={{ border: `1.5px solid ${errors.message ? "var(--theme-primary)" : "rgba(0,0,0,0.12)"}`, color: "var(--theme-secondary)", backgroundColor: "#fafafa" }}
                    data-testid="input-message"
                  />
                  {errors.message && <p className="text-xs mt-1" style={{ color: "var(--theme-primary)" }}>{errors.message.message}</p>}
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl font-bold text-white text-sm cursor-pointer disabled:opacity-60 flex items-center justify-center gap-2"
                  style={{ backgroundColor: "var(--theme-primary)" }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  data-testid="button-contact-submit"
                >
                  {isSubmitting ? (
                    <motion.span className="flex items-center gap-2">
                      Sending
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className="w-1 h-1 rounded-full bg-white inline-block"
                          animate={{ y: [0, -4, 0] }}
                          transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                        />
                      ))}
                    </motion.span>
                  ) : (
                    <>
                      <Send size={15} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
