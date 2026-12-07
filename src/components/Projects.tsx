"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, CheckCircle2, Github, Rotate3d, RotateCcw } from "lucide-react";
import { APNA_GHAR_STAGES, FEATURED_PROJECT } from "@/data/portfolio";
import { EDITORIAL_EASE } from "@/lib/motion";
import { ApnaGharLogo } from "./BrandMarks";
import { useWorldState } from "./three/WorldContext";

const ApnaGharLaptopStage = dynamic(
  () => import("./three/ApnaGharLaptop3D").then((mod) => mod.ApnaGharLaptopStage),
  { ssr: false }
);

interface ProjectsProps {
  desktopScreenshotSrc: string | null;
}

export function Projects({ desktopScreenshotSrc }: ProjectsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [resetSignal, setResetSignal] = useState(0);

  const {
    activeStageIndex,
    setActiveStageIndex,
    setDesktopScreenshotSrc,
  } = useWorldState();

  useEffect(() => {
    setDesktopScreenshotSrc(desktopScreenshotSrc);
  }, [desktopScreenshotSrc, setDesktopScreenshotSrc]);

  const currentStage =
    APNA_GHAR_STAGES[activeStageIndex] ?? APNA_GHAR_STAGES[0];

  const handleJumpToStage = (stageIndex: number) => {
    setActiveStageIndex(stageIndex);
    const section = sectionRef.current;
    if (!section) return;

    const rect = section.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY;
    const travelSpan = Math.max(rect.height - window.innerHeight * 0.85, 1);
    const targetProgress = (stageIndex + 0.35) / APNA_GHAR_STAGES.length;
    const targetY = sectionTop + targetProgress * travelSpan;

    window.scrollTo({
      top: targetY,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const staticFallback = (
    <div className="flex h-full w-full flex-col justify-center bg-obsidian p-6">
      {desktopScreenshotSrc ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/15">
          <Image
            src={desktopScreenshotSrc}
            alt="Apna Ghar web application"
            fill
            loading="lazy"
            sizes="(max-width: 1024px) 100vw, 680px"
            className="object-cover object-top"
          />
        </div>
      ) : (
        <div className="rounded-xl border border-white/10 bg-charcoal p-6">
          <p className="font-mono text-xs text-electric-300">{currentStage.eyebrow}</p>
          <h3 className="mt-2 font-display text-2xl font-bold text-surface-light">
            {currentStage.title}
          </h3>
          <p className="mt-2 text-sm text-navy-300">{currentStage.summary}</p>
        </div>
      )}
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-heading"
      className="relative min-h-[340vh]"
    >
      <div className="section-divider" aria-hidden="true" />

      {/* Single Persistent Sticky Viewport Stage */}
      <div className="sticky top-0 flex min-h-[100dvh] items-center pt-16 pb-6 sm:pt-20 sm:pb-8">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Compact Identity Header Above the Frame */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold-500/45 bg-charcoal shadow-gold-glow">
                <ApnaGharLogo className="h-6 w-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-gold-500">03</span>
                  <h2
                    id="projects-heading"
                    className="font-display text-xl font-extrabold tracking-tight text-surface-light sm:text-2xl"
                  >
                    {FEATURED_PROJECT.name}
                  </h2>
                  <span className="rounded-full border border-gold-500/50 bg-gold-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-gold-300">
                    {FEATURED_PROJECT.tagline}
                  </span>
                </div>
                <p className="text-[11px] text-navy-300 sm:text-xs">
                  <span lang="hi">{FEATURED_PROJECT.hindiTagline}</span> &bull;{" "}
                  {FEATURED_PROJECT.category}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={FEATURED_PROJECT.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-full bg-gold-500 px-4 py-2 text-xs font-bold text-obsidian shadow-gold-glow transition hover:bg-gold-400"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href={FEATURED_PROJECT.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-charcoal/85 px-4 py-2 text-xs font-semibold text-surface-light transition hover:border-electric-500"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Main Grid: Bounded Single 3D Laptop Frame | Synchronized 6-Stage Narrative Panel */}
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-7">
            {/* Bounded Single 3D Laptop Card (Zero Overflow, Zero Floating Clutter Over Screen) */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-charcoal/80 shadow-cinematic backdrop-blur-md">
                {/* Clean Top Toolbar Outside 3D Screen */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-obsidian/90 px-4 py-2.5">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-navy-300">
                    <Rotate3d className="h-3.5 w-3.5 text-electric-400" />
                    <span>Drag 3D laptop &bull; Scroll to advance</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[11px] font-semibold text-gold-400">
                      {currentStage.label} (0{currentStage.stage}/06)
                    </span>
                    <button
                      type="button"
                      onClick={() => setResetSignal((n) => n + 1)}
                      className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-charcoal px-2.5 py-1 font-mono text-[10px] text-navy-300 transition hover:border-gold-500 hover:text-gold-400"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Reset</span>
                    </button>
                  </div>
                </div>

                {/* Pure Unobstructed 3D Laptop Screen Viewport */}
                <div className="relative h-[260px] w-full bg-gradient-to-b from-obsidian via-charcoal/95 to-obsidian sm:h-[340px] lg:h-[min(430px,calc(100dvh-230px))]">
                  <ApnaGharLaptopStage
                    desktopScreenshotSrc={desktopScreenshotSrc}
                    resetSignal={resetSignal}
                    fallback={staticFallback}
                  />
                </div>
              </div>
            </div>

            {/* Right Synchronized 6-Stage Presentation Card */}
            <div className="lg:col-span-5">
              {/* Stage Stepper */}
              <div
                role="group"
                aria-label="Apna Ghar presentation stages"
                className="mb-3 grid grid-cols-6 gap-1.5"
              >
                {APNA_GHAR_STAGES.map((stage, idx) => {
                  const isActive = idx === activeStageIndex;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => handleJumpToStage(idx)}
                      aria-pressed={isActive}
                      className={`rounded-xl border px-2 py-1.5 font-mono text-[11px] font-bold transition ${
                        isActive
                          ? "border-gold-500 bg-gold-500 text-obsidian shadow-gold-glow"
                          : "border-white/10 bg-charcoal/80 text-navy-300 hover:border-electric-500/50 hover:text-surface-light"
                      }`}
                    >
                      0{stage.stage}
                    </button>
                  );
                })}
              </div>

              <div className="rounded-3xl border border-white/15 bg-charcoal/90 p-5 shadow-cinematic backdrop-blur-xl sm:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStage.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-electric-300">
                        {currentStage.eyebrow}
                      </span>
                      <span className="rounded-full bg-surface-light px-2.5 py-0.5 font-mono text-[10px] font-bold text-obsidian">
                        {currentStage.accentBadge}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-lg font-bold text-surface-light sm:text-xl">
                      {currentStage.title}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-navy-300 sm:text-sm">
                      {currentStage.summary}
                    </p>

                    <ul className="mt-3.5 space-y-2 border-t border-white/10 pt-3.5">
                      {currentStage.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-xs leading-relaxed text-surface-light/95"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-500" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-4 border-t border-white/10 pt-3.5">
                  <div className="flex flex-wrap gap-1.5">
                    {FEATURED_PROJECT.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-obsidian/90 px-2 py-0.5 font-mono text-[10px] text-navy-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
