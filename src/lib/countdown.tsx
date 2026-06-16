import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { X, Droplet } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useI18n } from "./i18n";

const KEY_END = "liqui-offer-end";
const KEY_CLOSED = "liqui-banner-closed";
const DURATION = 14 * 24 * 60 * 60 * 1000;

type Remaining = { d: number; h: number; m: number; s: number };
type Ctx = { end: number; remaining: Remaining; bannerOpen: boolean; closeBanner: () => void };
const CountdownContext = createContext<Ctx | null>(null);

function compute(end: number): Remaining {
  const ms = Math.max(0, end - Date.now());
  return {
    d: Math.floor(ms / 86400000),
    h: Math.floor((ms % 86400000) / 3600000),
    m: Math.floor((ms % 3600000) / 60000),
    s: Math.floor((ms % 60000) / 1000),
  };
}

export function CountdownProvider({ children }: { children: ReactNode }) {
  const [end, setEnd] = useState<number>(() => Date.now() + DURATION);
  const [remaining, setRemaining] = useState<Remaining>(() => compute(Date.now() + DURATION));
  const [bannerOpen, setBannerOpen] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY_END);
      let e = saved ? Number(saved) : NaN;
      if (!Number.isFinite(e) || e < Date.now()) {
        e = Date.now() + DURATION;
        localStorage.setItem(KEY_END, String(e));
      }
      setEnd(e);
      const closed = localStorage.getItem(KEY_CLOSED);
      if (closed === String(e)) setBannerOpen(false);
    } catch {}
  }, []);

  useEffect(() => {
    setRemaining(compute(end));
    const id = setInterval(() => {
      const r = compute(end);
      setRemaining(r);
      if (r.d === 0 && r.h === 0 && r.m === 0 && r.s === 0) {
        clearInterval(id);
      }
    }, 1000);
    return () => clearInterval(id);
  }, [end]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.style.setProperty("--banner-h", bannerOpen ? "52px" : "0px");
  }, [bannerOpen]);

  const closeBanner = () => {
    setBannerOpen(false);
    try { localStorage.setItem(KEY_CLOSED, String(end)); } catch {}
  };

  return (
    <CountdownContext.Provider value={{ end, remaining, bannerOpen, closeBanner }}>
      {children}
    </CountdownContext.Provider>
  );
}

export function useCountdown() {
  const c = useContext(CountdownContext);
  if (!c) throw new Error("CountdownProvider missing");
  return c;
}

const pad = (n: number) => String(n).padStart(2, "0");

export function CountdownBanner() {
  const { remaining, bannerOpen, closeBanner } = useCountdown();
  const { t } = useI18n();
  if (!bannerOpen) return null;
  const { d, h, m, s } = remaining;
  return (
    <div className="fixed inset-x-0 top-0 z-[60]">
      <div className="relative overflow-hidden bg-[var(--gradient-aqua)] text-aqua-deep shadow-[0_4px_24px_-4px_oklch(0.55_0.14_215/.5)]">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <svg className="absolute inset-x-0 bottom-0 h-full w-[200%] animate-wave" viewBox="0 0 1200 40" preserveAspectRatio="none">
            <path d="M0 22 Q150 4 300 22 T600 22 T900 22 T1200 22 V40 H0 Z" fill="white" opacity=".22" />
            <path d="M0 28 Q150 12 300 28 T600 28 T900 28 T1200 28 V40 H0 Z" fill="white" opacity=".15" />
          </svg>
        </div>
        <div className="relative mx-auto flex max-w-6xl items-center justify-center gap-3 px-10 py-3 text-sm sm:gap-4 sm:text-base">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="absolute inset-0 animate-ping rounded-full bg-aqua-deep/70" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-aqua-deep" />
          </span>
          <Droplet className="hidden h-5 w-5 shrink-0 sm:block" />
          <span className="font-semibold hidden sm:inline">{t.countdown.bannerLabel}</span>
          <span className="font-semibold sm:hidden">{t.countdown.bannerShort}</span>
          <Pills d={d} h={h} m={m} s={s} />
          <Link to="/order" className="ml-1 hidden rounded-full bg-aqua-deep px-4 py-1.5 text-sm font-semibold text-white backdrop-blur transition hover:opacity-90 md:inline-flex shadow-[0_2px_12px_-2px_oklch(0.4_0.1_220/.4)]">
            {t.countdown.cta}
          </Link>
        </div>
        <button onClick={closeBanner} aria-label="Close" className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-aqua-deep/15 text-aqua-deep transition hover:bg-aqua-deep/30">
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function Pills({ d, h, m, s }: Remaining) {
  return (
    <div className="flex items-center gap-1.5">
      {[{ v: d, l: "d" }, { v: h, l: "h" }, { v: m, l: "m" }, { v: s, l: "s" }].map((it) => (
        <span key={it.l} className="flex flex-col items-center rounded-lg bg-white px-2.5 py-1 font-mono text-sm tabular-nums font-bold text-aqua-deep backdrop-blur shadow-[0_2px_8px_-2px_rgba(0,0,0,.15)]">
          {pad(it.v)}
          <span className="text-[9px] font-medium text-aqua-deep/70 leading-none">{it.l}</span>
        </span>
      ))}
    </div>
  );
}

export function CountdownChip({ variant = "light", className = "" }: { variant?: "light" | "dark"; className?: string }) {
  const { remaining } = useCountdown();
  const { t } = useI18n();
  const { d, h, m, s } = remaining;
  const base = variant === "light"
    ? "glass text-foreground border-aqua/40"
    : "bg-white/15 border border-white/30 text-white backdrop-blur";
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-semibold shadow-sm ${base} ${className}`}>
      <Droplet className={`h-3.5 w-3.5 ${variant === "light" ? "text-aqua-deep" : "text-white"} animate-pulse`} />
      <span className="uppercase tracking-wider opacity-70">{t.countdown.endsIn}</span>
      <span className="font-mono tabular-nums font-bold">
        {pad(d)}:{pad(h)}:{pad(m)}:{pad(s)}
      </span>
    </span>
  );
}

export function PriceTag({
  price = 34.99,
  original = 69.99,
  showCountdown = true,
  className = "",
  size = "md",
}: { price?: number; original?: number; showCountdown?: boolean; className?: string; size?: "md" | "lg" }) {
  const fmt = (n: number) => n.toFixed(2).replace(".", ",") + " €";
  const main = size === "lg" ? "text-4xl md:text-5xl" : "text-3xl";
  return (
    <div className={`flex flex-wrap items-center gap-x-3 gap-y-2 ${className}`}>
      <div className="flex items-baseline gap-2">
        <span className={`${main} font-semibold tracking-tight`}>{fmt(price)}</span>
        <span className="text-sm text-muted-foreground line-through">{fmt(original)}</span>
        <span className="rounded-full bg-[var(--gradient-aqua)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
          −50%
        </span>
      </div>
      {showCountdown && <CountdownChip />}
    </div>
  );
}
