import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Activity, Bluetooth, Droplet, Bell, Flame, BatteryCharging, Heart,
  Dumbbell, Footprints, Bike, Trophy, Sparkles, ArrowRight, Check, Star,
  Apple, Play, Smartphone, MapPin, Plus, RotateCcw, Gauge, Thermometer, Watch, Waves, Target, Zap,
} from "lucide-react";

const bottleHero = { url: "/images/satis-bottle-1.png" };
const bottleOpen = { url: "/images/satis-bottle-3.png" };
const bottleRun = { url: "/images/satis-bottle-2.png" };
import { useI18n, Modal } from "@/lib/i18n";
import { PriceTag } from "@/lib/countdown";
import { SiteNav, SiteFooter } from "@/components/SiteNav";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Liqui Model 1 — Hydration. Smarter than ever." },
      { name: "description", content: "Liqui Model 1: the intelligent water bottle that analyzes, optimizes and supports your daily hydration goal." },
      { property: "og:title", content: "Liqui Model 1 — Smart Water Bottle" },
      { property: "og:description", content: "Hydration. Smarter than ever." },
      { property: "og:image", content: bottleHero.url },
      { property: "og:type", content: "product" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Landing,
});

/* ---------- Reveal on scroll ---------- */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setVisible(true), io.disconnect()),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, visible };
}

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: "opacity 900ms cubic-bezier(.2,.8,.2,1), transform 900ms cubic-bezier(.2,.8,.2,1)",
      }}
      className={className}
    >
      {children}
    </div>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  const { t } = useI18n();
  return (
    <section id="top" className="hero-bg relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-aqua/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-1/2 h-96 w-96 rounded-full bg-[oklch(0.65_0.13_210/.25)] blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-aqua-deep" />
            {t.hero.badge}
          </span>
          <h1 className="mt-6 text-5xl leading-[1.02] md:text-7xl">
            {t.hero.title1} <br />
            <span className="text-gradient italic">{t.hero.title2}</span> {t.hero.title3}
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
            {t.hero.desc}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#features" className="group inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-medium text-foreground transition hover:bg-white">
              {t.hero.discover}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <Link to="/order" className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:opacity-90">
              {t.hero.order}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-8 space-y-2">
            <PriceTag />
            <div className="text-xs text-muted-foreground">{t.hero.inclShipping} · {t.hero.shipping}</div>
          </div>
        </div>

        <div className="relative mx-auto h-[560px] w-full max-w-md">
          <div className="absolute inset-x-10 bottom-8 h-40 rounded-[50%] bg-aqua/40 blur-3xl" />
          <FloatingTag className="left-0 top-16" delay={300}>
            <Droplet className="h-3.5 w-3.5 text-aqua-deep" />
            {t.hero.tagGoal}
          </FloatingTag>
          <FloatingTag className="right-0 top-40" delay={600}>
            <Flame className="h-3.5 w-3.5 text-aqua-deep" />
            {t.hero.tagStreak}
          </FloatingTag>
          <FloatingTag className="left-4 bottom-20" delay={900}>
            <Bluetooth className="h-3.5 w-3.5 text-aqua-deep" />
            {t.hero.tagConnected}
          </FloatingTag>

          <img src={bottleHero.url} alt="Liqui Model 1 Smart Water Bottle"
            className="relative z-10 mx-auto h-full w-auto animate-float drop-shadow-[0_40px_60px_oklch(0.4_0.1_220/.25)]" />
          <div className="absolute bottom-24 left-1/2 -translate-x-1/2">
            <div className="relative h-10 w-10">
              <div className="absolute inset-0 rounded-full border-2 border-aqua animate-pulse-ring" />
              <div className="absolute inset-0 rounded-full border-2 border-aqua animate-pulse-ring" style={{ animationDelay: "1.2s" }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FloatingTag({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <div className={`absolute z-20 inline-flex items-center gap-1.5 rounded-full glass px-3 py-1.5 text-xs font-medium animate-float ${className}`}
      style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ---------- Science (Why Liqui) ---------- */
function Science() {
  const { t } = useI18n();
  return (
    <section id="science" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-aqua-deep">{t.science.kicker}</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              {t.science.title1}<span className="text-gradient italic">{t.science.title2}</span>
            </h2>
            <p className="mt-4 text-muted-foreground">{t.science.desc}</p>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.science.stats.map((s, i) => (
            <Reveal key={s.l} delay={i * 80}>
              <div className="relative h-full overflow-hidden rounded-3xl glass p-6">
                <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-aqua/20 blur-2xl" />
                <div className="text-4xl font-semibold text-gradient">{s.v}</div>
                <div className="mt-3 text-sm leading-snug">{s.l}</div>
                <div className="mt-3 text-[10px] uppercase tracking-wider text-muted-foreground">{s.s}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Features ---------- */
const featureIcons = [Droplet, Bluetooth, Activity, Bell, Flame, BatteryCharging];

function Features() {
  const { t } = useI18n();
  return (
    <section id="features" className="relative py-28">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-aqua-deep">{t.features.kicker}</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              {t.features.title1} <span className="text-gradient italic">{t.features.title2}</span>
            </h2>
            <p className="mt-4 text-muted-foreground">{t.features.desc}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {[Droplet, Bluetooth, Gauge, Bell, Flame, BatteryCharging].map((Icon, i) => (
                <span key={i} className="grid h-10 w-10 place-items-center rounded-2xl glass text-aqua-deep">
                  <Icon className="h-5 w-5" />
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {t.features.items.map((f, i) => {
            const Icon = featureIcons[i];
            return (
              <Reveal key={f.t} delay={i * 80}>
                <div className="group relative h-full overflow-hidden rounded-3xl glass p-7 transition duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-float)]">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--gradient-aqua)] text-white shadow-[0_8px_24px_-8px_oklch(0.55_0.14_215/.6)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight">{f.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.d}</p>
                  <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-aqua/20 blur-2xl transition duration-500 group-hover:bg-aqua/40" />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Athletes ---------- */
const sportIcons = [Dumbbell, Footprints, Heart, Bike, Trophy, Activity];

function Athletes() {
  const { t } = useI18n();
  return (
    <section id="athletes" className="relative overflow-hidden py-28">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,oklch(0.92_0.05_200/.5),transparent)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2">
        <Reveal>
          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-aqua/20 blur-3xl" />
            <img src={bottleRun.url} alt="Liqui Model 1" className="relative rounded-[2rem] shadow-[var(--shadow-float)]" loading="lazy" />
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-aqua-deep">{t.athletes.kicker}</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              {t.athletes.title1} <span className="text-gradient italic">{t.athletes.title2}</span>
            </h2>
            <p className="mt-5 text-muted-foreground">{t.athletes.desc}</p>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {t.athletes.sports.map((label, i) => {
                const Icon = sportIcons[i];
                return (
                  <div key={label} className="flex flex-col items-center gap-2 rounded-2xl glass py-5 transition hover:-translate-y-0.5">
                    <Icon className="h-5 w-5 text-aqua-deep" />
                    <span className="text-xs font-medium">{label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Integrations ---------- */
const integrations = [
  { name: "Apple Health", sub: "iOS · HealthKit", Icon: Apple },
  { name: "Samsung Health", sub: "Android", Icon: Smartphone },
  { name: "Google Fit", sub: "Wear OS", Icon: Activity },
  { name: "Strava", sub: "Activities", Icon: MapPin },
];

function Integrations() {
  const { t } = useI18n();
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-aqua-deep">{t.integrations.kicker}</p>
            <h2 className="mt-3 text-3xl md:text-4xl">
              {t.integrations.title1} <span className="text-gradient italic">{t.integrations.title2}</span>
            </h2>
            <p className="mt-4 text-muted-foreground">{t.integrations.desc}</p>
            <div className="mt-6 flex justify-center gap-3">
              {[Apple, Smartphone, Activity, Watch].map((Icon, i) => (
                <span key={i} className="grid h-11 w-11 place-items-center rounded-2xl glass text-aqua-deep">
                  <Icon className="h-5 w-5" />
                </span>
              ))}
            </div>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {integrations.map((i, idx) => (
            <Reveal key={i.name} delay={idx * 80}>
              <div className="rounded-2xl glass p-6 text-center transition hover:-translate-y-0.5">
                <div className="mx-auto grid h-10 w-10 place-items-center rounded-xl bg-[var(--gradient-aqua)] text-white">
                  <i.Icon className="h-5 w-5" />
                </div>
                <div className="mt-4 font-semibold">{i.name}</div>
                <div className="text-xs text-muted-foreground">{i.sub}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- App Showcase (static mockup) ---------- */
function AppShowcase() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  return (
    <section id="app" className="relative overflow-hidden py-28">
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,oklch(0.88_0.07_220/.4),transparent)]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2">
        <Reveal>
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-aqua-deep">{t.app.kicker}</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              {t.app.title1} <span className="text-gradient italic">{t.app.title2}</span>
            </h2>
            <p className="mt-5 text-muted-foreground">{t.app.desc}</p>
            <ul className="mt-8 space-y-3 text-sm">
              {t.app.bullets.map((b) => (
                <li key={b} className="flex items-center gap-3">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-[var(--gradient-aqua)] text-white">
                    <Check className="h-3 w-3" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => setOpen(true)} className="inline-flex items-center gap-2 rounded-2xl bg-foreground px-5 py-3 text-sm font-medium text-background transition hover:opacity-90">
                <Apple className="h-5 w-5" />
                <span className="flex flex-col items-start leading-tight">
                  <span className="text-[10px] opacity-70">Download on the</span>
                  <span className="font-semibold">App Store</span>
                </span>
              </button>
              <button onClick={() => setOpen(true)} className="inline-flex items-center gap-2 rounded-2xl bg-foreground px-5 py-3 text-sm font-medium text-background transition hover:opacity-90">
                <Play className="h-5 w-5" />
                <span className="flex flex-col items-start leading-tight">
                  <span className="text-[10px] opacity-70">Get it on</span>
                  <span className="font-semibold">Google Play</span>
                </span>
              </button>
              <a href="#demo" className="inline-flex items-center gap-2 rounded-2xl glass px-5 py-3 text-sm font-medium text-foreground transition hover:bg-white">
                {t.nav.demo}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <PhoneMockup fill={68} drank={1360} />
        </Reveal>
      </div>
      <Modal open={open} onClose={() => setOpen(false)} title={t.appDemo.title} body={t.appDemo.body} ok={t.appDemo.ok} />
    </section>
  );
}

function PhoneMockup({ fill, drank, streak = 12 }: { fill: number; drank: number; streak?: number }) {
  const { t } = useI18n();
  const goal = 2000;
  const pct = Math.min(100, Math.round((drank / goal) * 100));
  return (
    <div className="relative mx-auto w-[300px]">
      <div className="absolute -inset-10 rounded-[3rem] bg-aqua/30 blur-3xl" />
      <div className="relative rounded-[2.6rem] bg-foreground p-2 shadow-[var(--shadow-float)]">
        <div className="relative overflow-hidden rounded-[2.1rem] bg-background">
          <div className="mx-auto mt-2 h-5 w-24 rounded-full bg-foreground" />
          <div className="p-5 pt-4">
            <div className="flex items-center justify-between text-[10px] text-muted-foreground">
              <span>{t.app.today}</span>
              <span className="inline-flex items-center gap-1">
                <Flame className="h-3 w-3 text-aqua-deep" /> {streak}d
              </span>
            </div>
            <div className="mt-3 text-2xl font-semibold tracking-tight">{t.app.hi}</div>
            <div className="text-xs text-muted-foreground">
              {drank >= goal ? t.demo.done : `${goal - drank} ml ${t.demo.remaining.toLowerCase()}`}
            </div>
            <div className="relative mx-auto my-6 h-44 w-44">
              <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                <circle cx="60" cy="60" r="52" fill="none" stroke="oklch(0.92 0.012 220)" strokeWidth="10" />
                <circle cx="60" cy="60" r="52" fill="none" stroke="url(#grad)" strokeWidth="10" strokeLinecap="round"
                  strokeDasharray={`${(pct / 100) * 326.7} 326.7`}
                  style={{ transition: "stroke-dasharray 600ms cubic-bezier(.2,.8,.2,1)" }} />
                <defs>
                  <linearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="oklch(0.55 0.14 215)" />
                    <stop offset="100%" stopColor="oklch(0.78 0.13 195)" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 grid place-items-center text-center">
                <div>
                  <div className="text-3xl font-semibold tabular-nums">{drank}</div>
                  <div className="text-[10px] text-muted-foreground">{t.app.of}</div>
                </div>
              </div>
            </div>
            <div className="rounded-2xl bg-secondary p-3">
              <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                <span>{t.app.live}</span>
                <span className="inline-flex items-center gap-1">
                  <Bluetooth className="h-3 w-3 text-aqua-deep" /> {t.app.connected}
                </span>
              </div>
              <div className="relative mt-2 h-3 overflow-hidden rounded-full bg-background">
                <div className="absolute inset-y-0 left-0 rounded-full bg-[var(--gradient-aqua)] transition-all duration-500" style={{ width: `${fill}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Interactive Live Demo ---------- */
function LiveDemo() {
  const { t } = useI18n();
  const GOAL = 2000;
  const BOTTLE = 650;
  const [drank, setDrank] = useState(420);
  const [bottle, setBottle] = useState(530);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 1400);
  };

  const sip = (amount: number) => {
    if (bottle <= 0) { showToast(t.demo.refill); return; }
    const real = Math.min(amount, bottle);
    setBottle((b) => Math.max(0, b - real));
    setDrank((d) => Math.min(GOAL, d + real));
    showToast(`+${real} ml · ${t.demo.sip}`);
  };

  const reset = () => { setDrank(0); setBottle(BOTTLE); };
  const refill = () => { setBottle(BOTTLE); showToast(t.demo.refill); };

  const pct = Math.min(100, Math.round((drank / GOAL) * 100));
  const bottlePct = Math.round((bottle / BOTTLE) * 100);
  const done = drank >= GOAL;
  const hydrationScore = Math.min(100, Math.round((pct * 0.7) + (bottlePct * 0.3)));
  const nextReminder = done ? "Goal reached" : pct > 65 ? "90 min" : "25 min";
  const bodyTemp = (36.4 + (100 - bottlePct) / 180).toFixed(1);

  return (
    <section id="demo" className="relative overflow-hidden py-28">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,oklch(0.94_0.04_200/.5),transparent)]" />
      <div className="relative mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-aqua-deep">{t.demo.kicker}</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              {t.demo.title1}<span className="text-gradient italic">{t.demo.title2}</span>
            </h2>
            <p className="mt-4 text-muted-foreground">{t.demo.desc}</p>
          </div>
        </Reveal>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr]">
          {/* Controls + stats */}
          <Reveal>
            <div className="space-y-4">
              <div className="rounded-3xl glass p-6">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{t.demo.goal}</span>
                  <span className="font-mono tabular-nums">{drank} / {GOAL} ml</span>
                </div>
                <div className="relative mt-3 h-3 overflow-hidden rounded-full bg-secondary">
                  <div className="absolute inset-y-0 left-0 rounded-full bg-[var(--gradient-aqua)] transition-all duration-500" style={{ width: `${pct}%` }} />
                </div>
                <div className="mt-2 text-xs font-medium text-aqua-deep">{pct}%{done && ` · ${t.demo.done}`}</div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl glass p-4">
                  <Gauge className="h-5 w-5 text-aqua-deep" />
                  <div className="mt-2 text-[10px] uppercase tracking-wider text-muted-foreground">Hydration score</div>
                  <div className="text-xl font-semibold">{hydrationScore}/100</div>
                </div>
                <div className="rounded-2xl glass p-4">
                  <Bell className="h-5 w-5 text-aqua-deep" />
                  <div className="mt-2 text-[10px] uppercase tracking-wider text-muted-foreground">Next reminder</div>
                  <div className="text-xl font-semibold">{nextReminder}</div>
                </div>
                <div className="rounded-2xl glass p-4">
                  <Thermometer className="h-5 w-5 text-aqua-deep" />
                  <div className="mt-2 text-[10px] uppercase tracking-wider text-muted-foreground">Bottle temp</div>
                  <div className="text-xl font-semibold">{bodyTemp}°C</div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[100, 250, 500].map((ml) => (
                  <button key={ml} onClick={() => sip(ml)} className="group rounded-2xl glass p-4 text-center transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-float)]">
                    <div className="mx-auto grid h-9 w-9 place-items-center rounded-full bg-[var(--gradient-aqua)] text-white">
                      <Plus className="h-4 w-4" />
                    </div>
                    <div className="mt-2 text-sm font-semibold">{ml} ml</div>
                    <div className="text-[10px] text-muted-foreground">{t.demo.drink}</div>
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                <button onClick={refill} className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-4 py-2.5 text-xs font-medium text-background transition hover:opacity-90">
                  <Droplet className="h-3.5 w-3.5" /> {t.demo.refill}
                </button>
                <button onClick={reset} className="flex-1 inline-flex items-center justify-center gap-2 rounded-full glass px-4 py-2.5 text-xs font-medium text-foreground transition hover:bg-white">
                  <RotateCcw className="h-3.5 w-3.5" /> {t.demo.reset}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button onClick={() => showToast("Workout mode simulated")} className="inline-flex items-center justify-center gap-2 rounded-2xl glass px-3 py-3 text-xs font-medium transition hover:bg-white">
                  <Zap className="h-4 w-4 text-aqua-deep" /> Workout mode
                </button>
                <button onClick={() => showToast("Goal recalculated")} className="inline-flex items-center justify-center gap-2 rounded-2xl glass px-3 py-3 text-xs font-medium transition hover:bg-white">
                  <Target className="h-4 w-4 text-aqua-deep" /> Adapt goal
                </button>
              </div>
            </div>
          </Reveal>

          {/* Phone in the middle */}
          <Reveal delay={120} className="flex justify-center">
            <PhoneMockup fill={bottlePct} drank={drank} />
          </Reveal>

          {/* Bottle visual */}
          <Reveal delay={200}>
            <div className="space-y-4">
              <div className="relative mx-auto h-72 w-32">
                {/* Bottle silhouette with water fill */}
                <div className="absolute inset-0 rounded-[2rem] border-2 border-aqua/40 bg-white/40 overflow-hidden backdrop-blur">
                  <div
                    className="absolute inset-x-0 bottom-0 bg-[var(--gradient-aqua)] transition-all duration-700"
                    style={{ height: `${bottlePct}%` }}
                  >
                    <svg className="absolute -top-3 left-0 h-6 w-[200%] animate-wave" viewBox="0 0 1200 24" preserveAspectRatio="none">
                      <path d="M0 12 Q150 0 300 12 T600 12 T900 12 T1200 12 V24 H0 Z" fill="white" opacity=".4" />
                    </svg>
                  </div>
                </div>
                <div className="absolute -top-3 left-1/2 h-6 w-12 -translate-x-1/2 rounded-t-lg bg-foreground" />
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center">
                  <div className="rounded-xl bg-foreground/85 px-3 py-1.5 text-center text-white backdrop-blur">
                    <div className="text-2xl font-semibold tabular-nums">{bottle}</div>
                    <div className="text-[10px] uppercase tracking-wider opacity-80">ml</div>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl glass p-4 text-center">
                <div className="text-xs text-muted-foreground">{t.demo.bottle}</div>
                <div className="mt-1 text-2xl font-semibold text-gradient">{bottlePct}%</div>
              </div>
              <div className="rounded-2xl glass p-4">
                <div className="flex items-center gap-2 text-xs font-semibold"><Waves className="h-4 w-4 text-aqua-deep" /> Smart coach</div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {done ? "Perfect. Liqui would reduce reminders for the rest of the day." : bottlePct < 25 ? "Bottle low — refill suggested before your next activity." : "Pace looks good. Liqui keeps gentle reminders active."}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="rounded-xl glass p-3">
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{t.demo.streak}</div>
                  <div className="text-lg font-semibold">12 {t.demo.days}</div>
                </div>
                <div className="rounded-xl glass p-3">
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{t.demo.remaining}</div>
                  <div className="text-lg font-semibold tabular-nums">{Math.max(0, GOAL - drank)} ml</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Toast */}
        <div className={`pointer-events-none fixed left-1/2 bottom-8 z-50 -translate-x-1/2 transition-all duration-300 ${toast ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}`}>
          <div className="rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background shadow-[var(--shadow-float)]">
            {toast}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Details ---------- */
function Details() {
  const { t } = useI18n();
  return (
    <section id="details" className="py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-2">
        <Reveal>
          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-[oklch(0.88_0.07_220/.6)] blur-3xl" />
            <img src={bottleOpen.url} alt="Liqui Model 1" className="relative rounded-[2rem] shadow-[var(--shadow-float)]" loading="lazy" />
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-aqua-deep">{t.details.kicker}</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              {t.details.title1} <span className="text-gradient italic">{t.details.title2}</span>
            </h2>
            <p className="mt-5 text-muted-foreground">{t.details.desc}</p>
            <div className="mt-8 grid grid-cols-2 gap-3 text-sm">
              {t.details.specs.map((s) => (
                <div key={s} className="flex items-start gap-2">
                  <span className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[var(--gradient-aqua)] text-white">
                    <Check className="h-2.5 w-2.5" />
                  </span>
                  {s}
                </div>
              ))}
            </div>
            <div className="mt-10 grid grid-cols-3 gap-3 text-center">
              {t.details.stats.map((s) => (
                <div key={s.l} className="rounded-2xl glass p-4">
                  <div className="text-2xl font-semibold tracking-tight text-gradient">{s.v}</div>
                  <div className="text-xs text-muted-foreground">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */
function Testimonials() {
  const { t } = useI18n();
  return (
    <section className="py-28">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-aqua-deep">{t.testimonials.kicker}</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              {t.testimonials.title1} <span className="text-gradient italic">{t.testimonials.title2}</span>
            </h2>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {t.testimonials.reviews.map((r, i) => (
            <Reveal key={r.n} delay={i * 100}>
              <div className="h-full rounded-3xl glass p-7">
                <div className="flex gap-1 text-aqua-deep">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-base leading-relaxed">„{r.q}"</p>
                <div className="mt-6 flex items-center gap-3">
                  <img
                    src={`https://api.dicebear.com/9.x/notionists/svg?seed=${encodeURIComponent(r.n)}&backgroundColor=b6e3f4,c0eaff,d0f4ee&radius=50`}
                    alt={r.n}
                    className="h-11 w-11 rounded-full bg-white object-cover ring-2 ring-white/80 shadow"
                  />
                  <div>
                    <div className="text-sm font-semibold">{r.n}</div>
                    <div className="text-xs text-muted-foreground">{r.r}</div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CTA ---------- */
function CTA() {
  const { t } = useI18n();
  return (
    <section id="cta" className="relative overflow-hidden py-28">
      <div className="mx-auto max-w-5xl px-4">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-foreground p-10 text-background md:p-16">
            <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-aqua/40 blur-3xl" />
            <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[oklch(0.55_0.14_215/.4)] blur-3xl" />
            <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
              <div>
                <h2 className="text-4xl md:text-6xl">
                  {t.cta.title1} <span className="italic text-aqua">{t.cta.title2}</span>
                </h2>
                <p className="mt-4 max-w-xl text-base text-background/70">{t.cta.desc}</p>
                <div className="mt-5 flex items-center gap-3">
                  <span className="text-2xl font-semibold text-aqua">34,99 €</span>
                  <span className="text-sm text-background/50 line-through">69,99 €</span>
                  <span className="rounded-full bg-aqua px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-foreground">−50%</span>
                </div>
              </div>
              <Link to="/order" className="group inline-flex items-center gap-3 rounded-full bg-aqua px-7 py-4 text-sm font-medium text-foreground transition hover:bg-white">
                {t.cta.button}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Landing() {
  return (
    <main className="relative">
      <SiteNav />
      <Hero />
      <Science />
      <Features />
      <Athletes />
      <Integrations />
      <AppShowcase />
      <LiveDemo />
      <Details />
      <Testimonials />
      <CTA />
      <SiteFooter />
    </main>
  );
}
