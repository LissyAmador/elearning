import type { CourseTheme } from "@/types/learning";

interface CourseThemeStyles {
  accentText: string;
  accentSurface: string;
  accentBorder: string;
  primaryButton: string;
  progressBar: string;
  glow: string;
  activeCard: string;
}

/**
 * Semantic class map for course chrome.
 * Values resolve to CSS variables in app/globals.css
 * (Navy + light surfaces + orange CTA). No purple tokens.
 *
 * Record keys (violet/blue/emerald/amber) are CourseTheme
 * identifiers from content data — they all map to the same
 * institutional brand.
 */
const semanticThemeStyles: CourseThemeStyles = {
  accentText: "text-primary",
  accentSurface: "bg-accent-soft",
  accentBorder: "border-accent-border",
  primaryButton: "button-primary",
  progressBar: "progress-fill",
  glow: "bg-hero-glow",
  activeCard: "card-interactive state-selected",
};

export const courseThemeStyles: Record<CourseTheme, CourseThemeStyles> = {
  violet: semanticThemeStyles,
  blue: semanticThemeStyles,
  emerald: semanticThemeStyles,
  amber: semanticThemeStyles,
};

export function formatDuration(minutes: number): string {
  return `${minutes} min`;
}
