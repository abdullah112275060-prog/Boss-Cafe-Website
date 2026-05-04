import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Lock, User, Eye, EyeOff, CheckCircle, Shield } from "lucide-react";
import { useAdmin } from "@/context/AdminContext";
import { useToast } from "@/hooks/use-toast";

const API_BASE = `${import.meta.env.BASE_URL.replace(/\/$/, "")}/api`;

const passwordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(6, "New password must be at least 6 characters").optional().or(z.literal("")),
  confirmPassword: z.string().optional().or(z.literal("")),
}).refine((d) => !d.newPassword || d.newPassword === d.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

const usernameSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newUsername: z.string().min(3, "Username must be at least 3 characters"),
});

type PasswordForm = z.infer<typeof passwordSchema>;
type UsernameForm = z.infer<typeof usernameSchema>;

export default function ChangePassword() {
  const { token, logout } = useAdmin();
  const { toast } = useToast();
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [tab, setTab] = useState<"password" | "username">("password");

  const pwForm = useForm<PasswordForm>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { currentPassword: "", newPassword: "", confirmPassword: "" },
  });

  const unForm = useForm<UsernameForm>({
    resolver: zodResolver(usernameSchema),
    defaultValues: { currentPassword: "", newUsername: "" },
  });

  const callApi = async (body: object) => {
    const res = await fetch(`${API_BASE}/auth/change-password`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(body),
    });
    const data = await res.json() as { error?: string; success?: boolean; username?: string };
    if (!res.ok) throw new Error((data.error as string) || "Failed");
    return data;
  };

  const onPasswordSubmit = async (data: PasswordForm) => {
    if (!data.newPassword) { toast({ title: "Enter a new password", duration: 3000 }); return; }
    try {
      await callApi({ currentPassword: data.currentPassword, newPassword: data.newPassword });
      toast({ title: "Password changed! ✅", description: "Please log in again with your new password.", duration: 4000 });
      pwForm.reset();
      setTimeout(() => logout(), 2000);
    } catch (err) {
      toast({ title: "Error", description: err instanceof Error ? err.message : "Failed to change password", duration: 4000 });
    }
  };

  const onUsernameSubmit = async (data: UsernameForm) => {
    try {
      const result = await callApi({ currentPassword: data.currentPassword, newUsername: data.newUsername });
      toast({ title: "Username changed! ✅", description: `Your new username is: ${result.username ?? data.newUsername}. Please log in again.`, duration: 4000 });
      unForm.reset();
      setTimeout(() => logout(), 2000);
    } catch (err) {
      toast({ title: "Error", description: err instanceof Error ? err.message : "Failed to change username", duration: 4000 });
    }
  };

  return (
    <div data-testid="page-change-password">
      <div className="mb-8">
        <h1 className="text-2xl font-black flex items-center gap-2" style={{ color: "var(--theme-secondary)" }}>
          <Shield size={22} style={{ color: "var(--theme-primary)" }} />
          Security Settings
        </h1>
        <p className="text-sm opacity-50 mt-1" style={{ color: "var(--theme-text)" }}>
          Change your admin username or password
        </p>
      </div>

      <div className="max-w-lg space-y-6">
        {/* Tab selector */}
        <div className="flex gap-2 p-1 rounded-xl" style={{ backgroundColor: "rgba(0,0,0,0.05)" }}>
          {(["password", "username"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="flex-1 py-2 rounded-lg text-sm font-bold cursor-pointer transition-all capitalize"
              style={{
                backgroundColor: tab === t ? "white" : "transparent",
                color: tab === t ? "var(--theme-secondary)" : "rgba(0,0,0,0.4)",
                boxShadow: tab === t ? "0 1px 4px rgba(0,0,0,0.12)" : "none",
              }}
            >
              {t === "password" ? "🔒 Change Password" : "👤 Change Username"}
            </button>
          ))}
        </div>

        {/* Password tab */}
        {tab === "password" && (
          <motion.div
            key="password"
            className="rounded-2xl shadow-sm overflow-hidden"
            style={{ backgroundColor: "white", border: "1.5px solid rgba(0,0,0,0.06)" }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="px-6 py-4 border-b flex items-center gap-2" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
              <Lock size={15} style={{ color: "var(--theme-primary)" }} />
              <h2 className="font-black text-sm uppercase tracking-wide" style={{ color: "var(--theme-secondary)" }}>Change Password</h2>
            </div>
            <form onSubmit={pwForm.handleSubmit(onPasswordSubmit)} className="p-6 space-y-4">
              {/* Current password */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wide mb-1.5 opacity-60" style={{ color: "var(--theme-text)" }}>Current Password</label>
                <div className="relative">
                  <input
                    {...pwForm.register("currentPassword")}
                    type={showCurrent ? "text" : "password"}
                    placeholder="Your current password"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none pr-10"
                    style={{ border: `1.5px solid ${pwForm.formState.errors.currentPassword ? "var(--theme-primary)" : "rgba(0,0,0,0.12)"}`, color: "var(--theme-secondary)", backgroundColor: "#fafafa" }}
                  />
                  <button type="button" onClick={() => setShowCurrent(!showCurrent)} className="absolute right-3 top-1/2 -translate-y-1/2 opacity-40 cursor-pointer hover:opacity-70">
                    {showCurrent ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {pwForm.formState.errors.currentPassword && <p className="text-xs mt-1" style={{ color: "var(--theme-primary)" }}>{pwForm.formState.errors.currentPassword.message}</p>}
              </div>

              {/* New password */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wide mb-1.5 opacity-60" style={{ color: "var(--theme-text)" }}>New Password</label>
                <div className="relative">
                  <input
                    {...pwForm.register("newPassword")}
                    type={showNew ? "text" : "password"}
                    placeholder="Min. 6 characters"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none pr-10"
                    style={{ border: `1.5px solid ${pwForm.formState.errors.newPassword ? "var(--theme-primary)" : "rgba(0,0,0,0.12)"}`, color: "var(--theme-secondary)", backgroundColor: "#fafafa" }}
                  />
                  <button type="button" onClick={() => setShowNew(!showNew)} className="absolute right-3 top-1/2 -translate-y-1/2 opacity-40 cursor-pointer hover:opacity-70">
                    {showNew ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {pwForm.formState.errors.newPassword && <p className="text-xs mt-1" style={{ color: "var(--theme-primary)" }}>{pwForm.formState.errors.newPassword.message}</p>}
              </div>

              {/* Confirm */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wide mb-1.5 opacity-60" style={{ color: "var(--theme-text)" }}>Confirm New Password</label>
                <input
                  {...pwForm.register("confirmPassword")}
                  type="password"
                  placeholder="Repeat new password"
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                  style={{ border: `1.5px solid ${pwForm.formState.errors.confirmPassword ? "var(--theme-primary)" : "rgba(0,0,0,0.12)"}`, color: "var(--theme-secondary)", backgroundColor: "#fafafa" }}
                />
                {pwForm.formState.errors.confirmPassword && <p className="text-xs mt-1" style={{ color: "var(--theme-primary)" }}>{pwForm.formState.errors.confirmPassword.message}</p>}
              </div>

              <motion.button type="submit" disabled={pwForm.formState.isSubmitting} className="w-full py-3 rounded-xl font-bold text-white text-sm cursor-pointer disabled:opacity-60 flex items-center justify-center gap-2" style={{ backgroundColor: "var(--theme-primary)" }} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                {pwForm.formState.isSubmitting ? "Saving…" : <><CheckCircle size={15} /> Save New Password</>}
              </motion.button>

              <p className="text-xs opacity-40 text-center" style={{ color: "var(--theme-text)" }}>
                You will be logged out automatically after changing your password.
              </p>
            </form>
          </motion.div>
        )}

        {/* Username tab */}
        {tab === "username" && (
          <motion.div
            key="username"
            className="rounded-2xl shadow-sm overflow-hidden"
            style={{ backgroundColor: "white", border: "1.5px solid rgba(0,0,0,0.06)" }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="px-6 py-4 border-b flex items-center gap-2" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
              <User size={15} style={{ color: "var(--theme-primary)" }} />
              <h2 className="font-black text-sm uppercase tracking-wide" style={{ color: "var(--theme-secondary)" }}>Change Username</h2>
            </div>
            <form onSubmit={unForm.handleSubmit(onUsernameSubmit)} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wide mb-1.5 opacity-60" style={{ color: "var(--theme-text)" }}>New Username</label>
                <div className="relative">
                  <User size={13} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40" />
                  <input
                    {...unForm.register("newUsername")}
                    placeholder="e.g. boss_admin"
                    className="w-full pl-9 pr-4 py-3 rounded-xl text-sm outline-none"
                    style={{ border: `1.5px solid ${unForm.formState.errors.newUsername ? "var(--theme-primary)" : "rgba(0,0,0,0.12)"}`, color: "var(--theme-secondary)", backgroundColor: "#fafafa" }}
                  />
                </div>
                {unForm.formState.errors.newUsername && <p className="text-xs mt-1" style={{ color: "var(--theme-primary)" }}>{unForm.formState.errors.newUsername.message}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wide mb-1.5 opacity-60" style={{ color: "var(--theme-text)" }}>Current Password (to confirm)</label>
                <div className="relative">
                  <Lock size={13} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40" />
                  <input
                    {...unForm.register("currentPassword")}
                    type="password"
                    placeholder="Your current password"
                    className="w-full pl-9 pr-4 py-3 rounded-xl text-sm outline-none"
                    style={{ border: `1.5px solid ${unForm.formState.errors.currentPassword ? "var(--theme-primary)" : "rgba(0,0,0,0.12)"}`, color: "var(--theme-secondary)", backgroundColor: "#fafafa" }}
                  />
                </div>
                {unForm.formState.errors.currentPassword && <p className="text-xs mt-1" style={{ color: "var(--theme-primary)" }}>{unForm.formState.errors.currentPassword.message}</p>}
              </div>

              <motion.button type="submit" disabled={unForm.formState.isSubmitting} className="w-full py-3 rounded-xl font-bold text-white text-sm cursor-pointer disabled:opacity-60 flex items-center justify-center gap-2" style={{ backgroundColor: "var(--theme-primary)" }} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                {unForm.formState.isSubmitting ? "Saving…" : <><CheckCircle size={15} /> Save New Username</>}
              </motion.button>
            </form>
          </motion.div>
        )}
      </div>
    </div>
  );
}
