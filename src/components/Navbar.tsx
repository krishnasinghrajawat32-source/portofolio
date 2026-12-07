"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { Menu, Pause, Play, X } from "lucide-react";
import { NAV_ITEMS, PERSONAL_INFO } from "@/data/portfolio";
import { EDITORIAL_EASE } from "@/lib/motion";
import { useWorldState } from "./three/WorldContext";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const { motionPaused, setMotionPaused } = useWorldState();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const isScrolled = latest > 24;
    setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
  });

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.05, 0.2, 0.45],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-obsidian/85 shadow-cinematic backdrop-blur-lg"
          : "border-b border-transparent bg-obsidian/40 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={() => {
            setActiveId("home");
            setMobileOpen(false);
          }}
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-surface-light"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-gold-500/60 bg-charcoal font-mono text-xs font-bold text-gold-500 shadow-gold-glow transition-transform group-hover:scale-105">
            KS
          </span>
          <span className="font-display text-base tracking-tight">
            <span>{PERSONAL_INFO.firstName}</span>{" "}
            <span className="text-gold-500">{PERSONAL_INFO.lastName}</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1 rounded-full border border-white/10 bg-charcoal/75 p-1 backdrop-blur-md">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => setActiveId(item.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "text-obsidian"
                        : "text-navy-300 hover:text-surface-light"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-nav-indicator"
                        transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                        className="absolute inset-0 -z-10 rounded-full bg-gold-500 shadow-gold-glow"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          {!shouldReduceMotion && (
            <button
              type="button"
              onClick={() => setMotionPaused((prev) => !prev)}
              aria-label={motionPaused ? "Play 3D ambient motion" : "Pause 3D ambient motion"}
              className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-charcoal/80 px-3 py-1.5 font-mono text-[11px] font-medium text-navy-300 transition hover:border-electric-500/60 hover:text-surface-light sm:inline-flex"
            >
              {motionPaused ? (
                <>
                  <Play className="h-3 w-3 text-gold-500" />
                  <span>Play 3D</span>
                </>
              ) : (
                <>
                  <Pause className="h-3 w-3 text-electric-400" />
                  <span>Pause 3D</span>
                </>
              )}
            </button>
          )}

          <a
            href="#contact"
            className="hidden rounded-full bg-surface-light px-4 py-1.5 text-xs font-bold tracking-wide text-obsidian transition hover:bg-gold-500 sm:inline-flex"
          >
            Connect
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-charcoal/80 text-surface-light transition hover:border-gold-500 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="border-b border-white/10 bg-obsidian/95 px-4 pb-5 pt-2 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => {
                        setActiveId(item.id);
                        setMobileOpen(false);
                      }}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? "border border-gold-500/45 bg-gold-500/15 text-gold-400"
                          : "text-navy-300 hover:bg-white/[0.05] hover:text-surface-light"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-gold-500" aria-hidden="true" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
