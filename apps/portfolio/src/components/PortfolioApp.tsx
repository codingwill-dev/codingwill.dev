import { Component, type ReactNode, useEffect, useState } from "react";
import {
  PORTFOLIO,
  STATIONS,
  type Locale,
  type StationId,
  type Theme,
} from "@/data/portfolio";
import { CadScene } from "./cad/CadScene";
import { StationDrawer } from "./StationDrawer";

class SceneErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  const stored = window.localStorage.getItem("codingwill-theme");
  if (stored === "light" || stored === "dark") return stored;
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function getInitialLocale(): Locale {
  if (typeof window === "undefined") return "en";
  const stored = window.localStorage.getItem("codingwill-locale");
  return stored === "es" ? "es" : "en";
}

export function PortfolioApp() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [activeStation, setActiveStation] = useState<StationId | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("codingwill-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = locale;
    window.localStorage.setItem("codingwill-locale", locale);
  }, [locale]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Keyboard shortcuts: 1-4 select station, Escape returns to overview
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveStation(null);
        return;
      }
      const idx = Number(e.key) - 1;
      if (idx >= 0 && idx < STATIONS.length) {
        setActiveStation(STATIONS[idx].id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleStation = (id: StationId) => {
    setActiveStation(prev => (prev === id ? null : id));
  };

  return (
    <main className="relative h-screen w-screen overflow-hidden select-none">
      {/* 3D Holographic CAD Viewport */}
      <SceneErrorBoundary
        fallback={
          <div className="fixed inset-0 flex items-center justify-center p-6 text-center text-xs text-muted-foreground">
            WebGL unavailable — use the CAD module dock below to explore.
          </div>
        }
      >
        <CadScene
          activeStation={activeStation}
          onSelectStation={setActiveStation}
          theme={theme}
          locale={locale}
          reducedMotion={reducedMotion}
        />
      </SceneErrorBoundary>

      {/* HUD Overlay */}
      <div className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-between p-3 sm:p-5">
        {/* Top Bar */}
        <header className="flex items-start justify-between gap-3">
          <div className="cad-panel pointer-events-auto max-w-md px-3.5 py-2.5">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 bg-accent" />
              <h1 className="text-sm font-bold tracking-tight text-foreground sm:text-base">
                {PORTFOLIO.brand.domain}
              </h1>
              <span className="hidden text-[11px] text-muted-foreground sm:inline">
                / {PORTFOLIO.brand.name}
              </span>
            </div>
            <p className="mt-1 text-[11px] leading-snug text-muted-foreground">
              {PORTFOLIO.brand.tagline[locale]}
            </p>
          </div>

          {/* Controls: Language + Theme */}
          <div className="cad-panel pointer-events-auto flex items-center divide-x divide-border text-[11px]">
            <button
              type="button"
              onClick={() => setLocale(l => (l === "en" ? "es" : "en"))}
              aria-label="Toggle language"
              className="px-2.5 py-2 font-medium text-foreground transition-colors hover:text-accent"
            >
              {locale === "en" ? "EN" : "ES"}
            </button>
            <button
              type="button"
              onClick={() => setTheme(t => (t === "dark" ? "light" : "dark"))}
              aria-label="Toggle theme"
              className="px-2.5 py-2 font-medium text-foreground transition-colors hover:text-accent"
            >
              {theme === "dark" ? "DARK" : "LIGHT"}
            </button>
          </div>
        </header>

        {/* Bottom Dock + Hint */}
        <footer className="flex flex-col items-center gap-2">
          {!activeStation && (
            <p className="hidden text-[11px] tracking-wide text-muted-foreground sm:block">
              {PORTFOLIO.brand.hint[locale]}
            </p>
          )}
          <nav
            aria-label="CAD Modules"
            className="cad-panel pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto p-1 text-[11px]"
          >
            <button
              type="button"
              onClick={() => setActiveStation(null)}
              className={`shrink-0 px-2.5 py-1.5 transition-colors ${
                activeStation === null
                  ? "bg-accent text-accent-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {PORTFOLIO.brand.resetView[locale]}
            </button>
            {STATIONS.map((station, i) => {
              const active = activeStation === station.id;
              return (
                <button
                  key={station.id}
                  type="button"
                  onClick={() => toggleStation(station.id)}
                  className={`flex shrink-0 items-center gap-1.5 px-2.5 py-1.5 transition-colors ${
                    active
                      ? "bg-accent text-accent-foreground font-semibold"
                      : "text-foreground/85 hover:text-accent"
                  }`}
                >
                  <span className="opacity-60">{i + 1}</span>
                  <span>{station.label[locale]}</span>
                </button>
              );
            })}
          </nav>
        </footer>
      </div>

      {/* Station Technical Drawer */}
      <StationDrawer
        stationId={activeStation}
        locale={locale}
        onClose={() => setActiveStation(null)}
      />
    </main>
  );
}
