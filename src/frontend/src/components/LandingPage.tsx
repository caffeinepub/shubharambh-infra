import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  Layers,
  LayoutGrid,
  Lightbulb,
  Mail,
  MapPin,
  Menu,
  Phone,
  Star,
  Volume2,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

// --------------- FADE-IN WRAPPER ---------------
function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// --------------- NAVBAR ---------------
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const navLinks = [
    { label: "Home", id: "hero", ocid: "nav.home_link" },
    { label: "Services", id: "services", ocid: "nav.services_link" },
    { label: "Industries", id: "industries", ocid: "nav.industries_link" },
    { label: "About", id: "about", ocid: "nav.about_link" },
    { label: "Contact", id: "contact", ocid: "nav.contact_link" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.3)]"
          : "bg-transparent"
      }`}
      style={
        scrolled ? { background: "oklch(0.10 0.06 290 / 0.95)" } : undefined
      }
    >
      <nav className="max-w-7xl mx-auto px-4 md:px-8 h-16 md:h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex flex-col">
          <span className="font-display font-bold text-lg md:text-xl leading-tight text-white">
            Shubharambh Infra
          </span>
          <span
            className="text-xs font-body tracking-[0.2em] uppercase transition-colors"
            style={{ color: "oklch(0.70 0.18 145)" }}
          >
            and Interiors
          </span>
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.id}
              data-ocid={link.ocid}
              onClick={() => scrollTo(link.id)}
              className="text-sm font-body font-medium transition-colors text-white/80 hover:text-green-400"
            >
              {link.label}
            </button>
          ))}
          <Button
            data-ocid="nav.cta_button"
            onClick={() => scrollTo("contact")}
            className="font-body font-bold px-6 rounded-none h-10 transition-all"
            style={{ background: "oklch(0.55 0.18 145)", color: "white" }}
          >
            Get a Quote
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden p-2 text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t"
            style={{
              background: "oklch(0.10 0.06 290)",
              borderColor: "oklch(0.20 0.08 290)",
            }}
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.id}
                  data-ocid={link.ocid}
                  onClick={() => scrollTo(link.id)}
                  className="text-left py-3 text-white/80 font-body font-medium text-sm border-b last:border-0 hover:text-green-400"
                  style={{ borderColor: "oklch(0.20 0.08 290)" }}
                >
                  {link.label}
                </button>
              ))}
              <Button
                data-ocid="nav.cta_button"
                onClick={() => scrollTo("contact")}
                className="mt-3 font-body font-bold rounded-none text-white"
                style={{ background: "oklch(0.55 0.18 145)" }}
              >
                Get a Quote
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// --------------- HERO ---------------
function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-interior.dim_1400x700.jpg')",
        }}
      />
      {/* Dark overlay with purple tint */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.08 0.08 290 / 0.93), oklch(0.10 0.05 290 / 0.82) 60%, oklch(0.08 0.03 290 / 0.78))",
        }}
      />

      {/* Green accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.60 0.18 145), transparent)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 backdrop-blur-sm rounded-none px-4 py-1.5 mb-8"
          style={{
            border: "1px solid oklch(0.55 0.18 145 / 0.35)",
            background: "oklch(0.55 0.18 145 / 0.12)",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ background: "oklch(0.65 0.18 145)" }}
          />
          <span
            className="text-xs font-body tracking-widest uppercase"
            style={{ color: "oklch(0.85 0.10 145)" }}
          >
            South India&apos;s Premier Interior Studio
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6"
        >
          Transform Your Space
          <br />
          <span style={{ color: "oklch(0.65 0.18 145)" }}>
            with South India&apos;s
          </span>
          <br />
          Premier Interior Experts
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-white/70 text-lg md:text-xl font-body max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          From false ceilings to acoustic solutions — we craft interiors that
          inspire. End-to-end solutions for new builds &amp; renovations.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            data-ocid="hero.primary_button"
            onClick={() => scrollTo("services")}
            size="lg"
            className="font-body font-bold rounded-none px-8 h-13 text-base text-white"
            style={{ background: "oklch(0.55 0.18 145)" }}
          >
            Explore Services <ArrowRight size={18} className="ml-2" />
          </Button>
          <Button
            data-ocid="hero.secondary_button"
            onClick={() => scrollTo("contact")}
            size="lg"
            variant="outline"
            className="border-white/40 text-white hover:bg-white/10 font-body font-semibold rounded-none px-8 h-13 text-base backdrop-blur-sm"
            style={{ borderColor: "white/40" }}
          >
            Get a Free Quote
          </Button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-white/40 text-xs font-body tracking-widest uppercase">
            Scroll
          </span>
          <div
            className="w-px h-10"
            style={{
              background:
                "linear-gradient(to bottom, oklch(0.60 0.18 145 / 0.6), transparent)",
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}

// --------------- SERVICES ---------------
const SERVICES = [
  {
    icon: Layers,
    title: "False Ceilings",
    desc: "Gypsum, grid, POP, and designer ceilings tailored to every space and aesthetic requirement.",
    accent: "purple",
    href: "/ceilings",
  },
  {
    icon: Volume2,
    title: "Acoustic Solutions",
    desc: "Sound panels, acoustic ceilings, and foam installations for crystal-clear audio environments.",
    accent: "green",
    href: "/acoustics",
  },
  {
    icon: LayoutGrid,
    title: "Premium Carpets",
    desc: "Wall-to-wall carpets, modular tiles, and custom floor coverings in hundreds of designs.",
    accent: "purple",
    href: "/floorings",
  },
  {
    icon: Lightbulb,
    title: "Modern Lighting",
    desc: "LED, ambient, task, and architectural lighting systems that set the perfect mood.",
    accent: "green",
    href: "/lighting",
  },
  {
    icon: Briefcase,
    title: "Cabins & Cubicles",
    desc: "Glass partitions, ergonomic workstations, and private executive cabins built to last.",
    accent: "purple",
    href: "/wood-works",
  },
];

function Services() {
  return (
    <section id="services" className="section-padding bg-stone-50">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="text-center mb-16">
          <span
            className="text-xs font-body tracking-[0.25em] uppercase font-semibold"
            style={{ color: "oklch(0.45 0.18 145)" }}
          >
            What We Do
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-900 mt-3 mb-4">
            Our Expertise
          </h2>
          <p className="text-muted-foreground font-body text-lg max-w-xl mx-auto">
            Comprehensive interior solutions crafted with precision for every
            commercial space.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {SERVICES.map((svc, i) => (
            <FadeIn key={svc.title} delay={i * 0.08}>
              <motion.a
                href={svc.href}
                data-ocid={`services.item.${i + 1}`}
                className="group relative bg-white border border-stone-200 p-6 cursor-pointer h-full flex flex-col no-underline"
                whileHover={{
                  y: -6,
                  boxShadow:
                    svc.accent === "purple"
                      ? "0 16px 40px oklch(0.45 0.18 290 / 0.18)"
                      : "0 16px 40px oklch(0.55 0.18 145 / 0.18)",
                  transition: { duration: 0.25 },
                }}
              >
                {/* Top accent line */}
                <div
                  className="absolute top-0 left-0 right-0 h-0.5 group-hover:h-1 transition-all duration-300"
                  style={{
                    background:
                      svc.accent === "purple"
                        ? "oklch(0.45 0.18 290)"
                        : "oklch(0.55 0.18 145)",
                  }}
                />
                <div
                  className="w-12 h-12 flex items-center justify-center mb-5"
                  style={{
                    background:
                      svc.accent === "purple"
                        ? "oklch(0.95 0.02 290)"
                        : "oklch(0.96 0.03 145)",
                    color:
                      svc.accent === "purple"
                        ? "oklch(0.45 0.18 290)"
                        : "oklch(0.45 0.18 145)",
                  }}
                >
                  <svc.icon size={22} strokeWidth={1.5} />
                </div>
                <h3 className="font-display font-semibold text-lg text-stone-900 mb-2">
                  {svc.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed flex-1">
                  {svc.desc}
                </p>
                <div
                  className="mt-4 flex items-center gap-1 text-xs font-body font-semibold opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: "oklch(0.45 0.18 145)" }}
                >
                  Learn more <ChevronRight size={14} />
                </div>
              </motion.a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// --------------- INDUSTRIES ---------------
const INDUSTRIES = [
  {
    label: "IT Offices",
    desc: "Tech-forward workspaces",
    img: "/assets/generated/office-cubicles.dim_800x500.jpg",
  },
  {
    label: "Schools & Colleges",
    desc: "Learning-first environments",
    img: "/assets/generated/school-interior.dim_800x500.jpg",
  },
  {
    label: "Clubhouses",
    desc: "Premium social spaces",
    img: "/assets/generated/clubhouse-interior.dim_800x500.jpg",
  },
  {
    label: "Healthcare",
    desc: "Calming clinical spaces",
    img: "/assets/generated/healthcare-interior.dim_800x500.jpg",
  },
  {
    label: "Hospitality",
    desc: "Luxurious guest experiences",
    img: "/assets/generated/hospitality-interior.dim_800x500.jpg",
  },
  {
    label: "Corporate HQs",
    desc: "Executive-grade interiors",
    img: "/assets/generated/corporate-interior.dim_800x500.jpg",
  },
];

function Industries() {
  return (
    <section
      id="industries"
      className="section-padding"
      style={{ background: "oklch(0.11 0.06 290)" }}
    >
      <div className="max-w-7xl mx-auto">
        <FadeIn className="text-center mb-14">
          <span
            className="text-xs font-body tracking-[0.25em] uppercase font-semibold"
            style={{ color: "oklch(0.65 0.18 145)" }}
          >
            Our Clients
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
            Trusted Across Industries
          </h2>
          <p
            className="font-body text-lg max-w-xl mx-auto"
            style={{ color: "oklch(0.78 0.04 290)" }}
          >
            From bustling IT parks to serene academic campuses — we deliver
            excellence everywhere.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {INDUSTRIES.map((ind, i) => (
            <FadeIn key={ind.label} delay={i * 0.07}>
              <motion.div
                className="group relative overflow-hidden cursor-default"
                data-ocid={`industries.item.${i + 1}`}
                whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
              >
                {/* Image */}
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={ind.img}
                    alt={ind.label}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                {/* Overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, oklch(0.08 0.06 290 / 0.92), oklch(0.08 0.06 290 / 0.28) 50%, transparent)",
                  }}
                />
                {/* Green left border on hover */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "oklch(0.60 0.18 145)" }}
                />
                {/* Text */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="font-display font-bold text-white text-lg leading-tight">
                    {ind.label}
                  </div>
                  <div
                    className="font-body text-sm mt-1"
                    style={{ color: "oklch(0.72 0.14 145)" }}
                  >
                    {ind.desc}
                  </div>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// --------------- STATS STRIP ---------------
const STATS = [
  { value: "500+", label: "Projects Completed" },
  { value: "15+", label: "Years Experience" },
  { value: "100+", label: "Happy Clients" },
  { value: "Pan South", label: "India Presence" },
];

function StatsStrip() {
  return (
    <section
      className="py-12 md:py-16"
      style={{ background: "oklch(0.42 0.20 290)" }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.82 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-center"
            >
              <div className="font-display text-3xl md:text-5xl font-bold text-white mb-1">
                {stat.value}
              </div>
              <div
                className="font-body text-sm tracking-wide uppercase"
                style={{ color: "oklch(0.88 0.06 290)" }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --------------- ABOUT ---------------
function About() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <FadeIn>
            <span
              className="text-xs font-body tracking-[0.25em] uppercase font-semibold"
              style={{ color: "oklch(0.45 0.18 145)" }}
            >
              Our Story
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-900 mt-3 mb-6 leading-tight">
              About Shubharambh Infra and Interiors
            </h2>
            <p className="font-body text-stone-600 text-lg leading-relaxed mb-5">
              Shubharambh Infra and Interiors is South India&apos;s leading
              end-to-end interior solutions provider, headquartered in
              Hyderabad, Telangana. We serve commercial clients across IT
              offices, educational institutions, hospitality venues, healthcare
              facilities, and corporate headquarters.
            </p>
            <p className="font-body text-stone-600 leading-relaxed mb-8">
              With over 15 years of craftsmanship and a deep understanding of
              modern commercial interiors, we transform blank spaces into
              environments that enhance productivity, inspire creativity, and
              leave lasting impressions. Whether it&apos;s a new build or a
              complete renovation, our team delivers precision at every stage.
            </p>
            <div className="flex flex-col gap-3">
              {[
                "End-to-end project management",
                "Certified materials & installations",
                "Dedicated post-project support",
                "Customised solutions for every budget",
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-3 font-body text-stone-700"
                >
                  <CheckCircle2
                    size={18}
                    className="flex-shrink-0"
                    style={{ color: "oklch(0.50 0.18 145)" }}
                  />
                  {point}
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Image / visual */}
          <FadeIn delay={0.2}>
            <div className="relative">
              <div
                className="absolute -top-4 -left-4 w-24 h-24 rounded-none"
                style={{ background: "oklch(0.55 0.18 145 / 0.15)" }}
              />
              <div
                className="absolute -bottom-4 -right-4 w-32 h-32 rounded-none"
                style={{ background: "oklch(0.95 0.02 290)" }}
              />
              <div className="relative overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
                <img
                  src="/assets/generated/about-team.dim_600x500.jpg"
                  alt="Shubharambh Infra and Interiors team at work"
                  className="w-full object-cover h-80 md:h-96"
                  loading="lazy"
                />
                {/* Badge */}
                <div
                  className="absolute bottom-4 left-4 text-white px-4 py-3 shadow-lg"
                  style={{ background: "oklch(0.22 0.10 290)" }}
                >
                  <div
                    className="font-display text-2xl font-bold"
                    style={{ color: "oklch(0.65 0.18 145)" }}
                  >
                    15+
                  </div>
                  <div
                    className="font-body text-xs uppercase tracking-wide"
                    style={{ color: "oklch(0.82 0.04 290)" }}
                  >
                    Years of Excellence
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// --------------- TESTIMONIALS ---------------
const TESTIMONIALS = [
  {
    quote:
      "Shubharambh Infra and Interiors transformed our 5-floor IT campus with stunning false ceilings, acoustic tiles, and modular workstations. The entire project was completed on time and beyond expectations.",
    name: "Rajesh Krishnamurthy",
    role: "Facilities Head, TechCore Solutions",
    initials: "RK",
    stars: 5,
  },
  {
    quote:
      "Our school auditorium now has world-class acoustic panels and lighting. Students and faculty are amazed by the transformation. The team was professional from day one.",
    name: "Dr. Meena Subramanian",
    role: "Principal, Greenfield Academy",
    initials: "MS",
    stars: 5,
  },
  {
    quote:
      "The premium carpet installation and cabin fit-outs for our clubhouse are exceptional. Guests constantly compliment the interiors. Shubharambh Infra and Interiors is our go-to partner.",
    name: "Arjun Venkatesh",
    role: "Manager, Royal Palms Clubhouse",
    initials: "AV",
    stars: 5,
  },
];

function Testimonials() {
  return (
    <section
      className="section-padding"
      style={{ background: "oklch(0.97 0.012 290)" }}
    >
      <div className="max-w-7xl mx-auto">
        <FadeIn className="text-center mb-14">
          <span
            className="text-xs font-body tracking-[0.25em] uppercase font-semibold"
            style={{ color: "oklch(0.45 0.18 145)" }}
          >
            Client Reviews
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-stone-900 mt-3 mb-4">
            What Our Clients Say
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <FadeIn key={t.name} delay={i * 0.1}>
              <div className="bg-white border border-stone-200 shadow-card hover:shadow-card-hover transition-shadow duration-300 p-8 flex flex-col h-full">
                {/* Quote mark */}
                <div
                  className="text-4xl font-display font-bold mb-3 leading-none"
                  style={{ color: "oklch(0.55 0.18 145)" }}
                >
                  &ldquo;
                </div>
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.stars }, (_, j) => (
                    <Star
                      key={String(j)}
                      size={14}
                      style={{
                        fill: "oklch(0.55 0.18 145)",
                        color: "oklch(0.55 0.18 145)",
                      }}
                    />
                  ))}
                </div>
                <p className="font-body text-stone-600 leading-relaxed flex-1 text-sm">
                  {t.quote}
                </p>
                <div className="mt-6 pt-5 border-t border-stone-100 flex items-center gap-3">
                  <div
                    className="w-10 h-10 flex items-center justify-center text-white font-display font-bold text-sm"
                    style={{ background: "oklch(0.35 0.14 290)" }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-body font-semibold text-stone-900 text-sm">
                      {t.name}
                    </div>
                    <div className="font-body text-xs text-muted-foreground">
                      {t.role}
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// --------------- CONTACT ---------------
function Contact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [spaceType, setSpaceType] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      toast.success(
        "Enquiry submitted! We'll get back to you within 24 hours.",
      );
      setName("");
      setPhone("");
      setCompany("");
      setSpaceType("");
      setMessage("");
    }, 1000);
  };

  return (
    <section
      id="contact"
      className="section-padding"
      style={{ background: "oklch(0.09 0.06 290)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          {/* Left: info */}
          <FadeIn>
            <span
              className="text-xs font-body tracking-[0.25em] uppercase font-semibold"
              style={{ color: "oklch(0.65 0.18 145)" }}
            >
              Contact Us
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-3 mb-6 leading-tight">
              Get a Free Quote
            </h2>
            <p
              className="font-body text-lg leading-relaxed mb-10"
              style={{ color: "oklch(0.78 0.04 290)" }}
            >
              Tell us about your space. Our team will connect with you to
              understand your requirements and deliver a tailored interior
              solution.
            </p>
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 flex items-center justify-center"
                  style={{
                    background: "oklch(0.16 0.07 290)",
                    color: "oklch(0.65 0.18 145)",
                  }}
                >
                  <Phone size={18} />
                </div>
                <div>
                  <div
                    className="font-body text-xs uppercase tracking-wide"
                    style={{ color: "oklch(0.55 0.04 290)" }}
                  >
                    Phone
                  </div>
                  <div className="font-body text-white">+91 98765 43210</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 flex items-center justify-center"
                  style={{
                    background: "oklch(0.16 0.07 290)",
                    color: "oklch(0.65 0.18 145)",
                  }}
                >
                  <Mail size={18} />
                </div>
                <div>
                  <div
                    className="font-body text-xs uppercase tracking-wide"
                    style={{ color: "oklch(0.55 0.04 290)" }}
                  >
                    Email
                  </div>
                  <div className="font-body text-white">
                    info@shubharambhinfra.com
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 flex items-center justify-center"
                  style={{
                    background: "oklch(0.16 0.07 290)",
                    color: "oklch(0.65 0.18 145)",
                  }}
                >
                  <MapPin size={18} />
                </div>
                <div>
                  <div
                    className="font-body text-xs uppercase tracking-wide"
                    style={{ color: "oklch(0.55 0.04 290)" }}
                  >
                    Headquarters
                  </div>
                  <div className="font-body text-white">
                    Hyderabad, Telangana &amp; across South India
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Right: form */}
          <FadeIn delay={0.15}>
            <div
              className="border p-8"
              style={{
                background: "oklch(0.13 0.07 290 / 0.6)",
                borderColor: "oklch(0.24 0.09 290)",
              }}
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    data-ocid="contact.success_state"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center gap-4 py-12 text-center"
                  >
                    <div
                      className="w-16 h-16 flex items-center justify-center"
                      style={{ background: "oklch(0.20 0.08 290)" }}
                    >
                      <CheckCircle2
                        size={32}
                        style={{ color: "oklch(0.65 0.18 145)" }}
                      />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      Thank You!
                    </h3>
                    <p
                      className="font-body max-w-xs"
                      style={{ color: "oklch(0.78 0.04 290)" }}
                    >
                      Your enquiry has been received. We&apos;ll contact you
                      within 24 hours.
                    </p>
                    <Button
                      variant="outline"
                      className="mt-2 rounded-none text-white"
                      style={{
                        borderColor: "oklch(0.55 0.18 145 / 0.5)",
                        color: "oklch(0.72 0.14 145)",
                      }}
                      onClick={() => setSubmitted(false)}
                    >
                      Submit Another
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <Label
                          className="font-body text-xs uppercase tracking-wide"
                          style={{ color: "oklch(0.75 0.04 290)" }}
                        >
                          Full Name *
                        </Label>
                        <Input
                          data-ocid="contact.input"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="rounded-none font-body text-white placeholder:opacity-40"
                          style={{
                            background: "oklch(0.17 0.07 290 / 0.6)",
                            borderColor: "oklch(0.26 0.09 290)",
                            color: "white",
                          }}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <Label
                          className="font-body text-xs uppercase tracking-wide"
                          style={{ color: "oklch(0.75 0.04 290)" }}
                        >
                          Phone Number *
                        </Label>
                        <Input
                          data-ocid="contact.phone_input"
                          required
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 XXXXX XXXXX"
                          className="rounded-none font-body text-white placeholder:opacity-40"
                          style={{
                            background: "oklch(0.17 0.07 290 / 0.6)",
                            borderColor: "oklch(0.26 0.09 290)",
                            color: "white",
                          }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <Label
                        className="font-body text-xs uppercase tracking-wide"
                        style={{ color: "oklch(0.75 0.04 290)" }}
                      >
                        Company / Organization
                      </Label>
                      <Input
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Your organization"
                        className="rounded-none font-body text-white placeholder:opacity-40"
                        style={{
                          background: "oklch(0.17 0.07 290 / 0.6)",
                          borderColor: "oklch(0.26 0.09 290)",
                          color: "white",
                        }}
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <Label
                        className="font-body text-xs uppercase tracking-wide"
                        style={{ color: "oklch(0.75 0.04 290)" }}
                      >
                        Type of Space *
                      </Label>
                      <Select
                        required
                        value={spaceType}
                        onValueChange={setSpaceType}
                      >
                        <SelectTrigger
                          data-ocid="contact.select"
                          className="rounded-none font-body text-white"
                          style={{
                            background: "oklch(0.17 0.07 290 / 0.6)",
                            borderColor: "oklch(0.26 0.09 290)",
                          }}
                        >
                          <SelectValue placeholder="Select space type" />
                        </SelectTrigger>
                        <SelectContent className="font-body">
                          <SelectItem value="it-office">IT Office</SelectItem>
                          <SelectItem value="school">
                            School / College
                          </SelectItem>
                          <SelectItem value="clubhouse">Clubhouse</SelectItem>
                          <SelectItem value="healthcare">Healthcare</SelectItem>
                          <SelectItem value="hospitality">
                            Hospitality
                          </SelectItem>
                          <SelectItem value="corporate">
                            Corporate HQ
                          </SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <Label
                        className="font-body text-xs uppercase tracking-wide"
                        style={{ color: "oklch(0.75 0.04 290)" }}
                      >
                        Message / Requirements
                      </Label>
                      <Textarea
                        data-ocid="contact.textarea"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Describe your project..."
                        rows={4}
                        className="rounded-none font-body text-white placeholder:opacity-40 resize-none"
                        style={{
                          background: "oklch(0.17 0.07 290 / 0.6)",
                          borderColor: "oklch(0.26 0.09 290)",
                          color: "white",
                        }}
                      />
                    </div>

                    <Button
                      data-ocid="contact.submit_button"
                      type="submit"
                      disabled={loading}
                      className="rounded-none h-12 text-sm tracking-wide mt-2 font-body font-bold text-white"
                      style={{
                        background: "oklch(0.55 0.18 145)",
                      }}
                    >
                      {loading ? "Submitting..." : "Submit Enquiry"}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// --------------- FOOTER ---------------
function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer
      style={{ background: "oklch(0.06 0.04 290)" }}
      className="pt-14 pb-8"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="font-display text-xl font-bold text-white mb-1">
              Shubharambh Infra
            </div>
            <div
              className="font-body text-xs tracking-[0.2em] uppercase mb-4"
              style={{ color: "oklch(0.65 0.18 145)" }}
            >
              and Interiors
            </div>
            <p
              className="font-body text-sm leading-relaxed"
              style={{ color: "oklch(0.52 0.04 290)" }}
            >
              South India&apos;s premier interior design &amp; build company —
              crafting inspiring commercial spaces since 2009.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-body font-semibold text-white text-sm uppercase tracking-widest mb-5">
              Quick Links
            </h4>
            <div className="flex flex-col gap-2">
              {[
                { label: "Home", id: "hero" },
                { label: "Services", id: "services" },
                { label: "Industries", id: "industries" },
                { label: "About", id: "about" },
                { label: "Contact", id: "contact" },
              ].map((l) => (
                <button
                  type="button"
                  key={l.id}
                  onClick={() => scrollTo(l.id)}
                  className="text-left font-body text-sm transition-colors hover:text-green-400"
                  style={{ color: "oklch(0.52 0.04 290)" }}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body font-semibold text-white text-sm uppercase tracking-widest mb-5">
              Get in Touch
            </h4>
            <div
              className="flex flex-col gap-3 text-sm font-body"
              style={{ color: "oklch(0.52 0.04 290)" }}
            >
              <div className="flex items-center gap-2">
                <Phone
                  size={14}
                  className="flex-shrink-0"
                  style={{ color: "oklch(0.65 0.18 145)" }}
                />
                +91 98765 43210
              </div>
              <div className="flex items-center gap-2">
                <Mail
                  size={14}
                  className="flex-shrink-0"
                  style={{ color: "oklch(0.65 0.18 145)" }}
                />
                info@shubharambhinfra.com
              </div>
              <div className="flex items-start gap-2">
                <MapPin
                  size={14}
                  className="flex-shrink-0 mt-0.5"
                  style={{ color: "oklch(0.65 0.18 145)" }}
                />
                Hyderabad, Telangana &amp; across South India
              </div>
            </div>
          </div>
        </div>

        <div
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-3 text-xs font-body"
          style={{
            borderTop: "1px solid oklch(0.16 0.06 290)",
            color: "oklch(0.40 0.04 290)",
          }}
        >
          <span>
            &copy; {year} Shubharambh Infra and Interiors. All rights reserved.
          </span>
          <a
            href={caffeineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-green-400"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}

// --------------- MAIN ---------------
export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Industries />
        <StatsStrip />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
