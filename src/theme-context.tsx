import { Theme } from "@astryxdesign/core/theme";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { silohausTheme } from "./silohaus";
import type { ColorMode } from "./theme";

interface ColorModeValue {
  mode: ColorMode;
  setMode: (mode: ColorMode) => void;
}

const ColorModeContext = createContext<ColorModeValue | null>(null);

function initialMode(): ColorMode {
  const saved = localStorage.getItem("silohaus-theme");
  return saved === "light" ? "light" : "dark";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ColorMode>(initialMode);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", mode);
    localStorage.setItem("silohaus-theme", mode);
  }, [mode]);

  return (
    <ColorModeContext.Provider value={{ mode, setMode }}>
      <Theme theme={silohausTheme} mode={mode}>
        {children}
      </Theme>
    </ColorModeContext.Provider>
  );
}

export function useColorMode(): ColorModeValue {
  const value = useContext(ColorModeContext);
  if (!value) throw new Error("useColorMode must be used inside ThemeProvider");
  return value;
}
