import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowLeft, CheckCircle2, CreditCard, Lock, ShieldCheck, Wallet } from "lucide-react";
import { useI18n, COUNTRY_CODES, SHIPPING, type CountryCode } from "@/lib/i18n";
import { CountdownChip } from "@/lib/countdown";
import { SiteNav, SiteFooter } from "@/components/SiteNav";

export const Route = createFileRoute("/order")({
  head: () => ({
    meta: [
      { title: "Liqui Model 1 — Order" },
      { name: "description", content: "Order your Liqui Model 1 smart bottle." },
    ],
  }),
  component: OrderPage,
});

const UNIT_PRICE = 34.99;
const ORIGINAL_PRICE = 69.99;

type PayState = "idle" | "verifying" | "done";

function detectCardType(value: string) {
  const n = value.replace(/\D/g, "");
  if (/^4/.test(n)) return "Visa";
  if (/^(5[1-5]|2(2[2-9]|[3-6]|7[01]|720))/.test(n)) return "Mastercard";
  if (/^3[47]/.test(n)) return "American Express";
  if (/^(6011|65|64[4-9])/.test(n)) return "Discover";
  if (/^(50|5[6-9]|6)/.test(n)) return "Maestro";
  return n.length ? "Other card" : "Detecting...";
}

function formatCard(value: string) {
  return value.replace(/\D/g, "").slice(0, 19).replace(/(.{4})/g, "$1 ").trim();
}

function OrderPage() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);
  const [country, setCountry] = useState<CountryCode>("de");
  const [card, setCard] = useState("");
  const [payState, setPayState] = useState<PayState>("idle");

  const subtotal = useMemo(() => UNIT_PRICE * qty, [qty]);
  const original = useMemo(() => ORIGINAL_PRICE * qty, [qty]);
  const savings = original - subtotal;
  const shipping = SHIPPING[country] ?? 9.99;
  const total = subtotal + shipping;
  const fmt = (n: number) => n.toFixed(2).replace(".", ",") + " €";
  const cardType = detectCardType(card);

  const startDemoPayment = () => {
    setPayState("verifying");
    window.setTimeout(() => setPayState("done"), 1500);
  };

  return (
    <main className="relative min-h-screen pt-28 pb-20">
      <SiteNav variant="page" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[60vh] bg-[radial-gradient(60%_60%_at_50%_0%,oklch(0.88_0.07_220/.5),transparent)]" />

      <div className="relative mx-auto max-w-5xl px-4">
        <button onClick={() => navigate({ to: "/" })} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> {t.order.back}
        </button>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-4xl md:text-5xl">{t.order.title}</h1>
            <p className="mt-2 text-muted-foreground">{t.order.subtitle}</p>
          </div>
          <CountdownChip />
        </div>

        <form onSubmit={(e) => { e.preventDefault(); startDemoPayment(); }} autoComplete="off" className="mt-10 grid gap-8 md:grid-cols-[1.4fr_1fr]">
          <div className="space-y-6">
            <section className="rounded-3xl glass p-7">
              <h2 className="text-lg font-semibold">{t.order.yourInfo}</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Field label={t.order.first} name="first" required />
                <Field label={t.order.last} name="last" required />
                <Field label={t.order.email} type="email" name="email" required className="sm:col-span-2" />
              </div>

              <div className="mt-8 flex items-start gap-3 rounded-2xl border border-dashed border-border bg-background/60 p-4 text-xs text-muted-foreground">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-aqua-deep" />
                <span>{t.order.demoNotice}</span>
              </div>

              <h2 className="mt-8 text-lg font-semibold">{t.order.address}</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-6">
                <Field label={t.order.street} name="street" required className="sm:col-span-6" />
                <Field label={t.order.zip} name="zip" required className="sm:col-span-2" />
                <Field label={t.order.city} name="city" required className="sm:col-span-4" />
                <label className="sm:col-span-6 text-sm">
                  <span className="mb-1.5 block text-xs font-medium text-muted-foreground">{t.order.country}</span>
                  <select value={country} onChange={(e) => setCountry(e.target.value as CountryCode)} className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-aqua-deep">
                    {COUNTRY_CODES.map((code) => <option key={code} value={code}>{t.order.countries[code]} — {fmt(SHIPPING[code])}</option>)}
                  </select>
                </label>
              </div>
            </section>

            <section className="rounded-3xl glass p-7">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-semibold">{t.order.payment}</h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-[10px] font-medium text-muted-foreground"><Lock className="h-3 w-3" /> Demo only</span>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <button type="button" onClick={startDemoPayment} className="rounded-2xl bg-[#003087] px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90">PayPal</button>
                <button type="button" onClick={startDemoPayment} className="rounded-2xl bg-foreground px-4 py-3 text-sm font-semibold text-background transition hover:opacity-90">G Pay</button>
                <button type="button" onClick={startDemoPayment} className="rounded-2xl bg-foreground px-4 py-3 text-sm font-semibold text-background transition hover:opacity-90"> Pay</button>
              </div>

              <div className="mt-6 rounded-3xl border border-border bg-background/70 p-5">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold"><CreditCard className="h-4 w-4 text-aqua-deep" /> {t.order.cardInfo}</div>
                  <div className="rounded-full bg-secondary px-3 py-1 text-xs font-medium">{cardType}</div>
                </div>
                <div className="grid gap-4 sm:grid-cols-6">
                  <Field label={t.order.cardName} name="cardName" className="sm:col-span-6" />
                  <Field label={t.order.cardNumber} name="cardNumber" inputMode="numeric" value={card} onChange={(e) => setCard(formatCard(e.target.value))} placeholder="4242 4242 4242 4242" className="sm:col-span-6" />
                  <Field label={t.order.expiry} name="expiry" placeholder="MM/YY" className="sm:col-span-3" />
                  <Field label={t.order.cvc} name="cvc" inputMode="numeric" placeholder="123" className="sm:col-span-3" />
                </div>
              </div>

              <div className="mt-4 flex items-start gap-3 rounded-2xl border border-dashed border-border bg-background/60 p-4 text-xs text-muted-foreground">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-aqua-deep" />
                <span>{t.order.paymentNotice}</span>
              </div>
            </section>
          </div>

          <aside className="h-fit rounded-3xl glass p-7">
            <h2 className="text-lg font-semibold">{t.order.summary}</h2>
            <div className="mt-5 flex items-center justify-between gap-4 border-b border-border/60 pb-4">
              <div>
                <div className="text-sm font-medium">{t.order.product}</div>
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-xs font-semibold">{fmt(UNIT_PRICE)}</span>
                  <span className="text-[10px] text-muted-foreground line-through">{fmt(ORIGINAL_PRICE)}</span>
                  <span className="rounded-full bg-[var(--gradient-aqua)] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">−50%</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} className="h-7 w-7 rounded-full bg-secondary">−</button>
                <span className="w-6 text-center text-sm">{qty}</span>
                <button type="button" onClick={() => setQty(qty + 1)} className="h-7 w-7 rounded-full bg-secondary">+</button>
              </div>
            </div>
            <Row label={t.order.subtotal} value={fmt(subtotal)} />
            <Row label={t.order.save} value={`− ${fmt(savings)}`} highlight />
            <Row label={t.order.ship} value={fmt(shipping)} />
            <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-3 text-base font-semibold">
              <span>{t.order.total}</span>
              <span className="text-gradient">{fmt(total)}</span>
            </div>
            <div className="mt-3 flex justify-end"><CountdownChip /></div>
            <button type="submit" className="mt-5 w-full rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:opacity-90">{t.order.place}</button>
            <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground"><Wallet className="h-4 w-4" /> {t.order.checkoutDemo}</div>
          </aside>
        </form>
      </div>

      <PaymentDemoModal state={payState} onClose={() => setPayState("idle")} verifying={t.order.verifying} doneTitle={t.order.demoTitle} doneBody={t.order.demoBody} ok={t.order.ok} />
      <SiteFooter />
    </main>
  );
}

