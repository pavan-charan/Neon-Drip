import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView, useScroll, useTransform, useMotionValue, useSpring, animate } from "framer-motion";
import {
  ArrowRight, Calendar, Sparkles, Zap, Layout, Code2, Palette, Wand2, Rocket, LineChart,
  Search, Compass, PenTool, Hammer, TrendingUp, Check, X, Quote, Play, Github, Twitter,
  Linkedin, Instagram, ArrowUpRight, Star,
} from "lucide-react";

/* ---------- helpers ---------- */

function MagneticButton({
  children, className = "", variant = "primary", href = "#contact",
}: { children: React.ReactNode; className?: string; variant?: "primary" | "ghost"; href?: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });

  const handle = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.25);
  };
  const reset = () => { x.set(0); y.set(0); };

  const base = "relative inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-tight transition-colors";
  const styles =
    variant === "primary"
      ? "text-background bg-white hover:bg-white/90"
      : "text-white glass hover:bg-white/10";

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={handle}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className={`${base} ${styles} ${className}`}
    >
      {variant === "primary" && (
        <span className="absolute -inset-px -z-10 rounded-full bg-gradient-to-r from-[var(--neon-blue)] via-[var(--neon-purple)] to-[var(--neon-cyan)] opacity-0 blur-xl transition-opacity duration-500 hover:opacity-80" />
      )}
      {children}
    </motion.a>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-white/70">
      <span className="h-1.5 w-1.5 rounded-full bg-[var(--neon-cyan)] shadow-[0_0_10px_var(--neon-cyan)]" />
      {children}
    </div>
  );
}

/* ---------- NAV ---------- */

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);
  const links = [
    ["Work", "#work"], ["Services", "#services"], ["Process", "#process"], ["About", "#why"], ["Contact", "#contact"],
  ];
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 1.4 }}
      className="fixed left-1/2 top-4 z-50 w-[min(1200px,calc(100%-2rem))] -translate-x-1/2"
    >
      <div className={`flex items-center justify-between rounded-full px-5 py-3 transition-all ${scrolled ? "glass-strong" : "glass"}`}>
        <a href="#top" className="flex items-center gap-2 text-lg font-bold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
          <span className="relative grid h-7 w-7 place-items-center">
            <span className="absolute inset-0 rounded-full bg-gradient-to-br from-[var(--neon-blue)] to-[var(--neon-purple)] blur-md opacity-70" />
            <span className="relative h-3 w-3 rounded-full bg-white" />
          </span>
          NEON<span className="text-[var(--neon-cyan)]">•</span>DRIP
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="rounded-full px-4 py-2 text-sm text-white/70 transition-colors hover:bg-white/5 hover:text-white">
              {label}
            </a>
          ))}
        </nav>
        <MagneticButton className="!px-5 !py-2 text-xs" href="#contact">
          Book a call <ArrowRight className="h-3.5 w-3.5" />
        </MagneticButton>
      </div>
    </motion.header>
  );
}

