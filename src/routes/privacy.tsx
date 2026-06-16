import { createFileRoute } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { SiteNav, SiteFooter } from "@/components/SiteNav";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Satis Aqua — Privacy" },
      { name: "description", content: "Privacy policy for the Satis Aqua demo site." },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  const { t } = useI18n();
  return (
    <main className="relative min-h-screen pt-28 pb-20">
      <SiteNav variant="page" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[50vh] bg-[radial-gradient(60%_60%_at_50%_0%,oklch(0.88_0.07_220/.4),transparent)]" />
      <div className="relative mx-auto max-w-3xl px-4">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-aqua-deep">Satis Aqua</p>
        <h1 className="mt-3 text-4xl md:text-5xl">{t.privacy.title}</h1>
        <div className="mt-8 space-y-5 rounded-3xl glass p-8 text-sm leading-relaxed text-muted-foreground">
          {t.privacy.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}
