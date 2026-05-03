import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type ThemeName = "classic" | "dark" | "fresh";

interface ThemeContextType {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const themes = {
  classic: {
    primary: "#E63946",
    secondary: "#1D3557",
    accent: "#F4A261",
    background: "#FFF8F5",
    text: "#1D3557",
  },
  dark: {
    primary: "#E94560",
    secondary: "#1A1A2E",
    accent: "#F5A623",
    background: "#0F0F23",
    text: "#FFFFFF",
  },
  fresh: {
    primary: "#2D6A4F",
    secondary: "#1B4332",
    accent: "#F4A261",
    background: "#F0FDF4",
    text: "#1B4332",
  }
};

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeName>("classic");

  useEffect(() => {
    const root = document.documentElement;
    const activeTheme = themes[theme];
    
    // Add smooth transition to the body/root
    root.style.transition = "all 0.3s ease";
    document.body.style.transition = "all 0.3s ease";

    // Set custom CSS variables for our custom styling if needed
    root.style.setProperty("--theme-primary", activeTheme.primary);
    root.style.setProperty("--theme-secondary", activeTheme.secondary);
    root.style.setProperty("--theme-accent", activeTheme.accent);
    root.style.setProperty("--theme-background", activeTheme.background);
    root.style.setProperty("--theme-text", activeTheme.text);

    // Override the generic shadcn variables for some specific items depending on theme
    // We could do full HSL conversion, but we can also just use CSS variables directly for backgrounds/text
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
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
