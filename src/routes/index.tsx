import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import {
  Phone,
  MessageCircle,
  Leaf,
  Heart,
  Home,
  Sparkles,
  Truck,
  IndianRupee,
  ChefHat,
  Soup,
  Salad,
  Clock,
  ShieldCheck,
  Star,
  Quote,
  ArrowRight,
  Check,
  MapPin,
  Utensils,
  Carrot,
} from "lucide-react";
import { toast } from "sonner";
import { Toaster } from "@/components/sonner";

import heroFood from "@/assets/hero-food.jpg";
import breakfastImg from "@/assets/breakfast.jpg";
import lunchImg from "@/assets/lunch.jpg";
import dinnerImg from "@/assets/dinner.jpg";
import tiffinImg from "@/assets/tiffin.jpg";
import chefImg from "@/assets/chef.jpg";
import veggiesImg from "@/assets/veggies.jpg";
import dalImg from "@/assets/dal.jpg";

export const Route = createFileRoute("/")({
  codeSplitGroupings: [],
  head: () => ({
    meta: [
      { title: "Pooja Tiffin Service — Fresh Homemade Food Delivered Daily in Umerkote" },
      {
        name: "description",
        content:
          "Healthy homemade tiffin service in Umerkote, Odisha by Lipika Sethi. Fresh, hygienic, affordable daily meals delivered to your doorstep. Book on WhatsApp.",
      },
      { name: "keywords", content: "Tiffin Service Umerkote, Homemade Food Umerkote, Healthy Tiffin Odisha, Daily Meal Delivery Umerkote, Pooja Tiffin Service" },
      { property: "og:title", content: "Pooja Tiffin Service — Fresh Homemade Food, Daily" },
      { property: "og:description", content: "Freshly cooked homemade meals delivered to your doorstep in Umerkote, Odisha." },
      { property: "og:url", content: "/" },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "Pooja Tiffin Service — Homemade Food Delivered Daily" },
      { name: "twitter:description", content: "Fresh, hygienic, affordable tiffin service in Umerkote." },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FoodEstablishment",
          name: "Pooja Tiffin Service",
          image: "/og.jpg",
          telephone: "+91-9876543210",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Umerkote",
            addressRegion: "Odisha",
            addressCountry: "IN",
          },
          servesCuisine: ["Indian", "Homemade", "Vegetarian"],
          priceRange: "₹",
          founder: { "@type": "Person", name: "Lipika Sethi" },
        }),
      },
    ],
  }),
  component: Index,
});

const PHONE = "9876543210";
const WA_URL = `https://wa.me/91${PHONE}?text=${encodeURIComponent(
  "Hi Lipika! I'd like to book a tiffin from Pooja Tiffin Service.",
)}`;
const TEL_URL = `tel:+91${PHONE}`;

function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Toaster richColors position="top-center" />
      <Loader />
      <Nav />
      <Hero />
      <Stats />
      <About />
      <Meals />
      <WhyUs />
      <Plans />
      <Process />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

