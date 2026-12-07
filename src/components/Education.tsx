"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { GraduationCap, MapPin } from "lucide-react";
import { EDUCATION_ENTRY } from "@/data/portfolio";
import {
  VIEWPORT_CONFIG,
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from "@/lib/motion";
import { SectionHeader } from "./SectionHeader";

export function Education() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 55%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative py-24 sm:py-32"
    >
      <div className="section-divider mb-20 sm:mb-28" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left breathing room frames the 3D Vertical Timeline Spire at x = -2.15 */}
          <div className="hidden lg:col-span-4 lg:block" aria-hidden="true" />

          <div className="lg:col-span-8">
            <SectionHeader
              index="04"
              eyebrow="3D Education Timeline"
              title="Academic"
              highlight="Foundation."
              headingId="education-heading"
              description="Building formal computer science and information technology depth alongside real-world backend product engineering."
            />

            <div ref={timelineRef} className="relative mt-10 pl-8 sm:pl-10">
              {/* Static track */}
              <div
                aria-hidden="true"
                className="absolute bottom-4 left-3 top-2 w-[2px] rounded-full bg-white/15"
              />
              {/* Scroll-driven glowing timeline beam */}
              <motion.div
                aria-hidden="true"
                style={{
                  scaleY: shouldReduceMotion ? 1 : lineScaleY,
                  transformOrigin: "top",
                }}
                className="absolute bottom-4 left-3 top-2 w-[2px] rounded-full bg-gradient-to-b from-gold-500 via-electric-500 to-gold-500/20"
              />

              {/* Degree Header Card */}
              <motion.div
                variants={fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_CONFIG}
                className="relative rounded-3xl border border-white/15 bg-charcoal/85 p-6 shadow-cinematic backdrop-blur-lg sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[28px] top-8 flex h-5 w-5 items-center justify-center rounded-full border-2 border-gold-500 bg-obsidian shadow-gold-glow sm:-left-[36px]"
                >
                  <span className="h-2 w-2 rounded-full bg-gold-500" />
                </span>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/50 bg-gold-500/15 px-3 py-1 font-mono text-xs font-bold text-gold-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold-400" aria-hidden="true" />
                    {EDUCATION_ENTRY.status}
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-xs text-navy-300">
                    <MapPin className="h-3.5 w-3.5 text-electric-400" />
                    {EDUCATION_ENTRY.location}
                  </span>
                </div>

                <div className="mt-5 flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-surface-light text-obsidian shadow-sm">
                    <GraduationCap className="h-6 w-6" />
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-bold text-surface-light sm:text-2xl">
                      {EDUCATION_ENTRY.degree}
                    </h3>
                    <p className="mt-1 text-base font-medium text-electric-300">
                      {EDUCATION_ENTRY.institution}
                    </p>
                  </div>
                </div>

                {/* Animated Milestones */}
                <motion.div
                  variants={staggerContainerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_CONFIG}
                  className="mt-6 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-3"
                >
                  {EDUCATION_ENTRY.milestones.map((item) => (
                    <motion.div
                      key={item.code}
                      variants={staggerItemVariants}
                      className="rounded-2xl border border-white/10 bg-obsidian/80 p-4"
                    >
                      <span className="font-mono text-[11px] font-bold text-gold-400">
                        {item.code}
                      </span>
                      <h4 className="mt-1 font-display text-sm font-bold text-surface-light">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-navy-300">
                        {item.detail}
                      </p>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
