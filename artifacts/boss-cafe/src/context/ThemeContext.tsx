import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type ThemeName = "classic" | "dark" | "fresh";

interface ThemeContextType {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const themes = {
  classic: {
    primary: "#E8353B",
    secondary: "#1A2F4E",
    accent: "#F5A623",
    background: "#FFF9F5",
    text: "#1A2F4E",
  },
  dark: {
    primary: "#FF3C5C",
    secondary: "#0D0D1A",
    accent: "#FFB800",
    background: "#0A0A14",
    text: "#F0F0FF",
  },
  fresh: {
    primary: "#22863A",
    secondary: "#0D2B1A",
    accent: "#F4C430",
    background: "#F0FDF4",
    text: "#0D2B1A",
  },
};

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeName>(() => {
    try {
      const saved = localStorage.getItem("bosscafe_theme");
      if (saved === "classic" || saved === "dark" || saved === "fresh") return saved;
    } catch { /* ignore */ }
    return "classic";
  });

  const setTheme = (t: ThemeName) => {
    setThemeState(t);
    try { localStorage.setItem("bosscafe_theme", t); } catch { /* ignore */ }
  };

  useEffect(() => {
    const root = document.documentElement;
    const activeTheme = themes[theme];
    root.style.transition = "background-color 0.4s ease, color 0.4s ease";
    root.style.setProperty("--theme-primary", activeTheme.primary);
    root.style.setProperty("--theme-secondary", activeTheme.secondary);
    root.style.setProperty("--theme-accent", activeTheme.accent);
    root.style.setProperty("--theme-background", activeTheme.background);
    root.style.setProperty("--theme-text", activeTheme.text);
    root.style.setProperty("background-color", activeTheme.background);
    root.style.setProperty("color", activeTheme.text);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
}
