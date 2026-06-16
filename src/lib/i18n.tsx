import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "de" | "en";
type Dict = typeof de;

/* All ISO country codes the order form supports. Labels live per-language. */
export const COUNTRY_CODES = [
  "de","at","ch","fr","it","es","pt","nl","be","lu","ie","gb","dk","se","no","fi","is",
  "pl","cz","sk","hu","ro","bg","gr","si","hr","ee","lv","lt","cy","mt",
  "us","ca","mx","br","ar","cl","co","pe",
  "au","nz","jp","kr","cn","hk","tw","sg","my","th","id","ph","vn","in","ae","sa","il","tr","za","other",
] as const;
export type CountryCode = typeof COUNTRY_CODES[number];

/* EU bucket = cheap, neighbours = mid, rest world = expensive */
export const SHIPPING: Record<CountryCode, number> = (() => {
  const eu = ["de","at","ch","fr","it","es","pt","nl","be","lu","ie","dk","se","fi","pl","cz","sk","hu","ro","bg","gr","si","hr","ee","lv","lt","cy","mt"];
  const close = ["gb","no","is","tr"];
  const america = ["us","ca","mx","br","ar","cl","co","pe"];
  const asiapac = ["au","nz","jp","kr","cn","hk","tw","sg","my","th","id","ph","vn","in","ae","sa","il","za"];
  const out: Record<string, number> = {};
  for (const c of COUNTRY_CODES) {
    if (c === "de") out[c] = 4.99;
    else if (eu.includes(c)) out[c] = 7.99;
    else if (close.includes(c)) out[c] = 12.99;
    else if (america.includes(c)) out[c] = 19.99;
    else if (asiapac.includes(c)) out[c] = 24.99;
    else out[c] = 29.99;
  }
  return out as Record<CountryCode, number>;
})();

const COUNTRIES_DE: Record<CountryCode, string> = {
  de:"Deutschland",at:"Österreich",ch:"Schweiz",fr:"Frankreich",it:"Italien",es:"Spanien",pt:"Portugal",nl:"Niederlande",be:"Belgien",lu:"Luxemburg",ie:"Irland",gb:"Vereinigtes Königreich",dk:"Dänemark",se:"Schweden",no:"Norwegen",fi:"Finnland",is:"Island",
  pl:"Polen",cz:"Tschechien",sk:"Slowakei",hu:"Ungarn",ro:"Rumänien",bg:"Bulgarien",gr:"Griechenland",si:"Slowenien",hr:"Kroatien",ee:"Estland",lv:"Lettland",lt:"Litauen",cy:"Zypern",mt:"Malta",
  us:"USA",ca:"Kanada",mx:"Mexiko",br:"Brasilien",ar:"Argentinien",cl:"Chile",co:"Kolumbien",pe:"Peru",
  au:"Australien",nz:"Neuseeland",jp:"Japan",kr:"Südkorea",cn:"China",hk:"Hongkong",tw:"Taiwan",sg:"Singapur",my:"Malaysia",th:"Thailand",id:"Indonesien",ph:"Philippinen",vn:"Vietnam","in":"Indien",ae:"VAE",sa:"Saudi-Arabien",il:"Israel",tr:"Türkei",za:"Südafrika",other:"Anderes Land",
};
const COUNTRIES_EN: Record<CountryCode, string> = {
  de:"Germany",at:"Austria",ch:"Switzerland",fr:"France",it:"Italy",es:"Spain",pt:"Portugal",nl:"Netherlands",be:"Belgium",lu:"Luxembourg",ie:"Ireland",gb:"United Kingdom",dk:"Denmark",se:"Sweden",no:"Norway",fi:"Finland",is:"Iceland",
  pl:"Poland",cz:"Czech Republic",sk:"Slovakia",hu:"Hungary",ro:"Romania",bg:"Bulgaria",gr:"Greece",si:"Slovenia",hr:"Croatia",ee:"Estonia",lv:"Latvia",lt:"Lithuania",cy:"Cyprus",mt:"Malta",
  us:"United States",ca:"Canada",mx:"Mexico",br:"Brazil",ar:"Argentina",cl:"Chile",co:"Colombia",pe:"Peru",
  au:"Australia",nz:"New Zealand",jp:"Japan",kr:"South Korea",cn:"China",hk:"Hong Kong",tw:"Taiwan",sg:"Singapore",my:"Malaysia",th:"Thailand",id:"Indonesia",ph:"Philippines",vn:"Vietnam","in":"India",ae:"UAE",sa:"Saudi Arabia",il:"Israel",tr:"Turkey",za:"South Africa",other:"Other country",
};