/* ---------- HERO ---------- */

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const on = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      mx.set((e.clientX - r.left) / r.width);
      my.set((e.clientY - r.top) / r.height);
    };
    el.addEventListener("mousemove", on);
    return () => el.removeEventListener("mousemove", on);
  }, [mx, my]);
  const lightX = useTransform(mx, (v) => `${v * 100}%`);
  const lightY = useTransform(my, (v) => `${v * 100}%`);

  const badges = [
    { icon: Zap, label: "Fast delivery" },
    { icon: Code2, label: "Modern stack" },
    { icon: TrendingUp, label: "Conversion-focused" },
    { icon: Sparkles, label: "Mobile-first" },
  ];

  return (
    <section id="top" ref={ref} className="relative isolate flex min-h-[100dvh] items-center justify-center overflow-hidden px-4 pb-24 pt-28 sm:px-6 noise">
      {/* grid */}
      <div className="absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      {/* mouse-follow glow */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl"
        style={{
          left: lightX, top: lightY,
          background: "radial-gradient(circle, oklch(0.68 0.27 305 / 0.5), transparent 60%)",
        }}
      />
      {/* floating orbs */}
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-[var(--neon-blue)] opacity-20 blur-[120px] animate-pulse-glow" />
      <div className="pointer-events-none absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-[var(--neon-purple)] opacity-20 blur-[120px] animate-pulse-glow" />

      {/* floating 3d-ish cards */}
      <motion.div
        aria-hidden
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[4%] top-[22%] hidden h-32 w-44 rounded-2xl glass-strong p-3 xl:block"
      >
        <div className="h-2 w-12 rounded-full bg-[var(--neon-cyan)]/60" />
        <div className="mt-3 h-1.5 w-full rounded-full bg-white/10" />
        <div className="mt-2 h-1.5 w-3/4 rounded-full bg-white/10" />
        <div className="mt-4 grid grid-cols-3 gap-1">
          {[1,2,3].map(i=> <div key={i} className="h-8 rounded-md bg-gradient-to-br from-[var(--neon-blue)]/30 to-[var(--neon-purple)]/30" />)}
        </div>
      </motion.div>
      <motion.div
        aria-hidden
        animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[4%] top-[24%] hidden h-28 w-40 rounded-2xl glass-strong p-3 xl:block"
      >
        <div className="flex items-center justify-between">
          <div className="h-6 w-6 rounded-full bg-gradient-to-br from-[var(--neon-purple)] to-[var(--neon-pink)]" />
          <div className="text-[10px] font-mono text-[var(--neon-cyan)]">+248%</div>
        </div>
        <div className="mt-4 flex h-12 items-end gap-1">
          {[40,70,55,90,65,80].map((h,i)=>(
            <div key={i} className="flex-1 rounded-sm bg-gradient-to-t from-[var(--neon-blue)] to-[var(--neon-cyan)]" style={{ height: `${h}%` }} />
          ))}
        </div>
      </motion.div>
      <motion.div
        aria-hidden
        animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[12%] bottom-[14%] hidden h-20 w-20 rounded-2xl glass-strong p-3 xl:flex items-center justify-center"
      >
        <Sparkles className="h-8 w-8 text-[var(--neon-cyan)]" />
      </motion.div>

      {/* particles */}
      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-white/40"
            style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%` }}
            animate={{ y: [0, -40, 0], opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: 4 + (i % 4), repeat: Infinity, delay: i * 0.1 }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-3xl text-center">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }}>
          <SectionLabel>Premium digital agency</SectionLabel>
        </motion.div>
        <h1
          className="mx-auto mt-6 max-w-[16ch] text-balance text-[clamp(2.25rem,6vw,4.25rem)] font-bold leading-[1.08] tracking-[-0.03em] sm:max-w-none sm:text-[clamp(2.5rem,5.5vw,4.75rem)]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {[
            { text: "Websites that turn", gradient: "text" },
            { text: "visitors into customers", gradient: "neon" },
          ].map((line, i) => (
            <motion.span
              key={line.text}
              className="block"
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 1.5 + i * 0.14, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className={line.gradient === "neon" ? "text-gradient-neon" : "text-gradient"}>
                {line.text}
              </span>
            </motion.span>
          ))}
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.0, duration: 0.6 }}
          className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-white/60 sm:mt-7 sm:text-lg"
        >
          High-converting landing pages, SaaS products, and web experiences — built for speed, polish, and results.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 0.6 }}
          className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:mt-9 sm:flex-row sm:items-center"
        >
          <MagneticButton href="#contact" className="w-full justify-center sm:w-auto">
            <Calendar className="h-4 w-4" /> Book a call
          </MagneticButton>
          <MagneticButton variant="ghost" href="#work" className="w-full justify-center sm:w-auto">
            View our work <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4, duration: 0.8 }}
          className="mt-10 grid grid-cols-2 gap-2 sm:mt-12 sm:flex sm:flex-wrap sm:justify-center sm:gap-3"
        >
          {badges.map((b) => (
            <div key={b.label} className="inline-flex items-center justify-center gap-1.5 rounded-full glass px-3 py-2 text-[11px] text-white/70 sm:px-4 sm:text-xs">
              <b.icon className="h-3.5 w-3.5 shrink-0 text-[var(--neon-cyan)]" />
              <span className="truncate">{b.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-white/40"
      >
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>scroll ↓</motion.div>
      </motion.div>
    </section>
  );
}

/* ---------- MARQUEE ---------- */

function Marquee() {
  const items = ["Trusted by founders", "★", "Y Combinator alumni", "★", "Series A startups", "★", "Indie hackers", "★", "Fortune 500", "★", "DTC brands", "★"];
  const row = [...items, ...items];
  return (
    <section className="relative overflow-hidden border-y border-white/5 py-6">
      <div className="flex w-max animate-marquee gap-12 text-2xl font-medium text-white/40" style={{ fontFamily: "var(--font-display)" }}>
        {row.map((t, i) => (
          <span key={i} className={t === "★" ? "text-[var(--neon-cyan)]" : ""}>{t}</span>
        ))}
      </div>
    </section>
  );
}

/* ---------- HORIZONTAL SHOWCASE ---------- */

const projects = [
  { tag: "SaaS Dashboard", title: "Velocity Analytics", metric: "+312%", metricLabel: "Trial sign-ups", desc: "Real-time analytics platform for product teams.", gradient: "from-[var(--neon-blue)] to-[var(--neon-cyan)]" },
  { tag: "Startup Landing", title: "Linear Pulse", metric: "8.4%", metricLabel: "Conversion rate", desc: "A landing page that closed their seed round.", gradient: "from-[var(--neon-purple)] to-[var(--neon-pink)]" },
  { tag: "E-commerce", title: "Aura Studio", metric: "+186%", metricLabel: "Revenue growth", desc: "Headless storefront with sub-1s load times.", gradient: "from-[var(--neon-cyan)] to-[var(--neon-blue)]" },
  { tag: "AI Product", title: "Mindcraft AI", metric: "120k", metricLabel: "Users in 30 days", desc: "AI writing studio for marketing teams.", gradient: "from-[var(--neon-pink)] to-[var(--neon-purple)]" },
  { tag: "Corporate", title: "Northwind Capital", metric: "98", metricLabel: "Lighthouse score", desc: "Investment firm rebrand and platform.", gradient: "from-[var(--neon-blue)] to-[var(--neon-purple)]" },
];

function HorizontalShowcase() {
  const target = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", `-${(projects.length - 1) * 100}vw`]);
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="work" ref={target} className="relative" style={{ height: `${projects.length * 100}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden pt-24 sm:pt-28">
        <div className="mx-auto flex w-full max-w-7xl shrink-0 items-end justify-between gap-6 px-6 pb-6 sm:pb-8">
          <div className="min-w-0">
            <SectionLabel>Selected work</SectionLabel>
            <h2 className="mt-3 text-balance text-2xl font-bold tracking-tight sm:mt-4 sm:text-3xl md:text-4xl" style={{ fontFamily: "var(--font-display)" }}>
              Built to convert. <span className="text-gradient-neon">Designed to last.</span>
            </h2>
          </div>
          <div className="hidden shrink-0 md:block">
            <div className="h-1 w-48 overflow-hidden rounded-full bg-white/10">
              <motion.div style={{ scaleX: progress, transformOrigin: "left" }} className="h-full bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-cyan)]" />
            </div>
          </div>
        </div>

        <div className="relative min-h-0 flex-1 overflow-hidden">
          <motion.div style={{ x }} className="flex h-full">
            {projects.map((p, i) => (
              <div key={p.title} className="flex h-full w-screen shrink-0 items-center justify-center px-6 md:px-20">
              <div className="grid w-full max-w-6xl gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
                <div>
                  <div className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--neon-cyan)]">
                    Case {String(i + 1).padStart(2, "0")} · {p.tag}
                  </div>
                  <h3 className="mt-3 text-5xl font-bold tracking-tight sm:text-6xl" style={{ fontFamily: "var(--font-display)" }}>
                    {p.title}
                  </h3>
                  <p className="mt-4 max-w-md text-white/60">{p.desc}</p>
                  <div className="mt-8 flex items-baseline gap-3">
                    <div className={`text-5xl font-bold text-gradient-neon`}>{p.metric}</div>
                    <div className="text-sm text-white/50">{p.metricLabel}</div>
                  </div>
                  <a href="#contact" className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-white/80 hover:text-white">
                    View case study <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
                <div className="relative">
                  <div className={`absolute -inset-8 rounded-3xl bg-gradient-to-br ${p.gradient} opacity-30 blur-3xl`} />
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl glass-strong p-3">
                    <div className="mb-2 flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    </div>
                    <div className={`relative h-full overflow-hidden rounded-lg bg-gradient-to-br ${p.gradient}`}>
                      <div className="absolute inset-0 grid-bg opacity-30" />
                      <div className="absolute inset-6 flex flex-col gap-3">
                        <div className="flex gap-3">
                          <div className="h-20 w-1/3 rounded-lg bg-black/30 backdrop-blur" />
                          <div className="h-20 flex-1 rounded-lg bg-black/30 backdrop-blur" />
                        </div>
                        <div className="flex-1 rounded-lg bg-black/30 backdrop-blur" />
                        <div className="grid grid-cols-3 gap-3">
                          <div className="h-16 rounded-lg bg-black/30 backdrop-blur" />
                          <div className="h-16 rounded-lg bg-black/30 backdrop-blur" />
                          <div className="h-16 rounded-lg bg-black/30 backdrop-blur" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------- SERVICES ---------- */

const services = [
  { icon: Layout, title: "Landing Pages", desc: "High-converting pages that turn cold traffic into qualified leads." },
  { icon: Code2, title: "SaaS Development", desc: "Production-grade SaaS apps shipped fast, with the best modern stack." },
  { icon: Rocket, title: "Web Applications", desc: "Complex web platforms that scale with your team and traffic." },
  { icon: Palette, title: "UI/UX Design", desc: "Interfaces obsessed with clarity, polish, and measurable usability." },
  { icon: Wand2, title: "Branding", desc: "Identity systems that look as ambitious as the company behind them." },
  { icon: LineChart, title: "Conversion Optimization", desc: "A/B testing and funnel design that compounds revenue per visitor." },
];

function Services() {
  return (
    <section id="services" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionLabel>What we do</SectionLabel>
            <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl" style={{ fontFamily: "var(--font-display)" }}>
              A full-stack <span className="text-gradient-neon">studio</span><br />
              for ambitious teams.
            </h2>
          </div>
          <p className="max-w-md text-white/60">
            We're a small senior team — strategists, designers, and engineers who ship work for founders who care about the details.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="group relative overflow-hidden rounded-2xl glass p-7 transition-all hover:bg-white/[0.06]"
              data-cursor="hover"
            >
              <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-gradient-to-br from-[var(--neon-blue)] to-[var(--neon-purple)] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-40" />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                <s.icon className="h-5 w-5 text-[var(--neon-cyan)]" />
              </div>
              <h3 className="relative mt-6 text-xl font-semibold" style={{ fontFamily: "var(--font-display)" }}>{s.title}</h3>
              <p className="relative mt-2 text-sm text-white/55">{s.desc}</p>
              <div className="relative mt-6 flex items-center gap-1 text-xs font-medium text-white/40 transition-colors group-hover:text-[var(--neon-cyan)]">
                Learn more <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- PROCESS ---------- */

const steps = [
  { icon: Search, title: "Discover", desc: "Stakeholder workshops, market research, and audit of what's working." },
  { icon: Compass, title: "Strategy", desc: "Positioning, IA, and a conversion blueprint with measurable goals." },
  { icon: PenTool, title: "Design", desc: "High-fidelity systems built in Figma with motion + prototyping." },
  { icon: Hammer, title: "Development", desc: "Production-ready code in React, TypeScript, and modern infra." },
  { icon: Rocket, title: "Launch", desc: "QA, analytics, A/B test setup, and a flawless launch day." },
  { icon: TrendingUp, title: "Growth", desc: "Iterate weekly on data — turn the site into a growth engine." },
];

function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 30%"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" className="relative py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-20 text-center">
          <SectionLabel>How we work</SectionLabel>
          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl" style={{ fontFamily: "var(--font-display)" }}>
            A process built for <span className="text-gradient-neon">momentum</span>.
          </h2>
        </div>
        <div ref={ref} className="relative">
          <div className="absolute left-6 top-0 h-full w-px bg-white/10 md:left-1/2" />
          <motion.div
            style={{ scaleY: lineScale, transformOrigin: "top" }}
            className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-[var(--neon-blue)] via-[var(--neon-purple)] to-[var(--neon-cyan)] md:left-1/2"
          />
          <div className="space-y-12">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6 }}
                className={`relative flex gap-6 md:gap-0 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                <div className="absolute left-6 -translate-x-1/2 md:left-1/2">
                  <div className="relative grid h-12 w-12 place-items-center rounded-full glass-strong">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[var(--neon-blue)] to-[var(--neon-purple)] opacity-30 blur-md" />
                    <s.icon className="relative h-5 w-5 text-[var(--neon-cyan)]" />
                  </div>
                </div>
                <div className={`ml-20 flex-1 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                  <div className="font-mono text-xs uppercase tracking-[0.3em] text-white/40">Step {String(i + 1).padStart(2, "0")}</div>
                  <h3 className="mt-2 text-2xl font-semibold" style={{ fontFamily: "var(--font-display)" }}>{s.title}</h3>
                  <p className="mt-2 text-white/55">{s.desc}</p>
                </div>
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- RESULTS / STATS ---------- */

function Counter({ to, suffix = "", duration = 2 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, { duration, ease: "easeOut", onUpdate: (v) => setVal(v) });
    return controls.stop;
  }, [inView, to, duration]);
  return <span ref={ref}>{Math.round(val)}{suffix}</span>;
}

function Results() {
  const stats = [
    { value: 50, suffix: "+", label: "Projects delivered" },
    { value: 98, suffix: "%", label: "Client satisfaction" },
    { value: 3, suffix: "x", label: "Avg. conversion lift" },
    { value: 100, suffix: "%", label: "Fully responsive" },
  ];
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-3xl glass-strong p-10 md:p-16">
          <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-[var(--neon-blue)] opacity-20 blur-3xl" />
          <div className="absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-[var(--neon-purple)] opacity-20 blur-3xl" />
          <div className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-6xl font-bold tracking-tight text-gradient-neon md:text-7xl" style={{ fontFamily: "var(--font-display)" }}>
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-2 text-sm text-white/60">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- WHY US (comparison) ---------- */

function Why() {
  const rows = [
    ["Delivery speed", "8–16 weeks", "2–6 weeks"],
    ["Communication", "Weekly status email", "Daily Slack + Loom"],
    ["Technology", "Legacy WordPress", "React, Next-gen stack"],
    ["Design focus", "Templates", "Custom, conversion-led"],
    ["Pricing", "Locked retainers", "Startup-friendly sprints"],
    ["Ownership", "You rent the site", "You own the codebase"],
  ];
  return (
    <section id="why" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 text-center">
          <SectionLabel>Why Neon Drip</SectionLabel>
          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl" style={{ fontFamily: "var(--font-display)" }}>
            Not your average <span className="text-gradient-neon">agency</span>.
          </h2>
        </div>
        <div className="overflow-hidden rounded-3xl glass-strong">
          <div className="grid grid-cols-3 border-b border-white/10 px-6 py-5 text-xs uppercase tracking-[0.2em] text-white/40 md:px-10">
            <div></div>
            <div>Traditional agency</div>
            <div className="text-[var(--neon-cyan)]">Neon Drip</div>
          </div>
          {rows.map((r, i) => (
            <motion.div
              key={r[0]}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="grid grid-cols-3 items-center border-b border-white/5 px-6 py-5 last:border-0 md:px-10"
            >
              <div className="text-sm font-medium text-white/90">{r[0]}</div>
              <div className="flex items-center gap-2 text-sm text-white/50">
                <X className="h-4 w-4 text-red-400/70" /> {r[1]}
              </div>
              <div className="flex items-center gap-2 text-sm text-white">
                <Check className="h-4 w-4 text-[var(--neon-cyan)]" /> {r[2]}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- TESTIMONIALS ---------- */

const testimonials = [
  { quote: "Neon Drip rebuilt our landing page and tripled our trial sign-ups in a month. Worth every cent.", name: "Sarah Chen", role: "Founder, Velocity" },
  { quote: "The polish is on par with the best in the world. Our investors asked who we used.", name: "Marcus Reed", role: "CEO, Northwind" },
  { quote: "They shipped our entire SaaS dashboard in six weeks. Quality of work blew our team away.", name: "Priya Patel", role: "CTO, Mindcraft AI" },
  { quote: "An absolute pleasure to work with — strategic, creative, and ruthlessly fast.", name: "Daniel Kim", role: "Head of Growth, Aura" },
  { quote: "We've worked with five agencies. Neon Drip is the only one we'd hire again without hesitation.", name: "Elena Rossi", role: "VP Marketing, Pulse" },
  { quote: "Best $50k we've ever spent on design. The site closed our seed round.", name: "Jamal Wright", role: "Founder, Linear Pulse" },
];

function Testimonials() {
  const row1 = [...testimonials, ...testimonials];
  return (
    <section className="relative overflow-hidden py-32">
      <div className="mx-auto mb-14 max-w-7xl px-6 text-center">
        <SectionLabel>Wall of love</SectionLabel>
        <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl" style={{ fontFamily: "var(--font-display)" }}>
          Founders who <span className="text-gradient-neon">trust us</span>.
        </h2>
      </div>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-background to-transparent" />
        <div className="flex w-max animate-marquee gap-5">
          {row1.map((t, i) => (
            <article key={i} className="flex w-[360px] flex-col gap-4 rounded-2xl glass p-6">
              <Quote className="h-5 w-5 text-[var(--neon-cyan)]" />
              <p className="text-sm leading-relaxed text-white/80">"{t.quote}"</p>
              <div className="mt-auto flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">{t.name}</div>
                  <div className="text-xs text-white/50">{t.role}</div>
                </div>
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map(s=> <Star key={s} className="h-3 w-3 fill-[var(--neon-cyan)] text-[var(--neon-cyan)]" />)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* video testimonial */}
      <div className="mx-auto mt-16 max-w-4xl px-6">
        <div className="group relative aspect-video overflow-hidden rounded-3xl glass-strong" data-cursor="hover">
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--neon-blue)]/30 via-transparent to-[var(--neon-purple)]/30" />
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <button className="grid h-20 w-20 place-items-center rounded-full bg-white text-background transition-transform duration-500 group-hover:scale-110">
              <Play className="h-7 w-7 translate-x-0.5 fill-current" />
            </button>
            <div className="text-center">
              <div className="text-sm font-medium">Watch case study</div>
              <div className="text-xs text-white/50">How Velocity hit $1M ARR after launch</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- TECH ORBIT ---------- */

const tech = ["React", "Next.js", "TypeScript", "Node.js", "Tailwind", "PostgreSQL", "MongoDB", "AWS", "Supabase"];

function TechOrbit() {
  const orbits = [
    { radius: 130, speed: 25, items: tech.slice(0, 4) },
    { radius: 210, speed: 38, items: tech.slice(4, 9) },
  ];
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionLabel>Tech we ship with</SectionLabel>
            <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
              The modern stack, <span className="text-gradient-neon">battle-tested</span>.
            </h2>
            <p className="mt-5 max-w-md text-white/60">
              We pick proven tools over hype — and stay opinionated about performance, type-safety, and DX. Your code is yours, and built to last.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {tech.map(t => (
                <span key={t} className="rounded-full glass px-4 py-1.5 text-xs text-white/70">{t}</span>
              ))}
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[500px]">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative grid h-24 w-24 place-items-center rounded-full glass-strong">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[var(--neon-blue)] to-[var(--neon-purple)] opacity-50 blur-xl" />
                <span className="relative text-xs font-bold tracking-[0.2em]" style={{ fontFamily: "var(--font-display)" }}>NEON•DRIP</span>
              </div>
            </div>
            {orbits.map((o, oi) => (
              <div key={oi} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: o.radius * 2, height: o.radius * 2 }}>
                <div className="absolute inset-0 rounded-full border border-white/5" />
                <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: `${o.speed}s` }}>
                  {o.items.map((t, i) => {
                    const angle = (i / o.items.length) * 2 * Math.PI;
                    const cx = Math.cos(angle) * o.radius;
                    const cy = Math.sin(angle) * o.radius;
                    return (
                      <div
                        key={t}
                        className="absolute left-1/2 top-1/2 rounded-full glass px-3 py-1.5 text-[11px] font-medium text-white/85"
                        style={{ transform: `translate(calc(-50% + ${cx}px), calc(-50% + ${cy}px))` }}
                      >
                        <div className="animate-spin-slow" style={{ animationDirection: "reverse", animationDuration: `${o.speed}s` }}>{t}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- CTA ---------- */

function CTA() {
  return (
    <section id="contact" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-[2rem] glass-strong p-12 text-center md:p-20">
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[var(--neon-blue)] opacity-30 blur-[120px] animate-pulse-glow" />
          <div className="absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-[var(--neon-purple)] opacity-30 blur-[120px] animate-pulse-glow" />
          <div className="relative">
            <SectionLabel>Let's build</SectionLabel>
            <h2 className="mx-auto mt-6 max-w-3xl text-balance text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1] tracking-[-0.03em]" style={{ fontFamily: "var(--font-display)" }}>
              Ready to build something <span className="text-gradient-neon">exceptional?</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-white/65">
              Book a 30-minute discovery call. We'll talk strategy, scope and timeline — no decks, no fluff.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <MagneticButton>Start your project</MagneticButton>
              <MagneticButton variant="ghost">
                <Calendar className="h-4 w-4" /> Schedule discovery call
              </MagneticButton>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/50">
              <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[var(--neon-cyan)] shadow-[0_0_10px_var(--neon-cyan)]" /> Replies within 24h</span>
              <span>·</span>
              <span>Free strategy session</span>
              <span>·</span>
              <span>No commitment</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- FOOTER ---------- */

function Footer() {
  return (
    <footer className="relative border-t border-white/5 pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
          <div>
            <a href="#top" className="flex items-center gap-2 text-lg font-bold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
              <span className="relative grid h-7 w-7 place-items-center">
                <span className="absolute inset-0 rounded-full bg-gradient-to-br from-[var(--neon-blue)] to-[var(--neon-purple)] blur-md opacity-70" />
                <span className="relative h-3 w-3 rounded-full bg-white" />
              </span>
              NEON<span className="text-[var(--neon-cyan)]">•</span>DRIP
            </a>
            <p className="mt-4 max-w-xs text-sm text-white/55">
              A premium digital studio building websites that grow ambitious companies.
            </p>
            <div className="mt-6 flex gap-2">
              {[Twitter, Linkedin, Github, Instagram].map((I, i) => (
                <a key={i} href="#" className="grid h-9 w-9 place-items-center rounded-full glass transition-colors hover:bg-white/10">
                  <I className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <div className="mb-4 text-xs uppercase tracking-[0.2em] text-white/40">Services</div>
            <ul className="space-y-2 text-sm text-white/70">
              {services.slice(0,5).map(s => <li key={s.title}><a href="#services" className="hover:text-white">{s.title}</a></li>)}
            </ul>
          </div>
          <div>
            <div className="mb-4 text-xs uppercase tracking-[0.2em] text-white/40">Company</div>
            <ul className="space-y-2 text-sm text-white/70">
              <li><a href="#work" className="hover:text-white">Work</a></li>
              <li><a href="#process" className="hover:text-white">Process</a></li>
              <li><a href="#why" className="hover:text-white">About</a></li>
              <li><a href="#contact" className="hover:text-white">Contact</a></li>
              <li><a href="#" className="hover:text-white">Careers</a></li>
            </ul>
          </div>
          <div>
            <div className="mb-4 text-xs uppercase tracking-[0.2em] text-white/40">Newsletter</div>
            <p className="text-sm text-white/55">Field notes on design, conversion, and growth — one short email a month.</p>
            <form className="mt-4 flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="you@company.com" className="flex-1 rounded-full glass px-4 py-2.5 text-sm placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-[var(--neon-cyan)]" />
              <button className="rounded-full bg-white px-4 py-2.5 text-sm font-medium text-background">Subscribe</button>
            </form>
            <div className="mt-6 text-sm text-white/55">
              <div>hello@neondrip.studio</div>
              <div>Remote · Worldwide</div>
            </div>
          </div>
        </div>

        {/* huge wordmark */}
        <div className="mt-20 select-none overflow-hidden">
          <div className="bg-gradient-to-b from-white/[0.08] to-transparent bg-clip-text text-center text-[clamp(4rem,18vw,16rem)] font-bold leading-none tracking-[-0.04em] text-transparent" style={{ fontFamily: "var(--font-display)" }}>
            NEON•DRIP
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/5 pt-6 text-xs text-white/40">
          <div>© 2026 Neon Drip Studio. All rights reserved.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ---------- PAGE ---------- */

export default function Landing() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <Marquee />
      <HorizontalShowcase />
      <Services />
      <Process />
      <Results />
      <Why />
      <Testimonials />
      <TechOrbit />
      <CTA />
      <Footer />
    </main>
  );
}
