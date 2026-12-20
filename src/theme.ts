import { defineTheme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral";

export const silohausTheme = defineTheme({
  name: "silohaus",
  extends: neutralTheme,
  tokens: {
    "--color-background-body": ["#F4F6FA", "#0A0C10"],
    "--color-background-surface": ["#FFFFFF", "#121722"],
    "--color-background-card": ["#EEF2F8", "#181E2B"],
    "--color-background-popover": ["#FFFFFF", "#181E2B"],
    "--color-background-muted": ["#EEF2F8", "#121722"],
    "--color-text-primary": ["#0A0C10", "#F2F5FA"],
    "--color-text-secondary": ["#2C384C", "#B8C4D9"],
    "--color-text-disabled": ["#5C6B82", "#8B98AE"],
    "--color-accent": ["#4F8BFF", "#4F8BFF"],
    "--color-text-accent": ["#3E6BC3", "#6EA0FF"],
    "--color-on-accent": ["#0A0C10", "#0A0C10"],
    "--color-border": ["#D5DDEA", "#1E2636"],
    "--color-border-emphasized": ["#C3CDDD", "#2C384C"],
    "--color-success": ["#047857", "#6EE7B7"],
    "--color-success-muted": ["#D1FAE5", "#0E2A22"],
    "--color-warning": ["#92400E", "#FCD34D"],
    "--color-warning-muted": ["#FEF3C7", "#2E2308"],
    "--color-error": ["#9F1239", "#FDA4AF"],
    "--color-error-muted": ["#FFE4E6", "#33111A"],
    "--color-info": ["#3E6BC3", "#4F8BFF"],
    "--color-text-info": ["#3E6BC3", "#6EA0FF"],
    "--font-family-body": '"IBM Plex Sans", "Segoe UI", sans-serif',
    "--font-family-heading": '"IBM Plex Sans", "Segoe UI", sans-serif',
    "--font-family-code": '"JetBrains Mono", "SF Mono", ui-monospace, Menlo, monospace',
  },
});

export type ColorMode = "light" | "dark";
