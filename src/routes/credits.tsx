import { createFileRoute } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { SiteNav, SiteFooter } from "@/components/SiteNav";

export const Route = createFileRoute("/credits")({
  head: () => ({
    meta: [
      { title: "Satis Aqua — Credits" },
      { name: "description", content: "Credits for the Satis Aqua presentation." },
    ],
  }),
  component: CreditsPage,
});

function CreditsPage() {
  const { t } = useI18n();
  return (
    <main className="relative min-h-screen pt-28 pb-20">
      <SiteNav variant="page" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[50vh] bg-[radial-gradient(60%_60%_at_50%_0%,oklch(0.88_0.07_220/.4),transparent)]" />
      <div className="relative mx-auto max-w-3xl px-4">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-aqua-deep">Satis Aqua</p>
        <h1 className="mt-3 text-4xl md:text-5xl">{t.credits.title}</h1>
        <p className="mt-4 text-muted-foreground">{t.credits.intro}</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {t.credits.roles.map((r) => (
            <div key={r.role} className="rounded-2xl glass p-6">
              <div className="text-xs font-medium uppercase tracking-[0.18em] text-aqua-deep">{r.role}</div>
              <div className="mt-2 text-lg font-semibold">{r.name}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-dashed border-border p-5 text-xs text-muted-foreground">
          {t.credits.placeholder}
        </div>
        <p className="mt-8 text-sm text-muted-foreground">{t.credits.note}</p>
      </div>
      <SiteFooter />
    </main>
  );
}