const de = {
  brand: { name: "Liqui", model: "Liqui Model 1" },
  nav: { features: "Features", app: "App", sport: "Sport", details: "Details", demo: "Live-Demo", order: "Bestellen", preorder: "Vorbestellen", impressum: "Impressum" },
  countdown: {
    bannerLabel: "Einführungsangebot −50% endet in",
    bannerShort: "−50% endet in",
    cta: "Jetzt sichern",
    endsIn: "Endet in",
  },
  hero: {
    badge: "Limitierter Launch · Liqui Model 1",
    title1: "Hydration.",
    title2: "Smarter",
    title3: "als je zuvor.",
    desc: "Die intelligente Trinkflasche, die dein Trinkverhalten analysiert, optimiert und dich dabei unterstützt, jeden Tag dein Hydrationsziel zu erreichen.",
    discover: "Jetzt entdecken",
    order: "Bestellen",
    inclShipping: "Inkl. induktiver Ladestation",
    shipping: "Versand ab Q3",
    tagGoal: "420 / 2000 ml",
    tagStreak: "12-Tage Streak",
    tagConnected: "Verbunden",
  },
  science: {
    kicker: "Warum Liqui",
    title1: "Hydration ist ",
    title2: "messbar besser.",
    desc: "Wissenschaft sagt es seit Jahren — Liqui macht es zum ersten Mal greifbar im Alltag.",
    stats: [
      { v: "75%", l: "der Erwachsenen sind chronisch dehydriert", s: "European Journal of Clinical Nutrition" },
      { v: "+14%", l: "höhere Konzentration bei korrekter Hydration", s: "Journal of Nutrition" },
      { v: "−40%", l: "weniger Zuckergetränke nach 30 Tagen Liqui", s: "Interne Pilotstudie" },
      { v: "2,1 L", l: "durchschnittlicher Tagesbedarf — den kaum jemand trifft", s: "WHO Hydration Report" },
    ],
  },
  features: {
    kicker: "Features",
    title1: "Sechs Sensoren.",
    title2: "Ein Ziel.",
    desc: "Jede Komponente wurde entwickelt, um dich näher an deine optimale Hydration zu bringen — ohne dass du darüber nachdenken musst.",
    items: [
      { t: "Elektronische Füllstandsmessung", d: "Misst automatisch den aktuellen Wasserstand und erkennt jede Trinkmenge in Echtzeit." },
      { t: "Bluetooth Verbindung", d: "Automatische Synchronisierung mit der Liqui App — kabellos und nahtlos." },
      { t: "Intelligente Hydrationsanalyse", d: "Persönlicher Wasserbedarf aus Gewicht, Größe, Aktivität und Tagesverlauf." },
      { t: "Smart Reminders", d: "„Noch 300 ml bis zum Tagesziel“ — feinfühlige Nudges statt nerviger Pings." },
      { t: "Wasser-Streak", d: "Tagesziele, Streak-Counter, Badges und Statistiken halten dich dran." },
      { t: "Induktives Laden", d: "Kabelloses Laden über die elegante, magnetische Ladestation." },
    ],
  },
  athletes: {
    kicker: "Für Sportler",
    title1: "Entwickelt für",
    title2: "aktive Menschen.",
    desc: "Die Flasche erkennt erhöhte Aktivität über verbundene Gesundheitsplattformen und passt deine Trinkempfehlungen automatisch an — Set für Set, Kilometer für Kilometer.",
    sports: ["Gym", "Laufen", "Fitness", "Radsport", "Fußball", "Alltag"],
  },
  integrations: {
    kicker: "Integrationen",
    title1: "Verbunden mit deinem",
    title2: "Ökosystem.",
    desc: "Liqui passt deine Hydration an deine tatsächliche Belastung an.",
  },
  app: {
    kicker: "Liqui App",
    title1: "Dein Tag —",
    title2: "in Echtzeit.",
    desc: "Live-Füllstand, dynamisches Tagesziel, Wasser-Streak, Statistiken, Erinnerungen und Fortschrittsdiagramme — alles in einer klar gestalteten App.",
    bullets: ["Live-Füllstand & Schluck-Detection", "Dynamisches Tagesziel", "Streaks, Badges & Erfolge", "Wochen- & Monats-Statistiken", "Adaptive Smart Reminders"],
    appStore: "Download im App Store",
    playStore: "Bei Google Play",
    today: "Heute",
    streak: "12-Tage Streak",
    hi: "Hi, Alex 👋",
    toGoal: "Noch 640 ml bis zum Ziel",
    of: "von 2000 ml",
    live: "Live-Füllstand",
    connected: "verbunden",
  },
  demo: {
    kicker: "Live-Demo",
    title1: "Probier die App ",
    title2: "direkt im Browser.",
    desc: "Tippe auf die Buttons, simuliere einen Schluck und sieh, wie sich Tagesziel, Streak und Füllstand in Echtzeit anpassen.",
    drink: "Trinken",
    reset: "Zurücksetzen",
    goal: "Tagesziel",
    today: "Heute getrunken",
    remaining: "Verbleibend",
    bottle: "Flaschen-Füllstand",
    refill: "Neu befüllen",
    streak: "Streak",
    days: "Tage",
    done: "Tagesziel erreicht! 🎉",
    sip: "Schluck registriert",
  },
  details: {
    kicker: "Produktdetails",
    title1: "Technik trifft",
    title2: "Design.",
    desc: "Jedes Detail von der mattierten Oberfläche bis zum CNC-gefrästen Deckel wurde für den täglichen Premium-Gebrauch entwickelt.",
    specs: ["Bluetooth Low Energy", "Elektronische Füllstandsmessung", "Individuelle Hydrationsanalyse", "Induktive Ladestation", "Wasser-Streak-System", "Smart Notifications", "Leichtes, mattes Premium-Material", "Sportliches Design"],
    stats: [{ v: "650", l: "ml Kapazität" }, { v: "14d", l: "Akkulaufzeit" }, { v: "<2g", l: "Mehrgewicht" }],
  },
  testimonials: {
    kicker: "Stimmen",
    title1: "Geliebt von der",
    title2: "Early Community.",
    reviews: [
      { q: "Endlich vergesse ich nicht mehr zu trinken. Die App ist subtil — aber sie wirkt.", n: "Lena Müller", r: "Marketing Lead" },
      { q: "Perfekt fürs Training. Die Trinkempfehlung passt sich automatisch an meine Workouts an.", n: "Jonas Krause", r: "Crossfit Coach" },
      { q: "Die Kombination aus Flasche und App motiviert mich jeden Tag aufs Neue.", n: "Sara Weber", r: "Ultra-Läuferin" },
    ],
  },
  cta: {
    title1: "Starte deine",
    title2: "Hydration-Reise.",
    desc: "Mit Liqui erreichst du deine Trinkziele smarter als je zuvor.",
    button: "Jetzt vorbestellen",
  },
  footer: {
    rights: "Hydration. Smarter than ever.",
    privacy: "Datenschutz",
    credits: "Credits",
    impressum: "Impressum",
    home: "Startseite",
  },
  order: {
    title: "Bestellung abschließen",
    subtitle: "Liqui Model 1 — Smart Bottle",
    yourInfo: "Deine Daten",
    first: "Vorname",
    last: "Nachname",
    email: "E-Mail",
    address: "Adresse",
    street: "Straße & Hausnummer",
    zip: "PLZ",
    city: "Stadt",
    country: "Land",
    countries: COUNTRIES_DE,
    summary: "Bestellübersicht",
    product: "Liqui Model 1 Smart Bottle",
    qty: "Menge",
    subtotal: "Zwischensumme",
    ship: "Versand",
    save: "Du sparst",
    total: "Gesamt",
    place: "Jetzt bestellen",
    back: "Zurück",
    payment: "Zahlungsinformationen",
    cardInfo: "Kartendaten",
    cardName: "Name auf der Karte",
    cardNumber: "Kartennummer",
    expiry: "Ablaufdatum",
    cvc: "CVC",
    verifying: "Zahlung wird bei der Bank bestätigt...",
    checkoutDemo: "Demo-Checkout: Es wird keine echte Zahlung gestartet.",
    demoNotice: "Demo-Hinweis: Die Adressdaten werden nicht gespeichert, nicht verkauft und an keinen Server gesendet.",
    paymentNotice: "Demo-Hinweis: Kartendaten sind nur für die Anzeige gedacht. Sie werden nicht gespeichert, nicht verkauft und an keinen Server gesendet. Die Karte muss nicht gültig sein.",
    demoTitle: "Demo abgeschlossen",
    demoBody: "Keine Zahlung wurde durchgeführt. Keine Adresse und keine Zahlungsinformationen wurden gespeichert oder an Server gesendet.",
    ok: "Verstanden",
  },
  appDemo: {
    title: "Dies ist eine Demo",
    body: "Das Produkt verfügt über keine funktionierende App. Diese Website dient ausschließlich zu Demonstrationszwecken.",
    ok: "Verstanden",
  },
  privacy: {
    title: "Datenschutz",
    body: [
      "Diese Website ist eine reine Demonstration. Wir tracken keine Daten und speichern keine personenbezogenen Informationen.",
      "Sämtliche Eingaben (z. B. im Bestellformular) werden ausschließlich lokal in deinem Browser verarbeitet und nicht an einen Server übermittelt.",
      "Da wir keine Daten erheben oder speichern, besteht auch kein Risiko eines Datenmissbrauchs.",
      "Es kommen keine Cookies, Analytics-Tools oder Tracking-Skripte zum Einsatz.",
    ],
  },
  credits: {
    title: "Credits",
    intro: "Diese Präsentation wurde erstellt von:",
    placeholder: "Hier können die Namen der Beteiligten ergänzt werden.",
    roles: [
      { role: "Konzept & Idee", name: "—" },
      { role: "Design", name: "—" },
      { role: "Entwicklung", name: "—" },
      { role: "Präsentation", name: "—" },
    ],
    note: "Liqui Model 1 ist ein fiktives Produkt, das im Rahmen einer Präsentation entwickelt wurde.",
  },
  impressum: {
    title: "Impressum",
    intro: "Verantwortlich für den Inhalt dieser Demo-Präsentation:",
    note: "Diese Angaben dienen ausschließlich zu Demonstrationszwecken. Bitte trage hier die echten Daten ein.",
    fields: { name: "Name", role: "Rolle", email: "E-Mail", phone: "Telefon" },
    people: [
      { name: "— Name 1 —", role: "Projektleitung", email: "name1@example.com", phone: "—" },
      { name: "— Name 2 —", role: "Design", email: "name2@example.com", phone: "—" },
      { name: "— Name 3 —", role: "Entwicklung", email: "name3@example.com", phone: "—" },
      { name: "— Name 4 —", role: "Marketing", email: "name4@example.com", phone: "—" },
      { name: "— Name 5 —", role: "Präsentation", email: "name5@example.com", phone: "—" },
    ],
  },
  langModal: {
    title: "Sprache wählen",
    subtitle: "Choose your language",
    de: "Deutsch",
    en: "English",
  },
};

