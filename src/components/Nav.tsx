import { useState, useEffect, useCallback } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "../lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Tech", href: "#tech" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function LogoTile({ size = 42 }: { size?: 42 | 32 }) {
  const [imgError, setImgError] = useState(false);
  const sizeClass = size === 32 ? "w-8 h-8 text-sm" : "w-[42px] h-[42px] text-lg";

  return (
    <span
      className={cn(
        "relative bg-mustard border-[3px] border-ink rounded-[10px] flex items-center justify-center font-display font-[800] text-ink shadow-hard-sm overflow-hidden shrink-0 memphis-card",
        sizeClass
      )}
    >
      {imgError ? (
        "S"
      ) : (
        <img
          src="/assets/profile.jpg"
          alt="Shubham Shrivastav"
          width={size}
          height={size}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-top rounded-[7px]"
        />
      )}
    </span>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Track active section via IntersectionObserver */
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNav = useCallback(
    (href: string) => {
      setOpen(false);
      const el = document.querySelector(href);
      el?.scrollIntoView({ behavior: "smooth" });
    },
    []
  );

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-cream/95 backdrop-blur-none border-b-[3px] border-ink shadow-[0_4px_0_#17140d]"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNav("#home");
          }}
          className="flex items-center gap-2.5"
        >
          <LogoTile size={42} />
          <span className="font-display font-bold text-xl text-ink">Shubham.</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNav(link.href);
              }}
              className={cn(
                "px-3 py-1.5 rounded-md text-sm font-medium transition-colors",
                activeSection === link.href.slice(1)
                  ? "bg-ink text-cream"
                  : "text-ink hover:bg-ink/10"
              )}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA + hamburger */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNav("#contact");
            }}
            className="hidden sm:inline-flex items-center px-4 py-2 bg-teal text-cream font-bold text-sm border-[3px] border-ink rounded-full shadow-hard-sm memphis-card"
          >
            Hire me
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden w-10 h-10 flex items-center justify-center border-[3px] border-ink rounded-md bg-cream shadow-hard-sm memphis-card"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-cream border-b-[3px] border-ink">
          <div className="px-4 py-3 space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link.href);
                }}
                className={cn(
                  "block px-3 py-2 rounded-md text-base font-medium",
                  activeSection === link.href.slice(1)
                    ? "bg-ink text-cream"
                    : "text-ink hover:bg-ink/10"
                )}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNav("#contact");
              }}
              className="block mt-2 text-center px-4 py-2 bg-teal text-cream font-bold border-[3px] border-ink rounded-full shadow-hard-sm"
            >
              Hire me
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
