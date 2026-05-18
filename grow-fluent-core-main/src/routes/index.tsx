import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  LineChart,
  Gauge,
  Wallet,
  Target,
  PieChart,
  TrendingUp,
  Activity,
  Building2,
  Brain,
  Layers,
  Sparkles,
  Loader2,
  Check,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const FORMSPREE = "https://formspree.io/f/xwvzeygp";
const LINKEDIN_URL = "https://www.linkedin.com/in/iswariya-s-27j06/";
const CALENDLY_URL = "https://calendly.com/iswariya0304";
const EMAIL = "iswariya0304@gmail.com";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Financial Modeling & Business Growth Analyst" },
      {
        name: "description",
        content:
          "Business decision intelligence for startups and MSMEs — forecasting, KPI dashboards, and strategic financial modeling.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
  }),
});

function Index() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const openBooking = () => setBookingOpen(true);

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav onBook={openBooking} />
      <Hero onBook={openBooking} />
      <TrustStrip />
      <Positioning />
      <Services />
      <CaseStudies />
      <Metrics />
      <Differentiator />
      <ToolStack />
      <CTA onBook={openBooking} />
      <Footer onBook={openBooking} />
      <BookingDialog open={bookingOpen} onOpenChange={setBookingOpen} />
    </main>
  );
}