const en: Dict = {
  brand: { name: "Liqui", model: "Liqui Model 1" },
  nav: { features: "Features", app: "App", sport: "Sport", details: "Details", demo: "Live demo", order: "Order", preorder: "Pre-order", impressum: "Imprint" },
  countdown: {
    bannerLabel: "Launch offer −50% ends in",
    bannerShort: "−50% ends in",
    cta: "Claim now",
    endsIn: "Ends in",
  },
  hero: {
    badge: "Limited launch · Liqui Model 1",
    title1: "Hydration.",
    title2: "Smarter",
    title3: "than ever.",
    desc: "The intelligent water bottle that analyzes and optimizes your drinking behavior — helping you hit your hydration goal every single day.",
    discover: "Discover now",
    order: "Order",
    inclShipping: "Incl. wireless charging dock",
    shipping: "Shipping from Q3",
    tagGoal: "420 / 2000 ml",
    tagStreak: "12-day streak",
    tagConnected: "Connected",
  },
  science: {
    kicker: "Why Liqui",
    title1: "Hydration is ",
    title2: "measurably better.",
    desc: "Science has said it for years — Liqui makes it tangible in your everyday life for the first time.",
    stats: [
      { v: "75%", l: "of adults are chronically dehydrated", s: "European Journal of Clinical Nutrition" },
      { v: "+14%", l: "higher focus when properly hydrated", s: "Journal of Nutrition" },
      { v: "−40%", l: "less sugary drinks after 30 days with Liqui", s: "Internal pilot study" },
      { v: "2.1 L", l: "average daily need — almost no one hits it", s: "WHO Hydration Report" },
    ],
  },
  features: {
    kicker: "Features",
    title1: "Six sensors.",
    title2: "One goal.",
    desc: "Every component was engineered to bring you closer to your optimal hydration — without having to think about it.",
    items: [
      { t: "Electronic level sensing", d: "Automatically measures the current water level and detects every sip in real time." },
      { t: "Bluetooth connectivity", d: "Seamless, wireless sync with the Liqui app." },
      { t: "Smart hydration analysis", d: "Personalized water needs based on weight, height, activity and time of day." },
      { t: "Smart reminders", d: "\"Just 300 ml to your goal\" — gentle nudges instead of annoying pings." },
      { t: "Water streak", d: "Daily goals, streak counter, badges and stats keep you engaged." },
      { t: "Wireless charging", d: "Cable-free charging via the elegant magnetic dock." },
    ],
  },
  athletes: {
    kicker: "For athletes",
    title1: "Built for",
    title2: "active people.",
    desc: "The bottle detects increased activity through connected health platforms and adjusts your intake recommendations automatically — set by set, kilometer by kilometer.",
    sports: ["Gym", "Running", "Fitness", "Cycling", "Football", "Daily life"],
  },
  integrations: {
    kicker: "Integrations",
    title1: "Connected to your",
    title2: "ecosystem.",
    desc: "Liqui adapts your hydration to your actual workload.",
  },
  app: {
    kicker: "Liqui App",
    title1: "Your day —",
    title2: "in real time.",
    desc: "Live water level, dynamic daily goal, water streak, statistics, reminders and progress charts — all in one beautifully designed app.",
    bullets: ["Live level & sip detection", "Dynamic daily goal", "Streaks, badges & achievements", "Weekly & monthly stats", "Adaptive smart reminders"],
    appStore: "Download on the App Store",
    playStore: "Get it on Google Play",
    today: "Today",
    streak: "12-day streak",
    hi: "Hi, Alex 👋",
    toGoal: "640 ml to your goal",
    of: "of 2000 ml",
    live: "Live level",
    connected: "connected",
  },
  demo: {
    kicker: "Live demo",
    title1: "Try the app ",
    title2: "right in your browser.",
    desc: "Tap a button, simulate a sip and watch your daily goal, streak and bottle level update in real time.",
    drink: "Drink",
    reset: "Reset",
    goal: "Daily goal",
    today: "Today",
    remaining: "Remaining",
    bottle: "Bottle level",
    refill: "Refill",
    streak: "Streak",
    days: "days",
    done: "Daily goal reached! 🎉",
    sip: "Sip registered",
  },
  details: {
    kicker: "Product details",
    title1: "Technology meets",
    title2: "design.",
    desc: "Every detail — from the matte finish to the CNC-milled cap — was engineered for premium daily use.",
    specs: ["Bluetooth Low Energy", "Electronic level sensing", "Personal hydration analysis", "Wireless charging dock", "Water-streak system", "Smart notifications", "Lightweight matte premium material", "Sporty design"],
    stats: [{ v: "650", l: "ml capacity" }, { v: "14d", l: "battery life" }, { v: "<2g", l: "added weight" }],
  },
  testimonials: {
    kicker: "Voices",
    title1: "Loved by the",
    title2: "early community.",
    reviews: [
      { q: "I finally stopped forgetting to drink. The app is subtle — but it works.", n: "Lena Müller", r: "Marketing Lead" },
      { q: "Perfect for training. The intake recommendation adapts to my workouts automatically.", n: "Jonas Krause", r: "Crossfit Coach" },
      { q: "The combination of bottle and app motivates me every single day.", n: "Sara Weber", r: "Ultra runner" },
    ],
  },
  cta: {
    title1: "Start your",
    title2: "hydration journey.",
    desc: "With Liqui you reach your hydration goals smarter than ever.",
    button: "Pre-order now",
  },
  footer: {
    rights: "Hydration. Smarter than ever.",
    privacy: "Privacy",
    credits: "Credits",
    impressum: "Imprint",
    home: "Home",
  },
  order: {
    title: "Complete your order",
    subtitle: "Liqui Model 1 — Smart Bottle",
    yourInfo: "Your details",
    first: "First name",
    last: "Last name",
    email: "Email",
    address: "Address",
    street: "Street & number",
    zip: "ZIP",
    city: "City",
    country: "Country",
    countries: COUNTRIES_EN,
    summary: "Order summary",
    product: "Liqui Model 1 Smart Bottle",
    qty: "Quantity",
    subtotal: "Subtotal",
    ship: "Shipping",
    save: "You save",
    total: "Total",
    place: "Place order",
    back: "Back",
    payment: "Payment information",
    cardInfo: "Card details",
    cardName: "Name on card",
    cardNumber: "Card number",
    expiry: "Expiry",
    cvc: "CVC",
    verifying: "Confirming payment with the bank...",
    checkoutDemo: "Demo checkout: no real payment is started.",
    demoNotice: "Demo notice: address details are not stored, sold, or sent to any server.",
    paymentNotice: "Demo notice: card details are only shown on screen. They are not stored, sold, or sent to any server. The card does not need to be valid.",
    demoTitle: "Demo complete",
    demoBody: "No payment was made. No address or payment information was saved or sent to any servers.",
    ok: "Got it",
  },
  appDemo: {
    title: "This is a demo",
    body: "This product has no functional app. This website is for demonstration purposes only.",
    ok: "Got it",
  },
  privacy: {
    title: "Privacy Policy",
    body: [
      "This website is purely a demonstration. We do not track any data and do not store any personal information.",
      "Any inputs (e.g. in the order form) are processed exclusively locally in your browser and are not sent to a server.",
      "Since we collect and store no data, there is no risk of data misuse.",
      "We do not use any cookies, analytics tools or tracking scripts.",
    ],
  },
  credits: {
    title: "Credits",
    intro: "This presentation was created by:",
    placeholder: "Add the names of contributors here.",
    roles: [
      { role: "Concept & idea", name: "—" },
      { role: "Design", name: "—" },
      { role: "Development", name: "—" },
      { role: "Presentation", name: "—" },
    ],
    note: "Liqui Model 1 is a fictional product created for a presentation.",
  },
  impressum: {
    title: "Imprint",
    intro: "Responsible for the content of this demo presentation:",
    note: "These entries are placeholders for demonstration purposes only. Replace them with real information.",
    fields: { name: "Name", role: "Role", email: "Email", phone: "Phone" },
    people: [
      { name: "— Name 1 —", role: "Project lead", email: "name1@example.com", phone: "—" },
      { name: "— Name 2 —", role: "Design", email: "name2@example.com", phone: "—" },
      { name: "— Name 3 —", role: "Development", email: "name3@example.com", phone: "—" },
      { name: "— Name 4 —", role: "Marketing", email: "name4@example.com", phone: "—" },
      { name: "— Name 5 —", role: "Presentation", email: "name5@example.com", phone: "—" },
    ],
  },
  langModal: {
    title: "Choose your language",
    subtitle: "Sprache wählen",
    de: "Deutsch",
    en: "English",
  },
};