/* ---------------- Loader ---------------- */
function Loader() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 1100);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] grid place-items-center bg-brand-cream"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="relative h-20 w-20">
              <Soup className="absolute inset-0 m-auto h-16 w-16 text-brand-leaf-deep" />
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="absolute left-1/2 top-2 h-2 w-2 -translate-x-1/2 rounded-full bg-brand-leaf/60 animate-steam"
                  style={{ animationDelay: `${i * 0.4}s`, left: `${40 + i * 8}%` }}
                />
              ))}
            </div>
            <p className="font-display text-lg text-brand-leaf-deep">
              Pooja Tiffin Service
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------------- Nav ---------------- */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    { href: "#about", label: "About" },
    { href: "#meals", label: "Meals" },
    { href: "#plans", label: "Plans" },
    { href: "#gallery", label: "Gallery" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full px-4 py-2 transition-all ${
          scrolled ? "glass mx-3" : "bg-transparent"
        }`}
      >
        <a href="#top" className="flex items-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-leaf text-primary-foreground shadow-[var(--shadow-glow)]">
            <Leaf className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-semibold leading-none text-foreground">
            Pooja <span className="gradient-text">Tiffin</span>
          </span>
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-foreground/70 transition-colors hover:text-brand-leaf-deep"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href={WA_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-brand-leaf px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:scale-105"
        >
          <MessageCircle className="h-4 w-4" /> Book
        </a>
      </div>
    </header>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 30,
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-screen overflow-hidden pt-28 pb-16"
      style={{
        background:
          "radial-gradient(ellipse at top right, oklch(0.95 0.06 90) 0%, transparent 50%), radial-gradient(ellipse at bottom left, oklch(0.92 0.08 145) 0%, transparent 55%), var(--brand-cream)",
      }}
    >
      {/* Floating produce */}
      <FloatingProduce mouse={mouse} />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1.05fr_1fr]"
      >
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-leaf-deep"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand-leaf" />
            Fresh Homemade Food, Delivered Daily
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Healthy Homemade Food <br />
            <span className="gradient-text">Delivered To Your Doorstep</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-5 max-w-xl text-lg text-foreground/75 lg:max-w-md"
          >
            Freshly cooked every day with love, care &amp; quality ingredients —
            perfect for students, working professionals, families and senior citizens.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-brand-leaf px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]"
            >
              <Utensils className="h-4 w-4" /> Book Your Tiffin
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={WA_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-semibold text-brand-leaf-deep transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp Now
            </a>
            <a
              href={TEL_URL}
              className="inline-flex items-center gap-2 rounded-full border border-brand-leaf/30 bg-card px-6 py-3 text-sm font-semibold text-foreground transition-transform hover:-translate-y-0.5"
            >
              <Phone className="h-4 w-4" /> Call Now
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mt-8 flex items-center justify-center gap-4 text-sm text-foreground/70 lg:justify-start"
          >
            <div className="flex -space-x-2">
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className="h-8 w-8 rounded-full border-2 border-background"
                  style={{
                    background: `linear-gradient(135deg, oklch(0.7 0.14 ${80 + i * 30}), oklch(0.55 0.16 145))`,
                  }}
                />
              ))}
            </div>
            <span>
              <strong className="text-foreground">500+</strong> happy customers in
              Umerkote
            </span>
          </motion.div>
        </div>

        {/* Hero visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto aspect-square w-full max-w-[520px]"
          style={{ transform: `translate(${mouse.x * 0.3}px, ${mouse.y * 0.3}px)` }}
        >
          {/* Rotating ring */}
          <div
            className="absolute inset-0 rounded-full animate-spin-slow"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, oklch(0.72 0.18 142 / 0.5) 90deg, transparent 180deg, oklch(0.78 0.16 80 / 0.4) 270deg, transparent 360deg)",
              filter: "blur(20px)",
            }}
          />
          <div className="absolute inset-4 overflow-hidden rounded-full shadow-[var(--shadow-lift)] ring-8 ring-white/60">
            <img
              src={heroFood}
              alt="Fresh homemade Indian thali"
              className="h-full w-full object-cover"
              width={1600}
              height={1200}
            />
          </div>
          {/* Steam */}
          <div className="pointer-events-none absolute left-1/2 top-1/4 -translate-x-1/2">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className="absolute h-3 w-3 rounded-full bg-white/70 blur-md animate-steam"
                style={{
                  left: `${i * 14 - 20}px`,
                  animationDelay: `${i * 0.5}s`,
                }}
              />
            ))}
          </div>

          {/* Floating badges */}
          <motion.div
            className="absolute -left-4 top-10 glass rounded-2xl px-4 py-3 shadow-[var(--shadow-soft)]"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-leaf/15 text-brand-leaf-deep">
                <Leaf className="h-4 w-4" />
              </span>
              <div className="text-left">
                <p className="text-xs text-foreground/60">100% Fresh</p>
                <p className="text-sm font-semibold">Daily Cooked</p>
              </div>
            </div>
          </motion.div>
          <motion.div
            className="absolute -right-2 bottom-12 glass rounded-2xl px-4 py-3 shadow-[var(--shadow-soft)]"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-turmeric/25 text-brand-earth">
                <Truck className="h-4 w-4" />
              </span>
              <div className="text-left">
                <p className="text-xs text-foreground/60">Doorstep</p>
                <p className="text-sm font-semibold">On Time</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function FloatingProduce({ mouse }: { mouse: { x: number; y: number } }) {
  const items = [
    { Icon: Carrot, top: "12%", left: "8%", color: "text-orange-500", size: 36, dur: 6 },
    { Icon: Leaf, top: "22%", right: "12%", color: "text-brand-leaf", size: 28, dur: 7 },
    { Icon: Leaf, top: "70%", left: "6%", color: "text-brand-leaf-deep", size: 40, dur: 8 },
    { Icon: Salad, top: "80%", right: "10%", color: "text-brand-leaf", size: 34, dur: 6.5 },
    { Icon: Soup, top: "45%", left: "3%", color: "text-brand-earth", size: 32, dur: 9 },
    { Icon: Sparkles, top: "30%", left: "48%", color: "text-brand-turmeric", size: 20, dur: 5 },
  ];
  return (
    <div className="pointer-events-none absolute inset-0">
      {items.map((it, i) => {
        const { Icon, color, size, dur, ...pos } = it;
        return (
          <motion.div
            key={i}
            className={`absolute ${color} opacity-40`}
            style={{
              ...(pos as React.CSSProperties),
              transform: `translate(${mouse.x * (i % 2 ? 0.5 : -0.5)}px, ${mouse.y * 0.4}px)`,
            }}
            animate={{ y: [0, -20, 0], rotate: [0, 12, -8, 0] }}
            transition={{ duration: dur, repeat: Infinity, ease: "easeInOut" }}
          >
            <Icon style={{ width: size, height: size }} />
          </motion.div>
        );
      })}
      {/* particles */}
      {Array.from({ length: 18 }).map((_, i) => (
        <motion.span
          key={`p${i}`}
          className="absolute h-1.5 w-1.5 rounded-full bg-brand-leaf/40"
          style={{
            top: `${(i * 53) % 100}%`,
            left: `${(i * 37) % 100}%`,
          }}
          animate={{ y: [0, -30, 0], opacity: [0.2, 0.7, 0.2] }}
          transition={{ duration: 4 + (i % 4), repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
    </div>
  );
}

/* ---------------- Stats ---------------- */
function Stats() {
  const stats = [
    { value: "100+", label: "Fresh Meals Daily" },
    { value: "500+", label: "Happy Customers" },
    { value: "30+", label: "Homemade Recipes" },
    { value: "<45m", label: "Fast Delivery" },
  ];
  return (
    <section className="relative -mt-8 px-6">
      <div className="mx-auto max-w-6xl glass rounded-3xl p-6 shadow-[var(--shadow-soft)] sm:p-8">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <p className="font-display text-3xl font-bold gradient-text sm:text-4xl">
                {s.value}
              </p>
              <p className="mt-1 text-sm text-foreground/70">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Section title helper ---------------- */
function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-brand-leaf/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-leaf-deep">
      <span className="h-1.5 w-1.5 rounded-full bg-brand-leaf" />
      {children}
    </span>
  );
}

/* ---------------- About ---------------- */
function About() {
  const features = [
    { Icon: ChefHat, label: "Freshly Cooked Daily" },
    { Icon: ShieldCheck, label: "Hygienic Kitchen" },
    { Icon: Home, label: "Homemade Taste" },
    { Icon: IndianRupee, label: "Affordable Pricing" },
    { Icon: Clock, label: "Timely Delivery" },
    { Icon: Leaf, label: "Nutritious Meals" },
  ];
  return (
    <section id="about" className="relative px-6 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-brand-leaf/20 to-brand-turmeric/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] shadow-[var(--shadow-lift)] ring-1 ring-white/40">
            <img src={chefImg} alt="Lipika Sethi in her kitchen" className="h-full w-full object-cover" loading="lazy" width={900} height={1100} />
          </div>
          <div className="absolute -bottom-6 -right-6 glass rounded-2xl px-5 py-4 shadow-[var(--shadow-soft)]">
            <p className="text-xs uppercase tracking-wider text-foreground/60">Chef &amp; Founder</p>
            <p className="font-display text-lg font-bold text-brand-leaf-deep">Lipika Sethi</p>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionEyebrow>About Us</SectionEyebrow>
          <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
            Healthy food starts at <span className="gradient-text">home</span>.
          </h2>
          <p className="mt-5 text-foreground/75">
            At Pooja Tiffin Service, every meal is prepared fresh using quality
            ingredients, traditional recipes, and the same care we use for our
            own family. From our kitchen in Umerkote to your doorstep — warm,
            wholesome and on time.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {features.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center gap-3 rounded-2xl border border-border bg-card/60 p-3 transition-all hover:-translate-y-0.5 hover:border-brand-leaf/40 hover:shadow-[var(--shadow-soft)]"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-leaf/10 text-brand-leaf-deep">
                  <f.Icon className="h-5 w-5" />
                </span>
                <p className="text-sm font-semibold">{f.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- Meals ---------------- */
function Meals() {
  const meals = [
    {
      title: "Breakfast",
      img: breakfastImg,
      items: ["Poha", "Upma", "Idli", "Paratha"],
      time: "7 — 9 AM",
    },
    {
      title: "Lunch",
      img: lunchImg,
      items: ["Rice", "Dal", "Seasonal Sabzi", "Roti", "Salad"],
      time: "12 — 2 PM",
    },
    {
      title: "Dinner",
      img: dinnerImg,
      items: ["Fresh Homemade Meals", "Healthy Options", "Balanced Nutrition"],
      time: "7 — 9 PM",
    },
  ];
  return (
    <section id="meals" className="relative px-6 py-24" style={{ background: "var(--gradient-warm)" }}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow>Daily Menu</SectionEyebrow>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            What's cooking <span className="gradient-text">today</span>?
          </h2>
          <p className="mt-3 text-foreground/70">
            A rotating menu of homemade favourites — never boring, always fresh.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {meals.map((m, i) => (
            <motion.article
              key={m.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              className="group relative overflow-hidden rounded-3xl bg-card shadow-[var(--shadow-soft)] transition-all hover:-translate-y-2 hover:shadow-[var(--shadow-lift)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={m.img}
                  alt={m.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  width={800}
                  height={600}
                />
                {/* Steam */}
                <div className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2">
                  {[0, 1, 2].map((s) => (
                    <span
                      key={s}
                      className="absolute h-2 w-2 rounded-full bg-white/80 blur-sm animate-steam"
                      style={{ left: `${s * 12 - 12}px`, animationDelay: `${s * 0.5}s` }}
                    />
                  ))}
                </div>
                <span className="absolute right-3 top-3 rounded-full glass px-3 py-1 text-xs font-semibold text-brand-leaf-deep">
                  {m.time}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-2xl font-bold">{m.title}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {m.items.map((it) => (
                    <li
                      key={it}
                      className="rounded-full bg-brand-leaf/10 px-3 py-1 text-xs font-medium text-brand-leaf-deep"
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Why Us ---------------- */
function WhyUs() {
  const reasons = [
    { emoji: "🥗", title: "Healthy & Nutritious", desc: "Balanced meals with the right macros." },
    { emoji: "🏠", title: "Homemade Taste", desc: "Just like Maa's kitchen, every single day." },
    { emoji: "🌱", title: "Fresh Ingredients", desc: "Sourced daily from local markets." },
    { emoji: "🧑‍🍳", title: "Prepared With Care", desc: "Hand-cooked by Lipika herself." },
    { emoji: "🚚", title: "Reliable Delivery", desc: "Hot meals at your door — on time." },
    { emoji: "💚", title: "Affordable Pricing", desc: "Premium food at student-friendly rates." },
  ];
  return (
    <section className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow>Why Choose Us</SectionEyebrow>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            More than a tiffin — a daily <span className="gradient-text">promise</span>.
          </h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-brand-leaf/40 hover:shadow-[var(--shadow-glow)]"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-brand-leaf/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative">
                <span className="text-4xl">{r.emoji}</span>
                <h3 className="mt-4 font-display text-xl font-bold">{r.title}</h3>
                <p className="mt-2 text-sm text-foreground/70">{r.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Plans ---------------- */
function Plans() {
  const plans = [
    { name: "Daily Tiffin", price: "₹80", per: "meal", features: ["1 meal", "Pay as you go", "Free delivery"] },
    { name: "Weekly Tiffin", price: "₹499", per: "week", features: ["7 lunches or dinners", "Menu rotation", "Free delivery"] },
    {
      name: "Monthly Subscription",
      price: "₹1899",
      per: "month",
      features: ["30 meals", "Best per-meal price", "Priority delivery", "Custom preferences"],
      popular: true,
    },
    { name: "Custom Meal Plan", price: "Talk", per: "to us", features: ["Diet specific", "Senior / kids menu", "Bulk orders"] },
  ];
  return (
    <section id="plans" className="relative px-6 py-24" style={{ background: "var(--gradient-warm)" }}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow>Meal Plans</SectionEyebrow>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Pick the plan that fits <span className="gradient-text">your day</span>.
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`relative flex flex-col rounded-3xl p-6 transition-all hover:-translate-y-2 ${
                p.popular
                  ? "bg-gradient-to-br from-brand-leaf to-brand-leaf-deep text-primary-foreground shadow-[var(--shadow-lift)] lg:scale-105"
                  : "border border-border bg-card shadow-[var(--shadow-soft)]"
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-turmeric px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-earth shadow">
                  Most Popular
                </span>
              )}
              <h3 className={`font-display text-xl font-bold ${p.popular ? "text-primary-foreground" : ""}`}>
                {p.name}
              </h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-display text-4xl font-bold">{p.price}</span>
                <span className={`text-sm ${p.popular ? "text-primary-foreground/80" : "text-foreground/60"}`}>
                  / {p.per}
                </span>
              </div>
              <ul className="mt-5 flex-1 space-y-2">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className={`mt-0.5 h-4 w-4 shrink-0 ${p.popular ? "text-brand-turmeric" : "text-brand-leaf"}`} />
                    <span className={p.popular ? "text-primary-foreground/90" : "text-foreground/80"}>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href={WA_URL}
                target="_blank"
                rel="noreferrer"
                className={`mt-6 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-transform hover:scale-105 ${
                  p.popular
                    ? "bg-brand-cream text-brand-leaf-deep"
                    : "bg-brand-leaf text-primary-foreground"
                }`}
              >
                <MessageCircle className="h-4 w-4" /> Book Now
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Process ---------------- */
function Process() {
  const steps = [
    { n: "1", title: "Choose Meal Plan", desc: "Daily, weekly, monthly or custom — pick what fits." },
    { n: "2", title: "Place Order", desc: "WhatsApp or call — confirm in under a minute." },
    { n: "3", title: "Food Prepared Fresh", desc: "Cooked the same day in our hygienic kitchen." },
    { n: "4", title: "Delivered To Your Door", desc: "Hot, packed and on time — every single day." },
  ];
  return (
    <section className="relative px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow>How It Works</SectionEyebrow>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            From our kitchen to <span className="gradient-text">your plate</span>.
          </h2>
        </div>
        <div className="relative mt-14 grid gap-8 md:grid-cols-4">
          {/* connector */}
          <div className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-brand-leaf/40 to-transparent md:block" />
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative text-center"
            >
              <div className="relative mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-brand-leaf to-brand-leaf-deep font-display text-2xl font-bold text-primary-foreground shadow-[var(--shadow-glow)]">
                {s.n}
                <span className="absolute inset-0 animate-ping rounded-full bg-brand-leaf/20" />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-foreground/70">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Gallery ---------------- */
function Gallery() {
  const images = [
    { src: heroFood, alt: "Homemade thali", span: "md:col-span-2 md:row-span-2" },
    { src: tiffinImg, alt: "Packed tiffin boxes", span: "" },
    { src: dalImg, alt: "Steaming dal", span: "" },
    { src: veggiesImg, alt: "Fresh vegetables", span: "md:col-span-2" },
    { src: breakfastImg, alt: "Breakfast plate", span: "" },
    { src: dinnerImg, alt: "Dinner platter", span: "" },
  ];
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section id="gallery" className="relative px-6 py-24" style={{ background: "var(--gradient-warm)" }}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <SectionEyebrow>Gallery</SectionEyebrow>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            A peek into our <span className="gradient-text">kitchen</span>.
          </h2>
        </div>
        <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {images.map((img, i) => (
            <motion.button
              key={i}
              onClick={() => setOpen(img.src)}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className={`group relative overflow-hidden rounded-2xl shadow-[var(--shadow-soft)] ${img.span}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-leaf-deep/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="absolute bottom-3 left-3 rounded-full glass px-2.5 py-1 text-xs font-medium text-brand-leaf-deep opacity-0 transition-opacity group-hover:opacity-100">
                {img.alt}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[80] grid place-items-center bg-foreground/80 p-6 backdrop-blur-md"
          >
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={open}
              alt=""
              className="max-h-[85vh] max-w-[90vw] rounded-2xl shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ---------------- Testimonials ---------------- */
function Testimonials() {
  const reviews = [
    { name: "Anjali P.", role: "Working Professional", text: "Delicious homemade food every day. I look forward to lunch now!" },
    { name: "Rohit S.", role: "Student", text: "Perfect for working professionals and students. Affordable and tasty." },
    { name: "Mrs. Mishra", role: "Senior Citizen", text: "Fresh, hygienic, and gentle on the stomach. Highly recommended." },
    { name: "Karan D.", role: "Engineer", text: "Feels exactly like home-cooked food. Lipika ji is a magician!" },
  ];
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % reviews.length), 5000);
    return () => clearInterval(t);
  }, [reviews.length]);
  const r = reviews[idx];
  return (
    <section className="relative px-6 py-24">
      <div className="mx-auto max-w-4xl text-center">
        <SectionEyebrow>Testimonials</SectionEyebrow>
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
          Loved across <span className="gradient-text">Umerkote</span>.
        </h2>
        <div className="relative mt-12">
          <Quote className="mx-auto h-12 w-12 text-brand-leaf/30" />
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="mt-4"
            >
              <p className="font-display text-2xl leading-snug text-foreground sm:text-3xl">
                "{r.text}"
              </p>
              <div className="mt-6 flex flex-col items-center gap-1">
                <div className="flex gap-1">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} className="h-4 w-4 fill-brand-turmeric text-brand-turmeric" />
                  ))}
                </div>
                <p className="font-semibold">{r.name}</p>
                <p className="text-sm text-foreground/60">{r.role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="mt-8 flex justify-center gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`h-2 rounded-full transition-all ${
                  i === idx ? "w-8 bg-brand-leaf" : "w-2 bg-brand-leaf/30"
                }`}
                aria-label={`Review ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */
function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", plan: "Monthly Subscription", address: "" });
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    const msg = `New tiffin booking%0A%0AName: ${form.name}%0APhone: ${form.phone}%0APlan: ${form.plan}%0AAddress: ${form.address}`;
    window.open(`https://wa.me/91${PHONE}?text=${msg}`, "_blank");
    toast.success("Booking sent on WhatsApp!");
    setForm({ name: "", phone: "", plan: "Monthly Subscription", address: "" });
  };
  return (
    <section
      id="contact"
      className="relative px-6 py-24"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.38 0.13 150) 0%, oklch(0.55 0.16 145) 100%)",
      }}
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div className="text-primary-foreground">
          <SectionEyebrow>Book Now</SectionEyebrow>
          <h2 className="mt-4 text-3xl font-bold text-primary-foreground sm:text-4xl">
            Start your tiffin <br /> from <span className="text-brand-turmeric">tomorrow</span>.
          </h2>
          <p className="mt-4 max-w-md text-primary-foreground/85">
            Talk to Lipika directly. Quick replies on WhatsApp, or just give us a call.
          </p>

          <div className="mt-8 space-y-3">
            <a
              href={WA_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-2xl glass-dark p-4 transition-transform hover:-translate-y-0.5"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#25D366] text-white">
                <MessageCircle className="h-6 w-6" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-wider text-primary-foreground/70">WhatsApp</p>
                <p className="font-semibold text-primary-foreground">+91 {PHONE}</p>
              </div>
            </a>
            <a
              href={TEL_URL}
              className="flex items-center gap-3 rounded-2xl glass-dark p-4 transition-transform hover:-translate-y-0.5"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-turmeric text-brand-earth">
                <Phone className="h-6 w-6" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-wider text-primary-foreground/70">Call Now</p>
                <p className="font-semibold text-primary-foreground">+91 {PHONE}</p>
              </div>
            </a>
            <div className="flex items-center gap-3 rounded-2xl glass-dark p-4">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-cream text-brand-leaf-deep">
                <MapPin className="h-6 w-6" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-wider text-primary-foreground/70">Location</p>
                <p className="font-semibold text-primary-foreground">Umerkote, Odisha</p>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="rounded-3xl bg-card p-6 shadow-[var(--shadow-lift)] sm:p-8"
        >
          <h3 className="font-display text-2xl font-bold">Quick Booking</h3>
          <p className="mt-1 text-sm text-foreground/70">
            Fill this in — we'll confirm on WhatsApp.
          </p>
          <div className="mt-6 space-y-4">
            <Field label="Your Name">
              <input
                value={form.name}
                maxLength={80}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="yourname"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-brand-leaf focus:ring-2 focus:ring-brand-leaf/20"
              />
            </Field>
            <Field label="Phone Number">
              <input
                value={form.phone}
                maxLength={15}
                inputMode="tel"
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98765 43210"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-brand-leaf focus:ring-2 focus:ring-brand-leaf/20"
              />
            </Field>
            <Field label="Meal Plan">
              <select
                value={form.plan}
                onChange={(e) => setForm({ ...form, plan: e.target.value })}
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-brand-leaf focus:ring-2 focus:ring-brand-leaf/20"
              >
                <option>Daily Tiffin</option>
                <option>Weekly Tiffin</option>
                <option>Monthly Subscription</option>
                <option>Custom Meal Plan</option>
              </select>
            </Field>
            <Field label="Delivery Address">
              <textarea
                value={form.address}
                maxLength={300}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="House, street, landmark — Umerkote"
                rows={3}
                className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-brand-leaf focus:ring-2 focus:ring-brand-leaf/20"
              />
            </Field>
            <button
              type="submit"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-leaf px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:scale-[1.02]"
            >
              Submit Booking
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-foreground/60">
        {label}
      </span>
      {children}
    </label>
  );
}

/* ---------------- Footer ---------------- */
function Footer() {
  return (
    <footer className="bg-brand-earth px-6 py-12 text-brand-cream">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-leaf text-primary-foreground">
              <Leaf className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-semibold">Pooja Tiffin</span>
          </div>
          <p className="mt-3 text-sm text-brand-cream/75">
            Fresh homemade meals, delivered with love across Umerkote, Odisha.
          </p>
        </div>
        <FooterCol title="Explore" links={[
          { label: "About Us", href: "#about" },
          { label: "Meal Plans", href: "#plans" },
          { label: "Gallery", href: "#gallery" },
          { label: "Testimonials", href: "#contact" },
        ]} />
        <FooterCol title="Contact" links={[
          { label: `+91 ${PHONE}`, href: TEL_URL },
          { label: "WhatsApp", href: WA_URL },
          { label: "Umerkote, Odisha", href: "#contact" },
        ]} />
        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-wider">Follow</h4>
          <div className="mt-3 flex gap-2">
            <a href={WA_URL} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full bg-brand-cream/10 transition-colors hover:bg-brand-leaf">
              <MessageCircle className="h-4 w-4" />
            </a>
            <a href={TEL_URL} className="grid h-10 w-10 place-items-center rounded-full bg-brand-cream/10 transition-colors hover:bg-brand-leaf">
              <Phone className="h-4 w-4" />
            </a>
            <a href="#" className="grid h-10 w-10 place-items-center rounded-full bg-brand-cream/10 transition-colors hover:bg-brand-leaf">
              <Heart className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-brand-cream/15 pt-6 text-center text-xs text-brand-cream/60">
        © {new Date().getFullYear()} Pooja Tiffin Service · Operated by Lipika Sethi · Umerkote, Odisha
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h4 className="font-display text-sm font-bold uppercase tracking-wider">{title}</h4>
      <ul className="mt-3 space-y-2">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="text-sm text-brand-cream/75 transition-colors hover:text-brand-cream">
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- Floating WhatsApp ---------------- */
function FloatingWhatsApp() {
  return (
    <a
      href={WA_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Book on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[var(--shadow-glow)] transition-transform hover:scale-110"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-40" />
      <MessageCircle className="relative h-6 w-6" />
    </a>
  );
}
