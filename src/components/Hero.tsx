"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { EDITORIAL_EASE } from "@/lib/motion";
import { useWorldState } from "./three/WorldContext";

interface HeroProps {
  portraitSrc: string | null;
  resumeHref: string | null;
}

export function Hero({ portraitSrc, resumeHref }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { effectivePaused } = useWorldState();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 52]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  const tiltXRaw = useMotionValue(0);
  const tiltYRaw = useMotionValue(0);
  const tiltX = useSpring(tiltXRaw, { stiffness: 180, damping: 24 });
  const tiltY = useSpring(tiltYRaw, { stiffness: 180, damping: 24 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || effectivePaused) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    tiltYRaw.set(px * 11);
    tiltXRaw.set(-py * 11);
  };

  const handlePointerLeave = () => {
    tiltXRaw.set(0);
    tiltYRaw.set(0);
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[100dvh] items-center pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Identity Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-electric-500/35 bg-charcoal/85 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-gold-500 shadow-gold-glow" aria-hidden="true" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-gold-400 sm:text-xs">
                {PERSONAL_INFO.heroTagline}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EDITORIAL_EASE }}
              className="font-display text-4xl font-extrabold uppercase tracking-tight text-surface-light sm:text-6xl lg:text-[4.2rem] lg:leading-[1.02]"
            >
              <span>{PERSONAL_INFO.firstName} </span>
              <span className="text-gold-500">{PERSONAL_INFO.lastName}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: EDITORIAL_EASE }}
              className="mt-4 font-display text-lg font-semibold text-electric-300 sm:text-xl"
            >
              {PERSONAL_INFO.title}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: EDITORIAL_EASE }}
              className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-navy-300"
            >
              <span>{PERSONAL_INFO.degree}</span>
              <span className="text-gold-500" aria-hidden="true">
                &bull;
              </span>
              <span className="font-medium text-surface-light">{PERSONAL_INFO.university}</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: EDITORIAL_EASE }}
              className="mt-6 max-w-xl text-sm leading-relaxed text-navy-300 sm:text-base"
            >
              {PERSONAL_INFO.summary}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: EDITORIAL_EASE }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-bold text-obsidian shadow-gold-glow transition hover:bg-gold-400"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-charcoal/80 px-6 py-3 text-sm font-semibold text-surface-light backdrop-blur-md transition hover:border-electric-500 hover:bg-navy-800"
              >
                <span>Contact Me</span>
              </a>

              {resumeHref ? (
                <a
                  href={resumeHref}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-gold-500/45 bg-gold-500/10 px-5 py-3 text-sm font-semibold text-gold-300 transition hover:border-gold-400 hover:bg-gold-500/20"
                >
                  <Download className="h-4 w-4" />
                  <span>Resume</span>
                </a>
              ) : null}
            </motion.div>

            {/* Social & Contact Row */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34, ease: EDITORIAL_EASE }}
              className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/10 pt-6 text-xs text-navy-300 sm:text-sm"
            >
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium transition hover:text-gold-400"
              >
                <Github className="h-4 w-4 text-gold-500" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium transition hover:text-electric-300"
              >
                <Linkedin className="h-4 w-4 text-electric-400" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-2 font-medium transition hover:text-gold-400"
              >
                <Mail className="h-4 w-4 text-gold-500" />
                <span className="truncate">{PERSONAL_INFO.email}</span>
              </a>
              <a
                href={PERSONAL_INFO.phoneHref}
                className="inline-flex items-center gap-2 font-medium transition hover:text-electric-300"
              >
                <Phone className="h-4 w-4 text-electric-400" />
                <span>{PERSONAL_INFO.phone}</span>
              </a>
            </motion.div>
          </div>

          {/* Right Portrait Integrated into Live 3D Composition */}
          <motion.div
            style={{ y: effectivePaused ? 0 : portraitY }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.14, ease: EDITORIAL_EASE }}
            className="lg:col-span-6"
          >
            <div
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              className="relative mx-auto flex min-h-[380px] max-w-[440px] items-center justify-center sm:min-h-[450px]"
              style={{ perspective: "1100px" }}
            >
              <motion.div
                style={{
                  rotateX: effectivePaused ? 0 : tiltX,
                  rotateY: effectivePaused ? 0 : tiltY,
                  transformStyle: "preserve-3d",
                }}
                className="relative w-[275px] sm:w-[325px]"
              >
                {/* Electric-blue back rim layer */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-[26px] bg-gradient-to-tr from-electric-500/30 via-transparent to-gold-500/35 blur-md"
                  style={{ transform: "translateZ(-22px)" }}
                />

                {/* Gold chamfer frame offset */}
                <div
                  aria-hidden="true"
                  className="absolute -bottom-3 -right-3 left-3 top-3 rounded-3xl border border-gold-500/55"
                  style={{ transform: "translateZ(-12px)" }}
                />

                {/* Glassmorphic Hero Portrait Card */}
                <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-charcoal/85 p-2.5 shadow-cinematic backdrop-blur-md">
                  <div className="mb-2 flex items-center justify-between px-2 pt-0.5">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-navy-300">
                      Identity &bull; 3D World
                    </span>
                    <span className="font-mono text-[10px] font-bold text-gold-400">
                      Backend Focused
                    </span>
                  </div>

                  {portraitSrc ? (
                    <div className="relative aspect-[690/616] w-full overflow-hidden rounded-2xl bg-navy-800">
                      <Image
                        src={portraitSrc}
                        alt={`${PERSONAL_INFO.fullName} — ${PERSONAL_INFO.title}`}
                        fill
                        priority
                        fetchPriority="high"
                        sizes="(max-width: 640px) 275px, 325px"
                        className="object-cover object-top"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[690/616] w-full flex-col items-center justify-center rounded-2xl bg-navy-800 p-6 text-center">
                      <span className="font-display text-3xl font-bold text-gold-500">
                        KS
                      </span>
                    </div>
                  )}

                  {/* Warm Off-White Contrast Footer Strip */}
                  <div className="mt-2.5 flex items-center justify-between rounded-xl bg-surface-light px-3.5 py-2.5 text-obsidian">
                    <div>
                      <p className="text-xs font-extrabold">{PERSONAL_INFO.fullName}</p>
                      <p className="font-mono text-[10px] font-semibold text-navy-800">
                        Node.js &bull; NestJS &bull; Next.js
                      </p>
                    </div>
                    <span className="rounded-full bg-obsidian px-2.5 py-1 font-mono text-[10px] font-bold text-gold-400">
                      Apna Ghar
                    </span>
                  </div>
                </div>

                {/* Floating Depth Pill — Top Left */}
                <motion.div
                  style={{
                    y: effectivePaused ? 0 : badgeY,
                    transform: "translateZ(26px)",
                  }}
                  className="pointer-events-none absolute -left-8 top-12 hidden rounded-xl border border-electric-500/45 bg-obsidian/90 px-3.5 py-2 shadow-blue-glow backdrop-blur-md sm:block"
                >
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-electric-300">
                    Primary Focus
                  </p>
                  <p className="text-xs font-semibold text-surface-light">
                    Backend &amp; APIs
                  </p>
                </motion.div>

                {/* Floating Depth Pill — Bottom Right */}
                <motion.div
                  style={{
                    y: effectivePaused ? 0 : badgeY,
                    transform: "translateZ(28px)",
                  }}
                  className="pointer-events-none absolute -right-6 bottom-16 hidden rounded-xl border border-gold-500/55 bg-obsidian/90 px-3.5 py-2 shadow-gold-glow backdrop-blur-md sm:block"
                >
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-gold-400">
                    Amity University
                  </p>
                  <p className="text-xs font-semibold text-surface-light">B.Tech — IT</p>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-10 flex justify-center lg:mt-14"
        >
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="group inline-flex flex-col items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-navy-300 transition hover:text-gold-400"
          >
            <span>Enter 3D World</span>
            <motion.span
              animate={effectivePaused ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-charcoal/80 transition group-hover:border-gold-500"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
