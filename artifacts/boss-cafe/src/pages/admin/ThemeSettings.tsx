import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useTheme, ThemeName } from "@/context/ThemeContext";
import { useToast } from "@/hooks/use-toast";

interface ThemeConfig {
  name: string;
  label: string;
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  description: string;
}

const defaultThemes: Record<ThemeName, ThemeConfig> = {
  classic: {
    name: "classic",
    label: "Classic Red",
    primary: "#E63946",
    secondary: "#1D3557",
    accent: "#F4A261",
    background: "#FFF8F5",
    description: "Bold red energy. The original Boss Cafe look.",
  },
  dark: {
    name: "dark",
    label: "Dark Luxury",
    primary: "#E94560",
    secondary: "#1A1A2E",
    accent: "#F5A623",
    background: "#0F0F23",
    description: "Premium dark aesthetic. Sophisticated and moody.",
  },
  fresh: {
    name: "fresh",
    label: "Fresh Green",
    primary: "#2D6A4F",
    secondary: "#1B4332",
    accent: "#F4A261",
    background: "#F0FDF4",
    description: "Clean and natural. Fresh ingredients, fresh look.",
  },
};

export default function ThemeSettings() {
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();
  const [customColors, setCustomColors] = useState<Record<ThemeName, ThemeConfig>>({ ...defaultThemes });

  const handleColorChange = (themeName: ThemeName, key: keyof ThemeConfig, value: string) => {
    setCustomColors((prev) => ({
      ...prev,
      [themeName]: { ...prev[themeName], [key]: value },
    }));
  };

  const handleSave = (themeName: ThemeName) => {
    if (theme === themeName) {
      setTheme(themeName);
    }
    toast({
      title: "Theme saved",
      description: `${customColors[themeName].label} colors updated.`,
      duration: 3000,
    });
  };

  const handleActivate = (themeName: ThemeName) => {
    setTheme(themeName);
    toast({
      title: "Theme activated",
      description: `${customColors[themeName].label} is now active across the site.`,
      duration: 2500,
    });
  };

  return (
    <div data-testid="page-theme-settings">
      <div className="mb-8">
        <h1 className="text-2xl font-black" style={{ color: "var(--theme-secondary)" }}>Theme Settings</h1>
        <p className="text-sm opacity-50 mt-1" style={{ color: "var(--theme-text)" }}>
          Customise and activate themes across the entire site
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {(Object.keys(defaultThemes) as ThemeName[]).map((themeName, i) => {
          const config = customColors[themeName];
          const isActive = theme === themeName;

          return (
            <motion.div
              key={themeName}
              className="rounded-2xl overflow-hidden shadow-sm"
              style={{
                backgroundColor: "white",
                border: isActive ? `2px solid var(--theme-primary)` : "1.5px solid rgba(0,0,0,0.06)",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              data-testid={`theme-card-${themeName}`}
            >
              {/* Preview bar */}
              <div
                className="h-20 relative flex items-center justify-center gap-2"
                style={{ backgroundColor: config.background }}
              >
                <div className="w-10 h-10 rounded-full shadow-md" style={{ backgroundColor: config.primary }} />
                <div className="w-8 h-8 rounded-full shadow-md" style={{ backgroundColor: config.secondary }} />
                <div className="w-6 h-6 rounded-full shadow-md" style={{ backgroundColor: config.accent }} />
                {isActive && (
                  <div
                    className="absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: config.primary }}
                  >
                    <Check size={13} className="text-white" />
                  </div>
                )}
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-black text-base" style={{ color: "var(--theme-secondary)" }}>
                    {config.label}
                  </h3>
                  {isActive && (
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: "var(--theme-primary)", color: "white" }}
                    >
                      Active
                    </span>
                  )}
                </div>
                <p className="text-xs opacity-50 mb-5" style={{ color: "var(--theme-text)" }}>{config.description}</p>

                {/* Color pickers */}
                <div className="space-y-3 mb-5">
                  {(["primary", "secondary", "accent"] as const).map((colorKey) => (
                    <div key={colorKey} className="flex items-center gap-3">
                      <input
                        type="color"
                        value={config[colorKey]}
                        onChange={(e) => handleColorChange(themeName, colorKey, e.target.value)}
                        className="w-8 h-8 rounded-lg cursor-pointer border-0 p-0.5"
                        style={{ border: "1.5px solid rgba(0,0,0,0.12)" }}
                        data-testid={`color-picker-${themeName}-${colorKey}`}
                      />
                      <div className="flex-1">
                        <div className="text-xs font-bold capitalize opacity-60" style={{ color: "var(--theme-text)" }}>{colorKey}</div>
                        <div className="text-xs font-mono opacity-40" style={{ color: "var(--theme-text)" }}>{config[colorKey]}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleSave(themeName)}
                    className="flex-1 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all"
                    style={{ border: "1.5px solid rgba(0,0,0,0.12)", color: "var(--theme-secondary)" }}
                    data-testid={`button-save-theme-${themeName}`}
                  >
                    Save Colors
                  </button>
                  <button
                    onClick={() => handleActivate(themeName)}
                    disabled={isActive}
                    className="flex-1 py-2 rounded-xl text-xs font-bold text-white cursor-pointer transition-all disabled:opacity-50"
                    style={{ backgroundColor: isActive ? "var(--theme-secondary)" : "var(--theme-primary)" }}
                    data-testid={`button-activate-theme-${themeName}`}
                  >
                    {isActive ? "Active" : "Activate"}
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
