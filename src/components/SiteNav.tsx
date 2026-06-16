import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useI18n, LangSwitcher } from "@/lib/i18n";

export function SiteNav({ variant = "landing" }: { variant?: "landing" | "page" }) {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onS = () => setScrolled(window.scrollY > 12);
    onS();
    window.addEventListener("scroll", onS, { passive: true });
    return () => window.removeEventListener("scroll", onS);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 z-50 transition-all duration-500 ${scrolled || variant === "page" ? "py-2" : "py-4"}`}
      style={{ top: "var(--banner-h, 0px)" }}
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className={`flex items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500 ${scrolled || variant === "page" ? "glass" : "bg-transparent"}`}>
          <Link to="/" className="flex items-center gap-2">
            <img src="/images/satis-logo.png" alt={t.brand.name} className="h-8 w-auto object-contain" />
          </Link>
          {variant === "landing" ? (
            <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
              <a href="#features" className="hover:text-foreground transition">{t.nav.features}</a>
              <a href="#app" className="hover:text-foreground transition">{t.nav.app}</a>
              <a href="#demo" className="hover:text-foreground transition">{t.nav.demo}</a>
              <a href="#athletes" className="hover:text-foreground transition">{t.nav.sport}</a>
              <a href="#details" className="hover:text-foreground transition">{t.nav.details}</a>
            </nav>
          ) : (
            <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
              <Link to="/" className="hover:text-foreground transition">{t.footer.home}</Link>
              <Link to="/privacy" className="hover:text-foreground transition">{t.footer.privacy}</Link>
              <Link to="/impressum" className="hover:text-foreground transition">{t.footer.impressum}</Link>
              <Link to="/credits" className="hover:text-foreground transition">{t.footer.credits}</Link>
            </nav>
          )}
          <div className="flex items-center gap-2">
            <LangSwitcher />
            <Link to="/order" className="rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background transition hover:opacity-90">
              {t.nav.order}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-border/60 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-muted-foreground md:flex-row">
        <div>© {new Date().getFullYear()} {t.brand.model}. {t.footer.rights}</div>
        <div className="flex gap-5">
          <Link to="/privacy" className="hover:text-foreground">{t.footer.privacy}</Link>
          <Link to="/impressum" className="hover:text-foreground">{t.footer.impressum}</Link>
          <Link to="/credits" className="hover:text-foreground">{t.footer.credits}</Link>
        </div>
      </div>
    </footer>
  );
}
