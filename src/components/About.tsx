"use client";

import { motion } from "motion/react";
import { ABOUT_CONTENT, PERSONAL_INFO } from "@/data/portfolio";
import {
  VIEWPORT_CONFIG,
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from "@/lib/motion";
import { SectionHeader } from "./SectionHeader";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-24 sm:py-32"
    >
      <div className="section-divider mb-20 sm:mb-28" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left space lets the About 3D layered monoliths breathe cleanly */}
          <div className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-32 rounded-2xl border border-white/10 bg-charcoal/55 p-5 backdrop-blur-md">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-electric-300">
                Engineering Focus
              </p>
              <p className="mt-2 font-display text-lg font-bold text-surface-light">
                {PERSONAL_INFO.portfolioTagline}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-navy-300">
                Backend systems, clean REST contracts, and end-to-end product execution.
              </p>
            </div>
          </div>

          {/* Right Editorial & Warm Contrast Statement + Pillars */}
          <div className="lg:col-span-8">
            <SectionHeader
              index="01"
              eyebrow="About Me"
              title="Backend-Focused"
              highlight="Full Stack Craft."
              headingId="about-heading"
            />

            {/* Warm off-white contrast statement card */}
            <motion.blockquote
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="mt-8 rounded-3xl bg-surface-light p-6 text-obsidian shadow-light-card sm:p-8"
            >
              <p className="font-display text-lg font-semibold leading-relaxed sm:text-xl">
                &ldquo;{ABOUT_CONTENT.statement}&rdquo;
              </p>
              <footer className="mt-4 flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-navy-800">
                <span className="h-2 w-2 rounded-full bg-gold-500" aria-hidden="true" />
                <span>
                  {PERSONAL_INFO.fullName} &bull; {PERSONAL_INFO.university}
                </span>
              </footer>
            </motion.blockquote>

            {/* Glassmorphic Pillars Grid */}
            <motion.div
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="mt-6 space-y-3.5"
            >
              {ABOUT_CONTENT.pillars.map((pillar) => (
                <motion.div
                  key={pillar.index}
                  variants={staggerItemVariants}
                  className="group grid gap-2 rounded-2xl border border-white/10 bg-charcoal/80 p-5 backdrop-blur-md transition-all hover:border-gold-500/50 hover:bg-navy-800/80 sm:grid-cols-12 sm:items-baseline sm:gap-5 sm:p-6"
                >
                  <span className="font-mono text-xs font-bold text-gold-500 sm:col-span-2">
                    {pillar.index}
                  </span>
                  <h3 className="font-display text-base font-bold text-surface-light transition-colors group-hover:text-gold-400 sm:col-span-4 sm:text-lg">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-navy-300 sm:col-span-6">
                    {pillar.detail}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