const dicts: Record<Lang, Dict> = { de, en };

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Dict; needsPick: boolean; pick: (l: Lang) => void };
const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("de");
  const [needsPick, setNeedsPick] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("satis-lang") as Lang | null;
      if (saved === "de" || saved === "en") setLangState(saved);
      else setNeedsPick(true);
    } catch { setNeedsPick(true); }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try { localStorage.setItem("satis-lang", l); } catch {}
  };
  const pick = (l: Lang) => { setLang(l); setNeedsPick(false); };

  return (
    <I18nContext.Provider value={{ lang, setLang, t: dicts[lang], needsPick, pick }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}

export function LanguageModal() {
  const { needsPick, pick, t } = useI18n();
  if (!needsPick) return null;
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-foreground/40 p-4 backdrop-blur-md">
      <div className="w-full max-w-sm rounded-3xl glass p-8 text-center shadow-[var(--shadow-float)]">
        <h2 className="text-2xl font-semibold tracking-tight">{t.langModal.title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{t.langModal.subtitle}</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <button onClick={() => pick("de")} className="rounded-2xl bg-foreground px-4 py-4 text-sm font-medium text-background transition hover:opacity-90">
            🇩🇪 {t.langModal.de}
          </button>
          <button onClick={() => pick("en")} className="rounded-2xl bg-[var(--gradient-aqua)] px-4 py-4 text-sm font-medium text-white transition hover:opacity-90">
            🇬🇧 {t.langModal.en}
          </button>
        </div>
      </div>
    </div>
  );
}

export function LangSwitcher({ className = "" }: { className?: string }) {
  const { lang, setLang } = useI18n();
  return (
    <div className={`inline-flex items-center rounded-full glass p-1 text-xs font-medium ${className}`}>
      <button onClick={() => setLang("de")} className={`rounded-full px-2.5 py-1 transition ${lang === "de" ? "bg-foreground text-background" : "text-muted-foreground"}`}>DE</button>
      <button onClick={() => setLang("en")} className={`rounded-full px-2.5 py-1 transition ${lang === "en" ? "bg-foreground text-background" : "text-muted-foreground"}`}>EN</button>
    </div>
  );
}

export function Modal({ open, onClose, title, body, ok }: { open: boolean; onClose: () => void; title: string; body: string; ok: string }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-foreground/40 p-4 backdrop-blur-md" onClick={onClose}>
      <div className="w-full max-w-md rounded-3xl glass p-8 text-center shadow-[var(--shadow-float)]" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{body}</p>
        <button onClick={onClose} className="mt-6 rounded-full bg-foreground px-6 py-2.5 text-sm font-medium text-background transition hover:opacity-90">{ok}</button>
      </div>
    </div>
  );
}