function Field({ label, className = "", ...props }: { label: string; className?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={`text-sm ${className}`}>
      <span className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</span>
      <input {...props} className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-aqua-deep" />
    </label>
  );
}

function Row({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return <div className="mt-3 flex items-center justify-between text-sm"><span className="text-muted-foreground">{label}</span><span className={`font-medium ${highlight ? "text-aqua-deep" : ""}`}>{value}</span></div>;
}

function PaymentDemoModal({ state, onClose, verifying, doneTitle, doneBody, ok }: { state: PayState; onClose: () => void; verifying: string; doneTitle: string; doneBody: string; ok: string }) {
  if (state === "idle") return null;
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-foreground/40 p-4 backdrop-blur-md" onClick={state === "done" ? onClose : undefined}>
      <div className="w-full max-w-md rounded-3xl glass p-8 text-center shadow-[var(--shadow-float)]" onClick={(e) => e.stopPropagation()}>
        {state === "verifying" ? (
          <>
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[var(--gradient-aqua)] text-white shadow-[var(--shadow-float)]">
              <Lock className="h-7 w-7 animate-pulse" />
            </div>
            <h2 className="mt-5 text-xl font-semibold tracking-tight">{verifying}</h2>
            <div className="mx-auto mt-5 h-2 max-w-[220px] overflow-hidden rounded-full bg-secondary"><div className="h-full w-2/3 animate-pulse rounded-full bg-[var(--gradient-aqua)]" /></div>
          </>
        ) : (
          <>
            <CheckCircle2 className="mx-auto h-14 w-14 text-aqua-deep" />
            <h2 className="mt-5 text-xl font-semibold tracking-tight">{doneTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{doneBody}</p>
            <button onClick={onClose} className="mt-6 rounded-full bg-foreground px-6 py-2.5 text-sm font-medium text-background transition hover:opacity-90">{ok}</button>
          </>
        )}
      </div>
    </div>
  );
}
