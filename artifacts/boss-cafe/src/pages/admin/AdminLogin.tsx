import { useState } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff, Lock, User } from "lucide-react";
import { useAdmin } from "@/context/AdminContext";

const schema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});
type FormData = z.infer<typeof schema>;

export default function AdminLogin() {
  const [, setLocation] = useLocation();
  const { login } = useAdmin();
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 500));
    const success = login(data.username, data.password);
    if (success) {
      setLocation("/admin/dashboard");
    } else {
      setLoginError("Invalid username or password");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ backgroundColor: "var(--theme-background)" }}
      data-testid="page-admin-login"
    >
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="text-3xl font-black tracking-widest mb-1">
            <span style={{ color: "var(--theme-primary)" }}>BOSS</span>
            <span style={{ color: "var(--theme-accent)" }}>CAFÉ</span>
          </div>
          <div className="text-xs font-bold uppercase tracking-widest opacity-50" style={{ color: "var(--theme-text)" }}>
            Admin Panel
          </div>
        </div>

        <div
          className="rounded-2xl p-8 shadow-lg"
          style={{ backgroundColor: "white", border: "1.5px solid rgba(0,0,0,0.06)" }}
        >
          <h1 className="text-xl font-black mb-1" style={{ color: "var(--theme-secondary)" }}>Welcome back</h1>
          <p className="text-xs opacity-50 mb-6" style={{ color: "var(--theme-text)" }}>Sign in to manage your restaurant</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" data-testid="admin-login-form">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wide mb-2 opacity-60" style={{ color: "var(--theme-text)" }}>
                Username
              </label>
              <div className="relative">
                <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40" style={{ color: "var(--theme-text)" }} />
                <input
                  {...register("username")}
                  placeholder="admin"
                  className="w-full pl-9 pr-4 py-3 rounded-xl text-sm outline-none transition-all"
                  style={{
                    border: `1.5px solid ${errors.username ? "var(--theme-primary)" : "rgba(0,0,0,0.12)"}`,
                    backgroundColor: "white",
                    color: "var(--theme-secondary)",
                  }}
                  data-testid="input-admin-username"
                />
              </div>
              {errors.username && <p className="text-xs mt-1" style={{ color: "var(--theme-primary)" }}>{errors.username.message}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wide mb-2 opacity-60" style={{ color: "var(--theme-text)" }}>
                Password
              </label>
              <div className="relative">
                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40" style={{ color: "var(--theme-text)" }} />
                <input
                  {...register("password")}
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-10 py-3 rounded-xl text-sm outline-none transition-all"
                  style={{
                    border: `1.5px solid ${errors.password ? "var(--theme-primary)" : "rgba(0,0,0,0.12)"}`,
                    backgroundColor: "white",
                    color: "var(--theme-secondary)",
                  }}
                  data-testid="input-admin-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 opacity-40 hover:opacity-70 cursor-pointer"
                  data-testid="button-toggle-password"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.password && <p className="text-xs mt-1" style={{ color: "var(--theme-primary)" }}>{errors.password.message}</p>}
            </div>

            {loginError && (
              <div
                className="text-xs px-3 py-2 rounded-lg text-center"
                style={{ backgroundColor: "rgba(230,57,70,0.1)", color: "var(--theme-primary)" }}
                data-testid="text-login-error"
              >
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-xl font-bold text-white text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 cursor-pointer mt-2"
              style={{ backgroundColor: "var(--theme-primary)" }}
              data-testid="button-admin-login"
            >
              {isSubmitting ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p className="text-xs text-center mt-4 opacity-40" style={{ color: "var(--theme-text)" }}>
            Default: admin / bosscafe123
          </p>
        </div>
      </div>
    </div>
  );
}
