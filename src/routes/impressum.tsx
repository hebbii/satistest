import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, User } from "lucide-react";

const profileIcons = ["👦", "👦", "👦", "👧", "👧"];
import { useI18n } from "@/lib/i18n";
import { SiteNav, SiteFooter } from "@/components/SiteNav";

export const Route = createFileRoute("/impressum")({
  head: () => ({
    meta: [
      { title: "Liqui Model 1 — Impressum" },
      { name: "description", content: "Imprint for the Liqui Model 1 demo presentation." },
    ],
  }),
  component: ImpressumPage,
});

function ImpressumPage() {
  const { t } = useI18n();
  return (
    <main className="relative min-h-screen pt-28 pb-20">
      <SiteNav variant="page" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[50vh] bg-[radial-gradient(60%_60%_at_50%_0%,oklch(0.88_0.07_220/.4),transparent)]" />
      <div className="relative mx-auto max-w-4xl px-4">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-aqua-deep">{t.brand.model}</p>
        <h1 className="mt-3 text-4xl md:text-5xl">{t.impressum.title}</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">{t.impressum.intro}</p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {t.impressum.people.map((p, i) => (
            <div key={i} className="rounded-3xl glass p-6">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-white text-2xl shadow-inner ring-2 ring-white/70" aria-label="Profile icon">
                  {profileIcons[i] ?? "👤"}
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-aqua-deep">{p.role}</div>
                  <div className="text-lg font-semibold">{p.name}</div>
                </div>
              </div>
              <div className="mt-5 grid gap-2 text-sm">
                <span className="inline-flex items-center gap-2 text-muted-foreground">
                  <User className="h-3.5 w-3.5" /> {t.impressum.fields.role}: <span className="text-foreground">{p.role}</span>
                </span>
                <span className="inline-flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-3.5 w-3.5" /> {p.email}
                </span>
                <span className="inline-flex items-center gap-2 text-muted-foreground">
                  <Phone className="h-3.5 w-3.5" /> {p.phone}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-dashed border-border p-5 text-xs text-muted-foreground">
          {t.impressum.note}
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}
