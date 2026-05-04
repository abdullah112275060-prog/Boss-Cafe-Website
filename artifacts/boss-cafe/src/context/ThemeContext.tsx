import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type ThemeName = "classic" | "dark" | "fresh" | "ocean" | "purple" | "sunset" | "midnight";

interface ThemeContextType {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const themes: Record<ThemeName, { primary: string; secondary: string; accent: string; background: string; text: string }> = {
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
  ocean: {
    primary: "#0077B6",
    secondary: "#03045E",
    accent: "#00B4D8",
    background: "#F0F8FF",
    text: "#03045E",
  },
  purple: {
    primary: "#7B2FBE",
    secondary: "#2D1B69",
    accent: "#E040FB",
    background: "#FAF5FF",
    text: "#2D1B69",
  },
  sunset: {
    primary: "#F77F00",
    secondary: "#7B2D00",
    accent: "#FCBF49",
    background: "#FFFAF0",
    text: "#7B2D00",
  },
  midnight: {
    primary: "#C9A84C",
    secondary: "#12121F",
    accent: "#E8D5A3",
    background: "#0A0A10",
    text: "#E8D5A3",
  },
};

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeName>(() => {
    try {
      const saved = localStorage.getItem("bosscafe_theme");
      if (saved && saved in themes) return saved as ThemeName;
    } catch { /* ignore */ }
    return "classic";
  });

  const setTheme = (t: ThemeName) => {
    setThemeState(t);
    try { localStorage.setItem("bosscafe_theme", t); } catch { /* ignore */ }
  };

  useEffect(() => {
    const root = document.documentElement;
    const t = themes[theme];
    root.style.setProperty("--theme-primary", t.primary);
    root.style.setProperty("--theme-secondary", t.secondary);
    root.style.setProperty("--theme-accent", t.accent);
    root.style.setProperty("--theme-background", t.background);
    root.style.setProperty("--theme-text", t.text);
    root.style.setProperty("background-color", t.background);
    root.style.setProperty("color", t.text);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
  return ctx;
}
