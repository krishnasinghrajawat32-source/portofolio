"use client";

import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { APPROACH_PRINCIPLES } from "@/data/portfolio";
import {
  VIEWPORT_CONFIG,
  staggerContainerVariants,
  staggerItemVariants,
} from "@/lib/motion";
import { SectionHeader } from "./SectionHeader";

export function Approach() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="relative py-24 sm:py-32"
    >
      <div className="section-divider mb-20 sm:mb-28" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Content Column */}
          <div className="lg:col-span-8">
            <SectionHeader
              index="05"
              eyebrow="Development Approach"
              title="Engineering Principles &"
              highlight="Mindset."
              headingId="approach-heading"
              description="Practical software discipline grounded in problem solving, modular architecture, and continuous learning."
            />

            <motion.div
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="mt-10 space-y-3"
            >
              {APPROACH_PRINCIPLES.map((item) => (
                <motion.div
                  key={item.index}
                  variants={staggerItemVariants}
                  className="group grid gap-2 rounded-2xl border border-white/10 bg-charcoal/80 p-5 backdrop-blur-md transition-all hover:border-electric-500/50 hover:bg-navy-800/80 sm:grid-cols-12 sm:items-center sm:gap-5 sm:p-6"
                >
                  <div className="flex items-center gap-3 sm:col-span-5">
                    <span className="font-mono text-xs font-bold text-gold-500">
                      {item.index}
                    </span>
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-electric-400" />
                    <h3 className="font-display text-base font-bold text-surface-light transition-colors group-hover:text-gold-400">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-navy-300 sm:col-span-7">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right space allows the Approach 3D geometric lattice at x = +2.35 to breathe */}
          <div className="hidden lg:col-span-4 lg:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
