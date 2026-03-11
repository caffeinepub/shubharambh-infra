import { Button } from "@/components/ui/button";
import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const SERVICE_LINKS = [
  { label: "Acoustics", href: "/acoustics" },
  { label: "Ceilings", href: "/ceilings" },
  { label: "Floorings", href: "/floorings" },
  { label: "Wall Panels", href: "/wall-panels" },
  { label: "Partitions", href: "/partitions" },
  { label: "Lightings", href: "/lighting" },
  { label: "Wood Works", href: "/wood-works" },
];

interface SharedNavbarProps {
  scrollMode?: boolean;
}

export default function SharedNavbar({ scrollMode = true }: SharedNavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = [
    { label: "Home", id: "hero", ocid: "nav.home_link" },
    { label: "Industries", id: "industries", ocid: "nav.industries_link" },
    { label: "About", id: "about", ocid: "nav.about_link" },
    { label: "Contact", id: "contact", ocid: "nav.contact_link" },
  ];

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    if (scrollMode) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = `/#${id}`;
    }
  };

  const handleLogoClick = () => {
    if (scrollMode) {
      document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = "/";
    }
  };

  const handleQuoteClick = () => {
    if (scrollMode) {
      document
        .getElementById("contact")
        ?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = "/#contact";
    }
  };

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
        <button
          type="button"
          onClick={handleLogoClick}
          className="flex flex-col text-left"
        >
          <span className="font-display font-bold text-lg md:text-xl leading-tight text-white">
            Shubharambh Infra
          </span>
          <span
            className="text-xs font-body tracking-[0.2em] uppercase transition-colors"
            style={{ color: "oklch(0.70 0.18 145)" }}
          >
            and Interiors
          </span>
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.id}
              data-ocid={link.ocid}
              onClick={() => handleNavClick(link.id)}
              className="text-sm font-body font-medium transition-colors text-white/80 hover:text-green-400"
            >
              {link.label}
            </button>
          ))}

          {/* Services Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              data-ocid="nav.services_link"
              onClick={() => setServicesOpen(!servicesOpen)}
              className="flex items-center gap-1 text-sm font-body font-medium transition-colors text-white/80 hover:text-green-400"
            >
              Services
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
              />
            </button>
            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.18 }}
                  className="absolute top-full right-0 mt-2 w-48 rounded-sm shadow-xl overflow-hidden"
                  style={{
                    background: "oklch(0.10 0.06 290 / 0.98)",
                    border: "1px solid oklch(0.20 0.08 290)",
                  }}
                >
                  {SERVICE_LINKS.map((s) => (
                    <a
                      key={s.href}
                      href={s.href}
                      data-ocid={`nav.services.${s.label.toLowerCase().replace(/ /g, "_")}_link`}
                      className="block px-4 py-2.5 text-sm font-body text-white/80 hover:text-green-400 hover:bg-white/5 transition-colors"
                    >
                      {s.label}
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Button
            data-ocid="nav.cta_button"
            onClick={handleQuoteClick}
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
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden"
            style={{ background: "oklch(0.10 0.06 290 / 0.98)" }}
          >
            <div className="flex flex-col px-4 py-4 gap-2">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.id}
                  data-ocid={link.ocid}
                  onClick={() => handleNavClick(link.id)}
                  className="text-left py-2 font-body text-white/80 hover:text-green-400 transition-colors"
                >
                  {link.label}
                </button>
              ))}
              {/* Mobile Services toggle */}
              <button
                type="button"
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className="flex items-center justify-between py-2 font-body text-white/80 hover:text-green-400 transition-colors"
              >
                <span>Services</span>
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence>
                {mobileServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden pl-4 flex flex-col gap-1"
                  >
                    {SERVICE_LINKS.map((s) => (
                      <a
                        key={s.href}
                        href={s.href}
                        className="py-1.5 text-sm font-body text-white/70 hover:text-green-400 transition-colors"
                      >
                        {s.label}
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
              <Button
                onClick={handleQuoteClick}
                className="mt-2 rounded-none font-body font-bold"
                style={{ background: "oklch(0.55 0.18 145)", color: "white" }}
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
