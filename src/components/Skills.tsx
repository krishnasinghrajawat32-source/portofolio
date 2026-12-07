"use client";

import { motion } from "motion/react";
import { SKILL_GROUPS } from "@/data/portfolio";
import {
  VIEWPORT_CONFIG,
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from "@/lib/motion";
import { SkillMark } from "./BrandMarks";
import { SectionHeader } from "./SectionHeader";
import { useWorldState } from "./three/WorldContext";

const ALL_SKILLS = SKILL_GROUPS.flatMap((group) => group.items);

export function Skills() {
  const {
    selectedSkillId,
    setSelectedSkillId,
    setHoveredSkillId,
    effectivePaused,
  } = useWorldState();

  const activeSkill =
    ALL_SKILLS.find((skill) => skill.id === selectedSkillId) ?? ALL_SKILLS[0];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative py-24 sm:py-32"
    >
      <div className="section-divider mb-20 sm:mb-28" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Tech Stack"
          title="Interactive 3D"
          highlight="Skills World."
          headingId="skills-heading"
          description="Select or hover any floating 3D node—or any technology card—to inspect its role and how I use it in real applications."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Interactive 3D Space Anchor + Inspector Readout */}
          <div className="lg:col-span-5">
            {/* Visual breathing room on mobile so 3D constellation sits cleanly above the inspector */}
            <div className="h-[220px] sm:h-[260px] lg:h-[290px]" aria-hidden="true" />

            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="rounded-3xl border border-electric-500/35 bg-charcoal/85 p-6 shadow-cinematic backdrop-blur-lg"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-electric-300">
                  {activeSkill.category}
                </span>
                {activeSkill.badge ? (
                  <span className="rounded-full border border-gold-500/45 bg-gold-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-gold-300">
                    {activeSkill.badge}
                  </span>
                ) : null}
              </div>

              <div className="mt-4 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-obsidian">
                  <SkillMark id={activeSkill.id} className="h-7 w-7" />
                </div>
                <h3 className="font-display text-2xl font-bold text-surface-light">
                  {activeSkill.name}
                </h3>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-surface-light/95">
                {activeSkill.description}
              </p>

              <div className="mt-4 rounded-2xl border border-white/10 bg-obsidian/80 p-4">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-gold-400">
                  How I Use It
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-navy-300">
                  {activeSkill.howIUseIt}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Categorized Interactive Skill Selectors */}
          <div className="space-y-7 lg:col-span-7">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-white/10 bg-charcoal/75 p-5 backdrop-blur-md sm:p-6"
              >
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-surface-light sm:text-lg">
                    {group.category}
                  </h3>
                  <span className="text-xs text-navy-300">{group.subtitle}</span>
                </div>

                <motion.div
                  variants={staggerContainerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_CONFIG}
                  className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {group.items.map((skill) => {
                    const isSelected = skill.id === activeSkill.id;
                    return (
                      <motion.button
                        key={skill.id}
                        type="button"
                        variants={staggerItemVariants}
                        whileHover={effectivePaused ? undefined : { y: -2 }}
                        onClick={() => setSelectedSkillId(skill.id)}
                        onMouseEnter={() => {
                          setHoveredSkillId(skill.id);
                          setSelectedSkillId(skill.id);
                        }}
                        onMouseLeave={() => setHoveredSkillId(null)}
                        aria-pressed={isSelected}
                        className={`group flex items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-all ${
                          isSelected
                            ? "border-gold-500 bg-surface-light text-obsidian shadow-gold-glow"
                            : "border-white/10 bg-obsidian/70 text-surface-light hover:border-electric-500/60 hover:bg-navy-800/80"
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                            isSelected ? "bg-obsidian" : "bg-charcoal"
                          }`}
                        >
                          <SkillMark id={skill.id} className="h-5 w-5" />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate font-display text-sm font-bold">
                            {skill.name}
                          </span>
                          {skill.badge ? (
                            <span
                              className={`block truncate font-mono text-[10px] ${
                                isSelected
                                  ? "font-semibold text-navy-800"
                                  : skill.isLearning
                                  ? "text-electric-300"
                                  : "text-gold-400"
                              }`}
                            >
                              {skill.badge}
                            </span>
                          ) : null}
                        </span>
                      </motion.button>
                    );
                  })}
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
