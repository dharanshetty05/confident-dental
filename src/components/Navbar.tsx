
"use client";

import {
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import {
  ArrowUpRight,
  Menu,
  Smile,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { name: "Home", link: "#home" },
  { name: "Treatments", link: "#treatments" },
  { name: "Why Choose Us", link: "#why-choose-us" },
  { name: "Our Doctors", link: "#doctors" },
  { name: "Patient Stories", link: "#patient-stories" },
  { name: "Locations", link: "#locations" },
] as const;

const BRAND_NAME = "Confident Dental Care";
const CTA_LABEL = "Book an Appointment";
const CTA_LINK = "#contact";

const SCROLL_THRESHOLD = 40;

const ease = [0.22, 1, 0.36, 1] as const;

/* -------------------------------------------------------------------------- */
/*                              Main Navigation                               */
/* -------------------------------------------------------------------------- */

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > SCROLL_THRESHOLD);
  });

  // Close mobile navigation when returning to desktop.
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1280px)");

    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsMobileMenuOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  // Support Escape key.
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  const transition = prefersReducedMotion
    ? { duration: 0 }
    : {
        type: "spring" as const,
        stiffness: 220,
        damping: 32,
        mass: 0.6,
      };

  return (
    <header className="fixed inset-x-0 top-0 z-50 pointer-events-none">
      <motion.div
        animate={{
          width: scrolled
            ? "94%"
            : "calc(100% - 2rem)",
          marginTop: scrolled ? 10 : 16,
        }}
        transition={transition}
        className={cn(
          "pointer-events-auto relative mx-auto",
          "max-w-[1440px]"
        )}
      >
        {/* Desktop navigation */}
        <DesktopNavbar
          scrolled={scrolled}
          transition={transition}
        />

        {/* Mobile and tablet navigation */}
        <MobileNavbar
          scrolled={scrolled}
          isOpen={isMobileMenuOpen}
          onToggle={() => setIsMobileMenuOpen((prev) => !prev)}
          onClose={closeMobileMenu}
          reducedMotion={Boolean(prefersReducedMotion)}
        />
      </motion.div>
    </header>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Desktop Navbar                                */
/* -------------------------------------------------------------------------- */

function DesktopNavbar({
  scrolled,
  transition,
}: {
  scrolled: boolean;
  transition: object;
}) {
  return (
    <motion.div
      animate={{
        paddingLeft: scrolled ? 22 : 26,
        paddingRight: scrolled ? 22 : 26,
        paddingTop: scrolled ? 9 : 11,
        paddingBottom: scrolled ? 9 : 11,
        backgroundColor: scrolled
          ? "rgba(255,255,255,0.96)"
          : "rgba(255,255,255,0.84)",
        borderColor: scrolled
          ? "rgba(203,216,232,0.8)"
          : "rgba(255,255,255,0.7)",
        boxShadow: scrolled
          ? "0 8px 32px rgba(23,43,70,0.09)"
          : "0 4px 24px rgba(23,43,70,0.04)",
      }}
      transition={transition}
      className={cn(
        "hidden xl:flex items-center justify-between",
        "rounded-full border",
        "backdrop-blur-xl",
        "will-change-[background-color,padding]"
      )}
    >
      <Logo />

      <DesktopNavLinks />

      <NavbarCta href={CTA_LINK} className="px-6 py-3">
        {CTA_LABEL}
      </NavbarCta>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*                             Desktop Nav Links                               */
/* -------------------------------------------------------------------------- */

function DesktopNavLinks() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <nav
      aria-label="Primary navigation"
      className="flex items-center"
    >
      <ul
        onMouseLeave={() => setHoveredIndex(null)}
        className="flex items-center gap-0.5"
      >
        {NAV_ITEMS.map((item, index) => (
          <li key={item.name} className="relative">
            <a
              href={item.link}
              onMouseEnter={() => setHoveredIndex(index)}
              className={cn(
                "relative z-10 block rounded-full",
                "px-3 py-2.5 2xl:px-3.5",
                "text-[12px] 2xl:text-[13px]",
                "font-medium tracking-[-0.01em]",
                "text-[#34465F]",
                "transition-colors duration-200",
                "hover:text-[#2864C8]",
                "focus-visible:outline-none",
                "focus-visible:ring-2",
                "focus-visible:ring-[#2864C8]",
                "focus-visible:ring-offset-2"
              )}
            >
              {hoveredIndex === index && (
                <motion.span
                  layoutId="dental-nav-hover"
                  className="absolute inset-0 -z-10 rounded-full bg-[#2864C8]/[0.07]"
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                />
              )}

              {item.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* -------------------------------------------------------------------------- */
/*                               Mobile Navbar                                */
/* -------------------------------------------------------------------------- */

function MobileNavbar({
  scrolled,
  isOpen,
  onToggle,
  onClose,
  reducedMotion,
}: {
  scrolled: boolean;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  reducedMotion: boolean;
}) {
  return (
    <motion.div
      animate={{
        paddingLeft: 16,
        paddingRight: 16,
        paddingTop: 11,
        paddingBottom: 11,
        borderRadius: isOpen ? 24 : 999,
        backgroundColor: scrolled || isOpen
          ? "rgba(255,255,255,0.97)"
          : "rgba(255,255,255,0.88)",
        borderColor: scrolled || isOpen
          ? "rgba(203,216,232,0.8)"
          : "rgba(255,255,255,0.7)",
        boxShadow: scrolled || isOpen
          ? "0 8px 32px rgba(23,43,70,0.09)"
          : "0 4px 24px rgba(23,43,70,0.04)",
      }}
      transition={
        reducedMotion ? { duration: 0 } : {
          type: "spring",
          stiffness: 220,
          damping: 32,
        }
      }
      className={cn(
        "flex xl:hidden flex-col",
        "border backdrop-blur-xl"
      )}
    >
      {/* Mobile top bar */}
      <div className="flex items-center justify-between">
        <Logo />

        <button
          type="button"
          onClick={onToggle}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="dental-mobile-menu"
          className={cn(
            "flex h-10 w-10 items-center justify-center",
            "rounded-full text-[#233B59]",
            "transition-colors hover:bg-[#2864C8]/10",
            "focus-visible:outline-none",
            "focus-visible:ring-2 focus-visible:ring-[#2864C8]"
          )}
        >
          {isOpen ? (
            <X size={22} strokeWidth={1.8} />
          ) : (
            <Menu size={22} strokeWidth={1.8} />
          )}
        </button>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.nav
            id="dental-mobile-menu"
            aria-label="Mobile navigation"
            initial={{
              opacity: 0,
              height: 0,
              marginTop: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
              marginTop: 14,
            }}
            exit={{
              opacity: 0,
              height: 0,
              marginTop: 0,
            }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.25, ease }
            }
            className="flex w-full flex-col gap-1 overflow-hidden"
          >
            <div className="h-px bg-[#CBD8E8]/70 mb-2" />

            {NAV_ITEMS.map((item) => (
              <a
                key={item.name}
                href={item.link}
                onClick={onClose}
                className={cn(
                  "w-full rounded-xl px-4 py-3",
                  "text-[14px] font-medium",
                  "text-[#34465F]",
                  "transition-colors hover:bg-[#2864C8]/[0.07]",
                  "hover:text-[#2864C8]",
                  "focus-visible:outline-none",
                  "focus-visible:ring-2 focus-visible:ring-[#2864C8]"
                )}
              >
                {item.name}
              </a>
            ))}

            <NavbarCta
              href={CTA_LINK}
              onClick={onClose}
              className="mt-3 w-full py-3.5"
            >
              {CTA_LABEL}
            </NavbarCta>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Brand Logo                                  */
/* -------------------------------------------------------------------------- */

function Logo() {
  return (
    <a
      href="#home"
      aria-label={`${BRAND_NAME} home`}
      className={cn(
        "relative z-10 flex shrink-0 items-center gap-2.5",
        "rounded-full",
        "text-[#172B46]",
        "focus-visible:outline-none",
        "focus-visible:ring-2 focus-visible:ring-[#2864C8]",
        "focus-visible:ring-offset-2"
      )}
    >
      <span
        className={cn(
          "flex h-10 w-10 items-center justify-center",
          "rounded-xl",
          "bg-[#2864C8]",
          "text-white",
          "shadow-[0_4px_12px_rgba(40,100,200,0.18)]"
        )}
      >
        <Smile size={23} strokeWidth={1.9} />
      </span>

      <span className="flex flex-col leading-none">
        <span className="text-[15px] sm:text-[16px] font-bold tracking-[-0.045em]">
          Confident
        </span>
        <span className="mt-1 text-[10px] sm:text-[11px] font-medium tracking-[0.035em] text-[#64748B]">
          DENTAL CARE
        </span>
      </span>
    </a>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Navbar CTA                                  */
/* -------------------------------------------------------------------------- */

function NavbarCta({
  href,
  children,
  className,
  onClick,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        "group relative z-10 inline-flex shrink-0",
        "min-h-[44px] items-center justify-center gap-2",
        "rounded-full",
        "bg-[#2864C8] px-5 py-2.5",
        "text-[13px] font-semibold tracking-[-0.01em]",
        "text-white",
        "shadow-[0_5px_16px_rgba(40,100,200,0.20)]",
        "transition-all duration-300",
        "hover:-translate-y-0.5 hover:bg-[#1D52AD]",
        "hover:shadow-[0_8px_22px_rgba(40,100,200,0.26)]",
        "focus-visible:outline-none",
        "focus-visible:ring-2 focus-visible:ring-[#2864C8]",
        "focus-visible:ring-offset-2",
        "motion-reduce:transition-none",
        "motion-reduce:hover:translate-y-0",
        className
      )}
    >
      {children}

      <ArrowUpRight
        size={16}
        strokeWidth={1.9}
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  );
}
