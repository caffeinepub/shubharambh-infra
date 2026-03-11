import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Mail, MapPin, Phone } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import SharedNavbar from "./SharedNavbar";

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

function TiltCard({
  children,
  className,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springConfig = { stiffness: 200, damping: 20 };
  const rotateX = useSpring(
    useTransform(y, [-0.5, 0.5], [8, -8]),
    springConfig,
  );
  const rotateY = useSpring(
    useTransform(x, [-0.5, 0.5], [-8, 8]),
    springConfig,
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      style={{
        ...style,
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        transformPerspective: 1000,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface Offering {
  title: string;
  desc: string;
}

interface Stat {
  value: string;
  label: string;
}

interface ServicePageLayoutProps {
  heroImage: string;
  heroTitle: string;
  tagline: string;
  overviewHeading: string;
  overviewBody: string[];
  overviewBullets: string[];
  offerings: Offering[];
  stats: Stat[];
}

function ServiceFooter() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  const navLinks = [
    { label: "Home", id: "hero" },
    { label: "Services", id: "services" },
    { label: "Industries", id: "industries" },
    { label: "About", id: "about" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <footer
      style={{ background: "oklch(0.06 0.04 290)" }}
      className="pt-14 pb-8"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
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

          <div>
            <h4 className="font-body font-semibold text-white text-sm uppercase tracking-widest mb-5">
              Quick Links
            </h4>
            <div className="flex flex-col gap-2">
              {navLinks.map((l) => (
                <a
                  key={l.id}
                  href={`/#${l.id}`}
                  className="text-left font-body text-sm transition-colors hover:text-green-400"
                  style={{ color: "oklch(0.52 0.04 290)" }}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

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

const EASE = [0.22, 1, 0.36, 1] as const;

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.09, ease: EASE },
  }),
};

const statVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, delay: i * 0.12, ease: EASE },
  }),
};

export default function ServicePageLayout({
  heroImage,
  heroTitle,
  tagline,
  overviewHeading,
  overviewBody,
  overviewBullets,
  offerings,
  stats,
}: ServicePageLayoutProps) {
  return (
    <div
      className="min-h-screen"
      style={{ background: "oklch(0.97 0.012 290)" }}
    >
      <SharedNavbar scrollMode={false} />

      {/* Hero with 3D floating shapes */}
      <section
        className="relative flex items-center justify-center min-h-[520px] md:min-h-[600px] overflow-hidden"
        style={{ paddingTop: "80px" }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${heroImage}')` }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.08 0.08 290 / 0.90), oklch(0.08 0.04 290 / 0.75))",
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

        {/* 3D Floating geometric shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute animate-float3d"
            style={{
              top: "15%",
              left: "8%",
              width: 60,
              height: 60,
              border: "2px solid oklch(0.55 0.18 145 / 0.35)",
              background: "oklch(0.55 0.18 145 / 0.05)",
              transform: "perspective(600px) rotateX(20deg) rotateY(30deg)",
            }}
          />
          <div
            className="absolute animate-float3d-reverse"
            style={{
              top: "60%",
              left: "5%",
              width: 40,
              height: 40,
              border: "2px solid oklch(0.45 0.14 290 / 0.4)",
              background: "oklch(0.45 0.14 290 / 0.06)",
              borderRadius: "50%",
              animationDelay: "2s",
            }}
          />
          <div
            className="absolute animate-float3d"
            style={{
              top: "20%",
              right: "8%",
              width: 50,
              height: 50,
              border: "2px solid oklch(0.60 0.18 145 / 0.3)",
              background: "oklch(0.60 0.18 145 / 0.05)",
              transform: "perspective(600px) rotateX(-15deg) rotateY(20deg)",
              animationDelay: "1.5s",
            }}
          />
          <div
            className="absolute animate-spin3d"
            style={{
              top: "55%",
              right: "6%",
              width: 30,
              height: 30,
              border: "1.5px solid oklch(0.50 0.18 145 / 0.4)",
              background: "transparent",
              animationDuration: "25s",
            }}
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 backdrop-blur-sm rounded-none px-4 py-1.5 mb-6"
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
              Shubharambh Infra and Interiors
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 36, rotateX: 15 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformPerspective: 800 }}
            className="font-display text-4xl md:text-6xl font-bold text-white leading-tight mb-4"
          >
            {heroTitle}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.38,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-body text-white/75 text-lg md:text-xl max-w-2xl mx-auto mb-8"
          >
            {tagline}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.52 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button
                data-ocid="hero.primary_button"
                onClick={() => {
                  window.location.href = "/#contact";
                }}
                size="lg"
                className="font-body font-bold rounded-none px-8 h-12 text-base text-white"
                style={{ background: "oklch(0.55 0.18 145)" }}
              >
                Get a Free Quote <ArrowRight size={18} className="ml-2" />
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button
                data-ocid="hero.secondary_button"
                onClick={() => {
                  window.location.href = "/";
                }}
                size="lg"
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10 font-body font-semibold rounded-none px-8 h-12 text-base backdrop-blur-sm"
              >
                Back to Home
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Overview */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            <FadeIn>
              <span
                className="text-xs font-body tracking-[0.25em] uppercase font-semibold block mb-3"
                style={{ color: "oklch(0.45 0.18 145)" }}
              >
                Overview
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-stone-900 mb-6">
                {overviewHeading}
              </h2>
              {overviewBody.map((para, i) => (
                <p
                  key={String(i)}
                  className="font-body text-stone-600 leading-relaxed mb-4"
                >
                  {para}
                </p>
              ))}
            </FadeIn>
            <FadeIn delay={0.15}>
              <div className="space-y-3 pt-12">
                {overviewBullets.map((point, i) => (
                  <motion.div
                    key={point}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.45,
                      delay: i * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex items-start gap-3"
                  >
                    <ChevronRight
                      size={18}
                      className="flex-shrink-0 mt-0.5"
                      style={{ color: "oklch(0.50 0.18 145)" }}
                    />
                    <span className="font-body text-stone-700">{point}</span>
                  </motion.div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Offerings with 3D tilt cards */}
      <section
        className="section-padding"
        style={{ background: "oklch(0.97 0.012 290)" }}
      >
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-12">
            <span
              className="text-xs font-body tracking-[0.25em] uppercase font-semibold"
              style={{ color: "oklch(0.45 0.18 145)" }}
            >
              What We Offer
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-stone-900 mt-3">
              Our Offerings
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {offerings.map((offering, i) => (
              <motion.div
                key={offering.title}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                data-ocid={`offerings.item.${i + 1}`}
              >
                <TiltCard
                  className="group relative bg-white border border-stone-200 p-6 h-full flex flex-col cursor-default"
                  style={{ willChange: "transform" }}
                >
                  <div
                    className="absolute top-0 left-0 right-0 h-0.5 group-hover:h-1 transition-all duration-300"
                    style={{
                      background:
                        i % 2 === 0
                          ? "oklch(0.45 0.18 290)"
                          : "oklch(0.55 0.18 145)",
                    }}
                  />
                  <div
                    className="w-8 h-8 flex-shrink-0 mb-4 font-display font-bold text-xl flex items-center justify-center"
                    style={{
                      color:
                        i % 2 === 0
                          ? "oklch(0.45 0.18 290)"
                          : "oklch(0.50 0.18 145)",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="font-display font-semibold text-lg text-stone-900 mb-2">
                    {offering.title}
                  </h3>
                  <p className="font-body text-sm text-stone-500 leading-relaxed flex-1">
                    {offering.desc}
                  </p>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="py-14" style={{ background: "oklch(0.14 0.09 290)" }}>
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                custom={i}
                variants={statVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                className="text-center"
              >
                <motion.div
                  className="font-display text-3xl md:text-4xl font-bold mb-2"
                  style={{ color: "oklch(0.70 0.18 145)" }}
                >
                  {stat.value}
                </motion.div>
                <div className="font-body text-sm text-white/70 uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 text-center"
        style={{ background: "oklch(0.09 0.06 290)" }}
      >
        <div className="max-w-3xl mx-auto px-4">
          <FadeIn>
            <span
              className="text-xs font-body tracking-[0.25em] uppercase font-semibold block mb-3"
              style={{ color: "oklch(0.65 0.18 145)" }}
            >
              Ready to Transform Your Space?
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-5">
              Get a Free Quote Today
            </h2>
            <p className="font-body text-white/65 text-lg mb-8 leading-relaxed">
              Our team will assess your requirements and deliver a tailored
              solution that fits your vision and budget.
            </p>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Button
                data-ocid="cta.primary_button"
                onClick={() => {
                  window.location.href = "/#contact";
                }}
                size="lg"
                className="font-body font-bold rounded-none px-10 h-12 text-base text-white"
                style={{ background: "oklch(0.55 0.18 145)" }}
              >
                Contact Us Now <ArrowRight size={18} className="ml-2" />
              </Button>
            </motion.div>
          </FadeIn>
        </div>
      </section>

      <ServiceFooter />
    </div>
  );
}
