import type { Theme } from "@/data/portfolio";

export interface CadPalette {
  bg: string;
  fog: string;
  gridCell: string;
  gridSection: string;
  wire: string;
  wireMuted: string;
  fill: string;
  accent: string;
  trace: string;
}

export const CAD_PALETTES: Record<Theme, CadPalette> = {
  dark: {
    bg: "#1b2130",
    fog: "#1b2130",
    gridCell: "#27314a",
    gridSection: "#3b4c73",
    wire: "#74b3e7",
    wireMuted: "#4a648c",
    fill: "#2a4166",
    accent: "#ff6b01",
    trace: "#3b527a",
  },
  light: {
    bg: "#f5f7fa",
    fog: "#f5f7fa",
    gridCell: "#dde5ef",
    gridSection: "#b7c6d9",
    wire: "#2b5278",
    wireMuted: "#7a93ad",
    fill: "#cfe2f5",
    accent: "#006cac",
    trace: "#a9bfd4",
  },
};
