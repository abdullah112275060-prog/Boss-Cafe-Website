import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});
type FormData = z.infer<typeof schema>;

const contactInfo = [
  { icon: MapPin, label: "Address", value: "Main Boulevard, Gulberg III, Lahore, Pakistan" },
  { icon: Phone, label: "Phone", value: "+92 42 3571 0000" },
  { icon: Clock, label: "Hours", value: "Mon–Sun: 11:00 AM – 1:00 AM" },
  { icon: Mail, label: "Email", value: "hello@bosscafe.pk" },
];

export default function Contact() {
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (_data: FormData) => {
    await new Promise((r) => setTimeout(r, 800));
    toast({
      title: "Message sent!",
      description: "We'll get back to you shortly.",
      duration: 4000,
    });
    reset();
  };

  return (
    <div className="pt-20 pb-16 min-h-screen">
      {/* Header */}
      <div
        className="py-20 px-4 text-center"
        style={{ backgroundColor: "var(--theme-secondary)" }}
        data-testid="section-contact-header"
      >
        <motion.h1
          className="text-4xl sm:text-5xl font-black text-white mb-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Get in <span style={{ color: "var(--theme-accent)" }}>Touch</span>
        </motion.h1>
        <motion.p
          className="text-white/70 text-lg"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          We'd love to hear from you
        </motion.p>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-black mb-8" style={{ color: "var(--theme-secondary)" }}>
              Visit Us
            </h2>
            <div className="space-y-6 mb-10">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex items-start gap-4" data-testid={`contact-info-${info.label.toLowerCase()}`}>
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: "var(--theme-primary)" }}
                  >
                    <info.icon size={18} className="text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wide opacity-50 mb-0.5" style={{ color: "var(--theme-text)" }}>
                      {info.label}
                    </div>
                    <div className="text-sm font-medium" style={{ color: "var(--theme-secondary)" }}>
                      {info.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div
              className="rounded-2xl overflow-hidden h-56 flex items-center justify-center relative shadow-md"
              style={{ backgroundColor: "rgba(0,0,0,0.06)", border: "2px dashed rgba(0,0,0,0.12)" }}
              data-testid="map-placeholder"
            >
              <div className="text-center">
                <MapPin size={32} className="mx-auto mb-2" style={{ color: "var(--theme-primary)" }} />
                <p className="font-bold text-sm" style={{ color: "var(--theme-secondary)" }}>Find us on Google Maps</p>
                <p className="text-xs opacity-50 mt-1" style={{ color: "var(--theme-text)" }}>Gulberg III, Lahore</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-black mb-8" style={{ color: "var(--theme-secondary)" }}>
              Send a Message
            </h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" data-testid="contact-form">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wide mb-2 opacity-60" style={{ color: "var(--theme-text)" }}>
                  Your Name
                </label>
                <input
                  {...register("name")}
                  placeholder="e.g. Ahmed Khan"
                  className="w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all duration-200 focus:ring-2"
                  style={{
                    border: errors.name ? "1.5px solid var(--theme-primary)" : "1.5px solid rgba(0,0,0,0.12)",
                    backgroundColor: "white",
                    color: "var(--theme-secondary)",
                  }}
                  data-testid="input-name"
                />
                {errors.name && (
                  <p className="text-xs mt-1" style={{ color: "var(--theme-primary)" }}>{errors.name.message}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wide mb-2 opacity-60" style={{ color: "var(--theme-text)" }}>
                  Email Address
                </label>
                <input
                  {...register("email")}
                  type="email"
                  placeholder="e.g. ahmed@email.com"
                  className="w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all"
                  style={{
                    border: errors.email ? "1.5px solid var(--theme-primary)" : "1.5px solid rgba(0,0,0,0.12)",
                    backgroundColor: "white",
                    color: "var(--theme-secondary)",
                  }}
                  data-testid="input-email"
                />
                {errors.email && (
                  <p className="text-xs mt-1" style={{ color: "var(--theme-primary)" }}>{errors.email.message}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wide mb-2 opacity-60" style={{ color: "var(--theme-text)" }}>
                  Message
                </label>
                <textarea
                  {...register("message")}
                  rows={5}
                  placeholder="Tell us what's on your mind..."
                  className="w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all resize-none"
                  style={{
                    border: errors.message ? "1.5px solid var(--theme-primary)" : "1.5px solid rgba(0,0,0,0.12)",
                    backgroundColor: "white",
                    color: "var(--theme-secondary)",
                  }}
                  data-testid="input-message"
                />
                {errors.message && (
                  <p className="text-xs mt-1" style={{ color: "var(--theme-primary)" }}>{errors.message.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl font-bold text-white text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 cursor-pointer"
                style={{ backgroundColor: "var(--theme-primary)" }}
                data-testid="button-contact-submit"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
