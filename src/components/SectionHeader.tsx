"use client";

import { motion } from "motion/react";
import { VIEWPORT_CONFIG, fadeUpVariants } from "@/lib/motion";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  headingId?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  highlight,
  description,
  headingId,
}: SectionHeaderProps) {
  return (
    <motion.div
      variants={fadeUpVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      className="max-w-3xl"
    >
      <div className="mb-4 flex items-center gap-3">
        <span className="font-mono text-xs font-bold tracking-[0.2em] text-gold-500">
          {index}
        </span>
        <span
          className="h-px w-8 bg-gradient-to-r from-gold-500 to-electric-500"
          aria-hidden="true"
        />
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-electric-300">
          {eyebrow}
        </span>
      </div>

      <h2
        id={headingId}
        className="font-display text-3xl font-bold tracking-tight text-surface-light sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
      >
        {title}{" "}
        {highlight ? <span className="text-gold-500">{highlight}</span> : null}
      </h2>

      {description ? (
        <p className="mt-4 text-base leading-relaxed text-navy-300 sm:text-lg">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