/* ───────────────────────── BOOKING DIALOG ───────────────────────── */
function BookingDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();

    if (!name || name.length > 100) {
      setStatus("error");
      setErrorMsg("Please enter a valid name (max 100 chars).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 255) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setStatus("sending");
    setErrorMsg(null);
    try {
      const res = await fetch(FORMSPREE, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!res.ok) throw new Error("Submission failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMsg("Couldn't submit. Please try again or email directly.");
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        onOpenChange(v);
        if (!v) {
          setTimeout(() => {
            setStatus("idle");
            setErrorMsg(null);
          }, 200);
        }
      }}
    >
      <DialogContent className="sm:max-w-md border-border bg-surface text-foreground">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Book a Consultation</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Share a few details and I'll reach out within 24 hours.
          </DialogDescription>
        </DialogHeader>

        {status === "success" ? (
          <div className="flex flex-col items-center gap-3 py-8 text-center">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-primary/15 text-primary">
              <Check className="h-6 w-6" />
            </div>
            <p className="font-display text-lg font-semibold">Request received</p>
            <p className="text-sm text-muted-foreground max-w-xs">
              Thanks — I'll get back to you shortly at the email you provided.
            </p>
            <Button
              variant="outline"
              className="mt-2"
              onClick={() => onOpenChange(false)}
            >
              Close
            </Button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                placeholder="Your full name"
                required
                maxLength={100}
                autoComplete="name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@company.com"
                required
                maxLength={255}
                autoComplete="email"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Project brief (optional)</Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Tell me about your business and what you'd like help with."
                maxLength={1000}
                rows={4}
              />
            </div>

            {status === "error" && errorMsg && (
              <p className="text-xs text-destructive">{errorMsg}</p>
            )}

            <Button
              type="submit"
              disabled={status === "sending"}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                </>
              ) : (
                <>
                  Request Consultation <ArrowUpRight className="h-4 w-4" />
                </>
              )}
            </Button>
            <p className="text-[11px] text-muted-foreground text-center">
              Or email directly at{" "}
              <a href={`mailto:${EMAIL}`} className="text-foreground underline">
                {EMAIL}
              </a>
            </p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

/* ───────────────────────── NAV ───────────────────────── */
function Nav({ onBook }: { onBook: () => void }) {
  return (
    <header className="sticky top-0 z-50 border-b hairline backdrop-blur-xl bg-background/70">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2 font-display font-bold tracking-tight">
          <span className="grid h-7 w-7 place-items-center rounded-sm bg-primary text-primary-foreground text-xs font-bold">
            F
          </span>
          <span className="text-sm">Finlytic<span className="text-primary">.</span></span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#services" className="link-underline hover:text-foreground">Services</a>
          <a href="#work" className="link-underline hover:text-foreground">Case Studies</a>
          <a href="#approach" className="link-underline hover:text-foreground">Approach</a>
          <a href="#stack" className="link-underline hover:text-foreground">Stack</a>
        </nav>
        <button
          onClick={onBook}
          className="btn-glow inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground"
        >
          Book Consultation <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </header>
  );
}

/* ───────────────────────── HERO ───────────────────────── */
function Hero({ onBook }: { onBook: () => void }) {
  return (
    <section className="relative overflow-hidden border-b hairline">
      <div className="absolute inset-0 grid-bg radial-fade opacity-60" />
      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 py-24 md:py-32 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
        {/* Left */}
        <div className="flex flex-col justify-center">
          <div className="reveal inline-flex w-fit items-center gap-2 rounded-full border hairline bg-surface/50 px-3 py-1 text-xs text-muted-foreground">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-primary" />
            Available for Q2 engagements
          </div>
          <h1 className="reveal reveal-delay-1 mt-6 text-balance text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.02]">
            Financial Modeling
            <br />
            <span className="text-muted-foreground">&</span> Business
            <br />
            Growth <span className="accent-shimmer">Analyst</span>
          </h1>
          <p className="reveal reveal-delay-2 mt-8 max-w-xl text-pretty text-base md:text-lg text-muted-foreground leading-relaxed">
            Helping startups, MSMEs, and growth-focused businesses make
            data-driven financial decisions through forecasting, analytics,
            KPI intelligence, and strategic financial modeling.
          </p>
          <div className="reveal reveal-delay-3 mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="btn-glow inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
            >
              View Case Studies <ArrowRight className="h-4 w-4" />
            </a>
            <button
              onClick={onBook}
              className="lift inline-flex items-center gap-2 rounded-full border hairline px-6 py-3 text-sm font-semibold text-foreground hover:bg-surface"
            >
              Book Consultation
            </button>
          </div>
        </div>

        {/* Right — dashboard mock */}
        <div className="reveal reveal-delay-2 relative [perspective:1400px]">
          <div className="float-3d">
            <DashboardMock />
          </div>
        </div>
      </div>
    </section>
  );
}

function DashboardMock() {
  return (
    <div className="relative rounded-xl border hairline bg-surface/60 p-5 shadow-2xl shadow-black/40">
      <div className="flex items-center justify-between border-b hairline pb-3">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-primary/60" />
          <span className="text-xs font-mono text-muted-foreground">REVENUE_FORECAST.fy26</span>
        </div>
        <span className="text-[10px] font-mono text-muted-foreground">LIVE</span>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3">
        {[
          { l: "ARR", v: "$2.4M", d: "+18.2%" },
          { l: "Runway", v: "21 mo", d: "+4 mo" },
          { l: "Burn", v: "$112k", d: "-9.1%" },
        ].map((k) => (
          <div key={k.l} className="rounded-lg border hairline bg-surface-elevated p-3">
            <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">{k.l}</div>
            <div className="mt-1 font-display text-xl font-bold">{k.v}</div>
            <div className="text-[10px] font-medium text-primary">{k.d}</div>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-lg border hairline bg-surface-elevated p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium">Forecast vs Actual</span>
          <span className="text-[10px] font-mono text-muted-foreground">Q1–Q4</span>
        </div>
        <svg viewBox="0 0 320 110" className="mt-3 w-full">
          <defs>
            <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.82 0.09 85)" stopOpacity="0.45" />
              <stop offset="100%" stopColor="oklch(0.82 0.09 85)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[20, 45, 70, 95].map((y) => (
            <line key={y} x1="0" x2="320" y1={y} y2={y} stroke="oklch(1 0 0 / 0.06)" />
          ))}
          <path
            d="M0,85 L40,72 L80,78 L120,55 L160,60 L200,38 L240,42 L280,22 L320,28 L320,110 L0,110 Z"
            fill="url(#g1)"
          />
          <path
            className="draw-line"
            d="M0,85 L40,72 L80,78 L120,55 L160,60 L200,38 L240,42 L280,22 L320,28"
            fill="none"
            stroke="oklch(0.82 0.09 85)"
            strokeWidth="1.75"
          />
          <path
            d="M0,92 L40,86 L80,82 L120,72 L160,68 L200,58 L240,55 L280,46 L320,44"
            fill="none"
            stroke="oklch(0.68 0.012 250)"
            strokeWidth="1.25"
            strokeDasharray="3 3"
          />
        </svg>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="rounded-lg border hairline bg-surface-elevated p-3">
          <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">CAC / LTV</div>
          <div className="mt-1 flex items-end justify-between">
            <span className="font-display text-lg font-bold">1 : 4.8</span>
            <div className="flex h-8 items-end gap-0.5">
              {[3, 5, 4, 7, 6, 8, 7, 9].map((h, i) => (
                <span key={i} className="w-1 rounded-sm bg-primary/70" style={{ height: `${h * 3}px` }} />
              ))}
            </div>
          </div>
        </div>
        <div className="rounded-lg border hairline bg-surface-elevated p-3">
          <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Gross Margin</div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-background overflow-hidden">
            <div className="h-full w-[78%] rounded-full bg-primary" />
          </div>
          <div className="mt-2 flex justify-between text-[10px] font-mono text-muted-foreground">
            <span>0%</span><span className="text-foreground">78.4%</span><span>100%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── TRUST STRIP ───────────────────────── */
function TrustStrip() {
  const items = [
    "Financial Modeling",
    "Business Analytics",
    "KPI Dashboards",
    "Startup Finance",
    "Forecasting",
    "Decision Intelligence",
  ];
  const tools = ["Excel", "Power BI", "SQL", "Python", "Google Sheets"];
  const all = [...items, ...tools, ...items, ...tools];
  return (
    <section className="border-b hairline bg-surface/30">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="marquee">
          <div className="marquee-track text-sm text-muted-foreground">
            {all.map((t, i) => (
              <span key={i} className="inline-flex items-center gap-3">
                <span className="h-1 w-1 rounded-full bg-primary/60" />
                <span className="hover:text-foreground transition">{t}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── POSITIONING ───────────────────────── */
function Positioning() {
  const cards = [
    {
      icon: Brain,
      title: "Decision-grade modeling",
      desc: "Forecasts built to be defended in boardrooms, not buried in tabs.",
    },
    {
      icon: Activity,
      title: "Operational visibility",
      desc: "KPI systems that translate raw data into clear business signal.",
    },
    {
      icon: Target,
      title: "Strategic clarity",
      desc: "Financial structure that supports growth, fundraising, and scale.",
    },
  ];
  return (
    <section className="border-b hairline">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionLabel n="01" label="What I Deliver" />
          <h2 className="reveal mt-6 text-balance text-4xl md:text-5xl font-bold leading-[1.05]">
            Turning financial data into <span className="text-primary">strategic</span> business decisions.
          </h2>
          <p className="mt-6 max-w-md text-muted-foreground leading-relaxed">
            I help startups, MSMEs, and growing businesses build financial
            clarity through structured forecasting systems, profitability
            analysis, KPI intelligence, and business analytics solutions.
          </p>
        </div>
        <div className="grid gap-4">
          {cards.map((c) => (
            <div key={c.title} className="reveal lift group flex items-start gap-5 rounded-xl border hairline bg-surface/40 p-6 hover:bg-surface">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border hairline bg-surface-elevated text-primary">
                <c.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold">{c.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{c.desc}</p>
              </div>
              <ArrowUpRight className="ml-auto h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── SERVICES ───────────────────────── */
function Services() {
  const groups = [
    {
      icon: LineChart,
      tag: "01",
      title: "Financial Planning & Growth Modeling",
      desc: "Building financial clarity for smarter growth decisions through structured forecasting and financial analysis.",
      solutions: [
        "Revenue & Expense Forecasting",
        "Cash Flow Forecasting",
        "Financial Projections",
        "Budget Planning",
        "Break-Even & Profitability Analysis",
        "Scenario & Risk Analysis",
        "Working Capital Analysis",
        "Expansion Feasibility Modeling",
      ],
      idealFor: "Small Businesses • MSMEs • Manufacturing • Agencies • Service Businesses",
    },
    {
      icon: TrendingUp,
      tag: "02",
      title: "Startup Finance & Investor Readiness",
      desc: "Helping startups build scalable, investor-ready financial systems and growth models.",
      solutions: [
        "Investor-Ready Financial Models",
        "Startup Financial Forecasting",
        "Burn Rate & Runway Analysis",
        "SaaS Metrics Modeling",
        "CAC & LTV Analysis",
        "Unit Economics",
        "Startup Valuation",
        "Fundraising Readiness",
        "Pitch Deck Financials",
      ],
      idealFor: "SaaS Startups • AI Startups • D2C Brands • Early-Stage Startups",
    },
    {
      icon: Gauge,
      tag: "03",
      title: "Business Analytics & Decision Intelligence",
      desc: "Transforming business data into actionable insights through dashboards and analytics systems.",
      solutions: [
        "KPI Dashboards",
        "Business Intelligence Reports",
        "Financial Performance Dashboards",
        "Sales & Profitability Analytics",
        "Expense Monitoring Systems",
        "Decision Support Dashboards",
        "Executive Reporting & Data Visualization",
      ],
      idealFor: "Startups • MSMEs • Agencies • D2C Brands • Operational Businesses",
    },
  ];
  return (
    <section id="services" className="border-b hairline bg-surface/20">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <SectionLabel n="05" label="Service Category" />
            <h2 className="reveal mt-6 text-balance text-4xl md:text-5xl font-bold leading-[1.05]">
              Strategic Financial & Analytics Solutions.
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground">
            Helping startups, MSMEs, and growing businesses make smarter financial
            and operational decisions through forecasting, analytics, and business intelligence.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border hairline bg-border lg:grid-cols-3">
          {groups.map((g) => (
            <div key={g.title} className="reveal lift group flex flex-col bg-background p-8 hover:bg-surface/60">
              <div className="flex items-start justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-lg border hairline bg-surface text-primary">
                  <g.icon className="h-5 w-5" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
                  / {g.tag}
                </span>
              </div>
              <h3 className="mt-8 font-display text-xl font-semibold leading-snug">{g.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{g.desc}</p>

              <div className="mt-7">
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-primary">Solutions</div>
                <ul className="mt-3 space-y-2">
                  {g.solutions.map((i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="mt-2 h-px w-3 shrink-0 bg-primary/50" />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto pt-7">
                <div className="border-t hairline pt-4">
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-primary">Ideal For</div>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{g.idealFor}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── CASE STUDIES ───────────────────────── */
function CaseStudies() {
  const studies = [
    {
      tag: "AI SaaS Startup",
      title: "Financial Model & Investor Readiness",
      challenge: "Startup lacked visibility into burn rate, pricing scalability, and funding runway.",
      solution: "Developed a 3-year financial forecasting model with SaaS KPI tracking, CAC/LTV analysis, and scenario forecasting.",
      outcome: "Enabled structured growth planning, investor readiness, and complete financial visibility.",
      image: "https://res.cloudinary.com/dbxk7xuzi/image/upload/v1779082016/cfinancial-model-dashboard_vt7hxd.png",
      metrics: [
        { l: "Runway extended", v: "+9 mo" },
        { l: "LTV : CAC", v: "4.8×" },
        { l: "Forecast accuracy", v: "94%" },
      ],
    },
    {
      tag: "D2C MSME",
      title: "Working Capital & Profitability Restructuring",
      challenge: "Margins compressing despite revenue growth; opaque cost structure across SKUs.",
      solution: "Built a unit-economics model with channel-level P&L and a working capital optimization plan.",
      outcome: "Identified $180K in annual cost recovery and improved cash conversion cycle by 22 days.",
      image: "https://res.cloudinary.com/dbxk7xuzi/image/upload/v1779082266/730b6b7487ec640fe22a557906a570a71384794f-1086x543_axtuto.avif",
      metrics: [
        { l: "Margin lift", v: "+6.4pp" },
        { l: "Cash cycle", v: "-22 days" },
        { l: "Cost recovery", v: "$180K" },
      ],
    },
  ];
  return (
    <section id="work" className="border-b hairline">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <SectionLabel n="03" label="Selected Engagements" />
        <h2 className="reveal mt-6 max-w-3xl text-balance text-4xl md:text-5xl font-bold leading-[1.05]">
          Consulting work that translates into measurable business outcomes.
        </h2>

        <div className="mt-16 space-y-10">
          {studies.map((s, idx) => (
            <article
              key={s.title}
              className="reveal lift grid gap-8 rounded-2xl border hairline bg-surface/40 p-8 md:p-10 lg:grid-cols-[1fr_1fr] lg:gap-14"
            >
              <div>
                <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
                  <span>Case · {String(idx + 1).padStart(2, "0")}</span>
                  <span className="h-px w-8 bg-border" />
                  <span className="text-primary">{s.tag}</span>
                </div>
                <h3 className="mt-5 font-display text-2xl md:text-3xl font-semibold leading-tight">{s.title}</h3>

                <dl className="mt-8 space-y-5 text-sm">
                  <div>
                    <dt className="text-[11px] font-mono uppercase tracking-[0.18em] text-primary">Challenge</dt>
                    <dd className="mt-1.5 text-muted-foreground leading-relaxed">{s.challenge}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-mono uppercase tracking-[0.18em] text-primary">Solution</dt>
                    <dd className="mt-1.5 text-muted-foreground leading-relaxed">{s.solution}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-mono uppercase tracking-[0.18em] text-primary">Outcome</dt>
                    <dd className="mt-1.5 text-muted-foreground leading-relaxed">{s.outcome}</dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-3 gap-3">
                  {s.metrics.map((m) => (
                    <div key={m.l} className="rounded-lg border hairline bg-surface-elevated p-4">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">{m.l}</div>
                      <div className="mt-2 font-display text-xl font-bold text-primary">{m.v}</div>
                    </div>
                  ))}
                </div>
                <div className="flex-1 overflow-hidden rounded-lg border hairline bg-surface-elevated">
                  <img
                    src={s.image}
                    alt={`${s.tag} — ${s.title}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── METRICS ───────────────────────── */
function Metrics() {
  const cards = [
    { icon: TrendingUp, label: "Revenue Growth Forecasting" },
    { icon: Wallet, label: "Cash Flow Visibility" },
    { icon: PieChart, label: "Profitability Optimization" },
    { icon: Activity, label: "Working Capital Intelligence" },
    { icon: Gauge, label: "Operational Efficiency" },
    { icon: Layers, label: "Strategic Planning Support" },
  ];
  return (
    <section className="border-b hairline bg-surface/20">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel n="04" label="Business Metrics Focus" />
            <h2 className="reveal mt-6 max-w-2xl text-balance text-4xl md:text-5xl font-bold leading-[1.05]">
              The metrics that move enterprise value.
            </h2>
          </div>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => (
            <div key={c.label} className="reveal lift group relative overflow-hidden rounded-xl border hairline bg-surface/50 p-6 hover:bg-surface">
              <div className="flex items-start justify-between">
                <div className="grid h-10 w-10 place-items-center rounded-lg border hairline bg-surface-elevated text-primary">
                  <c.icon className="h-4.5 w-4.5" />
                </div>
                <span className="text-[10px] font-mono text-muted-foreground">0{i + 1}</span>
              </div>
              <div className="mt-10 font-display text-lg font-semibold leading-snug">{c.label}</div>
              <div className="mt-4 h-px w-full bg-border" />
              <div className="mt-4 flex items-end gap-0.5 h-8">
                {Array.from({ length: 24 }).map((_, k) => (
                  <span
                    key={k}
                    className="w-1 rounded-sm bg-primary/40 group-hover:bg-primary/70 transition"
                    style={{ height: `${20 + Math.abs(Math.sin((k + i) * 0.6)) * 80}%` }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── DIFFERENTIATOR ───────────────────────── */
function Differentiator() {
  const cards = [
    {
      icon: Sparkles,
      title: "Finance + Analytics",
      desc: "Combining financial intelligence with data-driven analytics.",
    },
    {
      icon: Target,
      title: "Decision-Oriented Approach",
      desc: "Focused on business decisions, not just spreadsheets.",
    },
    {
      icon: TrendingUp,
      title: "Structured Growth Intelligence",
      desc: "Helping businesses plan growth with financial clarity.",
    },
  ];
  return (
    <section id="approach" className="border-b hairline">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <SectionLabel n="05" label="Why Businesses Work With Me" />
        <h2 className="reveal mt-6 max-w-3xl text-balance text-4xl md:text-5xl font-bold leading-[1.05]">
          Built like a boutique advisory, priced for ambitious teams.
        </h2>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border hairline bg-border md:grid-cols-3">
          {cards.map((c, i) => (
            <div key={c.title} className="reveal lift bg-background p-8 hover:bg-surface/60">
              <span className="text-[10px] font-mono text-muted-foreground">/ 0{i + 1}</span>
              <c.icon className="mt-8 h-6 w-6 text-primary" />
              <h3 className="mt-6 font-display text-xl font-semibold">{c.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── TOOL STACK ───────────────────────── */
function ToolStack() {
  const tools = [
    { name: "Excel", role: "Modeling" },
    { name: "Power BI", role: "Dashboards" },
    { name: "SQL", role: "Data Layer" },
    { name: "Python", role: "Analytics" },
    { name: "Google Sheets", role: "Collaboration" },
    { name: "Tableau", role: "Visualization" },
    { name: "DCF / FCFF", role: "Forecasting" },
  ];
  return (
    <section id="stack" className="border-b hairline bg-surface/20">
      <div className="mx-auto max-w-7xl px-6 py-24">
        <SectionLabel n="06" label="Analytics & Finance Stack" />
        <h2 className="reveal mt-6 max-w-2xl text-balance text-4xl md:text-5xl font-bold leading-[1.05]">
          The toolkit behind every engagement.
        </h2>

        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {tools.map((t) => (
            <div key={t.name} className="reveal lift flex items-center justify-between rounded-lg border hairline bg-surface/60 px-5 py-4 hover:bg-surface">
              <div>
                <div className="font-display text-base font-semibold">{t.name}</div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mt-0.5">{t.role}</div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── CTA ───────────────────────── */
function CTA({ onBook }: { onBook: () => void }) {
  return (
    <section id="contact" className="border-b hairline">
      <div className="mx-auto max-w-7xl px-6 py-28">
        <div className="relative overflow-hidden rounded-3xl border hairline bg-surface/60 p-10 md:p-16">
          <div className="absolute inset-0 grid-bg radial-fade opacity-50" />
          <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <SectionLabel n="07" label="Let's Talk" />
              <h2 className="reveal mt-6 text-balance text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.02]">
                Need financial clarity for <span className="accent-shimmer">business growth?</span>
              </h2>
              <p className="mt-6 max-w-xl text-muted-foreground leading-relaxed">
                Let's build structured financial intelligence for smarter decision-making.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <button
                onClick={onBook}
                className="btn-glow inline-flex items-center justify-between rounded-full bg-primary px-6 py-4 text-sm font-semibold text-primary-foreground"
              >
                Schedule Discussion <ArrowUpRight className="h-4 w-4" />
              </button>
              <a href="#services" className="lift inline-flex items-center justify-between rounded-full border hairline px-6 py-4 text-sm font-semibold hover:bg-surface">
                View Services <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── FOOTER ───────────────────────── */
function Footer({ onBook }: { onBook: () => void }) {
  return (
    <footer className="bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2 text-sm">
          <span className="grid h-6 w-6 place-items-center rounded-sm bg-primary text-primary-foreground text-[10px] font-bold">F</span>
          <span className="font-display font-semibold">Finlytic<span className="text-primary">.</span></span>
          <span className="text-muted-foreground ml-3 text-xs">© {new Date().getFullYear()} — Financial Modeling & Analytics</span>
        </div>
        <div className="flex items-center gap-6 text-xs text-muted-foreground">
          <a href={`mailto:${EMAIL}`} className="hover:text-foreground transition">{EMAIL}</a>
          <a
            href={"https://www.linkedin.com/in/iswariya-s-27j06/"}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition"
          >
            LinkedIn
          </a>
          <button onClick={onBook} className="hover:text-foreground transition">
            Calendly
          </button>
        </div>
      </div>
    </footer>
  );
}

/* ───────────────────────── BITS ───────────────────────── */
function SectionLabel({ n, label }: { n: string; label: string }) {
  return (
    <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.22em] text-muted-foreground">
      <span className="text-primary">{n}</span>
      <span className="h-px w-8 bg-border" />
      <span>{label}</span>
    </div>
  );
}
