import { motion } from "framer-motion";
import { Check, Palette } from "lucide-react";
import { useTheme, ThemeName, themes } from "@/context/ThemeContext";
import { useToast } from "@/hooks/use-toast";

interface ThemeMeta {
  label: string;
  description: string;
  emoji: string;
}

const themeMeta: Record<ThemeName, ThemeMeta> = {
  classic: { label: "Classic Red", description: "Bold red energy. The original Boss Cafe look.", emoji: "🔴" },
  dark: { label: "Dark Luxury", description: "Premium dark aesthetic. Sophisticated and moody.", emoji: "🌑" },
  fresh: { label: "Fresh Green", description: "Clean and natural. Fresh ingredients, fresh look.", emoji: "🌿" },
  ocean: { label: "Ocean Blue", description: "Cool and calm. Deep blue vibes from the sea.", emoji: "🌊" },
  purple: { label: "Royal Purple", description: "Bold and regal. Stand out from the crowd.", emoji: "💜" },
  sunset: { label: "Sunset Orange", description: "Warm and energetic. Like a Lahore sunset.", emoji: "🌅" },
  midnight: { label: "Midnight Gold", description: "Elegant dark with gold accents. Pure class.", emoji: "✨" },
};

const themeOrder: ThemeName[] = ["classic", "dark", "fresh", "ocean", "purple", "sunset", "midnight"];

export default function ThemeSettings() {
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();

  const handleActivate = (t: ThemeName) => {
    setTheme(t);
    toast({
      title: `${themeMeta[t].emoji} ${themeMeta[t].label} activated!`,
      description: "Theme is now live across the entire website.",
      duration: 2500,
    });
  };

  return (
    <div data-testid="page-theme-settings">
      <div className="mb-8">
        <h1 className="text-2xl font-black flex items-center gap-2" style={{ color: "var(--theme-secondary)" }}>
          <Palette size={22} style={{ color: "var(--theme-primary)" }} />
          Theme Settings
        </h1>
        <p className="text-sm opacity-50 mt-1" style={{ color: "var(--theme-text)" }}>
          Choose from 7 themes — changes apply live across the entire website
        </p>
      </div>

      {/* Active theme preview banner */}
      <motion.div
        key={theme}
        className="rounded-2xl p-5 mb-8 flex items-center gap-4"
        style={{ backgroundColor: themes[theme].secondary, color: "white" }}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0" style={{ backgroundColor: themes[theme].primary }}>
          {themeMeta[theme].emoji}
        </div>
        <div className="flex-1">
          <div className="font-black text-lg">{themeMeta[theme].label}</div>
          <div className="text-sm opacity-60">{themeMeta[theme].description}</div>
        </div>
        <div className="flex gap-2">
          {(["primary", "secondary", "accent"] as const).map((k) => (
            <div key={k} className="w-8 h-8 rounded-full shadow-md" style={{ backgroundColor: themes[theme][k], border: "2px solid rgba(255,255,255,0.2)" }} title={k} />
          ))}
        </div>
      </motion.div>

      {/* Theme grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {themeOrder.map((t, i) => {
          const meta = themeMeta[t];
          const colors = themes[t];
          const isActive = theme === t;

          return (
            <motion.div
              key={t}
              className="rounded-2xl overflow-hidden shadow-sm cursor-pointer"
              style={{
                backgroundColor: "white",
                border: isActive ? `2.5px solid ${colors.primary}` : "1.5px solid rgba(0,0,0,0.06)",
                boxShadow: isActive ? `0 0 0 4px ${colors.primary}22` : undefined,
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -4, boxShadow: `0 12px 30px rgba(0,0,0,0.12)` }}
              onClick={() => handleActivate(t)}
              data-testid={`theme-card-${t}`}
            >
              {/* Color preview bar */}
              <div className="h-24 relative flex items-end p-3 gap-2" style={{ background: `linear-gradient(135deg, ${colors.secondary} 0%, ${colors.secondary}CC 100%)` }}>
                {/* Decorative circles */}
                <div className="absolute top-3 right-3 w-12 h-12 rounded-full opacity-20" style={{ backgroundColor: colors.primary }} />
                <div className="absolute top-6 right-8 w-8 h-8 rounded-full opacity-15" style={{ backgroundColor: colors.accent }} />

                {/* Color swatches */}
                <div className="flex items-end gap-2 z-10">
                  <div className="w-10 h-10 rounded-xl shadow-lg" style={{ backgroundColor: colors.primary }} />
                  <div className="w-7 h-7 rounded-lg shadow-md" style={{ backgroundColor: colors.accent }} />
                  <div className="w-5 h-5 rounded-lg shadow-sm" style={{ backgroundColor: colors.background }} />
                </div>

                {/* Active badge */}
                {isActive && (
                  <motion.div
                    className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold"
                    style={{ backgroundColor: colors.primary, color: "white" }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <Check size={11} />
                    Active
                  </motion.div>
                )}

                {/* Emoji */}
                <div className="absolute top-3 right-3 text-xl">{meta.emoji}</div>
              </div>

              {/* Info */}
              <div className="p-4">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-black text-sm" style={{ color: "var(--theme-secondary)" }}>{meta.label}</h3>
                </div>
                <p className="text-xs opacity-50 mb-4" style={{ color: "var(--theme-text)" }}>{meta.description}</p>

                {/* Color hex row */}
                <div className="flex gap-2 mb-4">
                  {(["primary", "secondary", "accent"] as const).map((k) => (
                    <div key={k} className="flex-1 rounded-lg py-1.5 flex flex-col items-center gap-0.5" style={{ backgroundColor: colors[k] + "12" }}>
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: colors[k] }} />
                      <div className="text-[9px] font-mono opacity-50" style={{ color: "var(--theme-text)" }}>{colors[k]}</div>
                    </div>
                  ))}
                </div>

                <motion.button
                  onClick={(e) => { e.stopPropagation(); handleActivate(t); }}
                  disabled={isActive}
                  className="w-full py-2 rounded-xl text-xs font-bold text-white cursor-pointer disabled:opacity-70 transition-all"
                  style={{ backgroundColor: isActive ? colors.secondary : colors.primary }}
                  whileHover={!isActive ? { scale: 1.03 } : {}}
                  whileTap={!isActive ? { scale: 0.97 } : {}}
                  data-testid={`button-activate-theme-${t}`}
                >
                  {isActive ? `✓ Currently Active` : `Apply ${meta.label}`}
                </motion.button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
