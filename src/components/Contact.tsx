"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Phone } from "lucide-react";
import { CONTACT_INFO, PERSONAL_INFO } from "@/data/portfolio";
import {
  VIEWPORT_CONFIG,
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from "@/lib/motion";
import { SectionHeader } from "./SectionHeader";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-24 sm:py-32"
    >
      <div className="section-divider mb-20 sm:mb-28" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Narrative + Warm Contrast CTA Box */}
          <div className="lg:col-span-6">
            <SectionHeader
              index="06"
              eyebrow="Final Scene &bull; Contact"
              title="LET'S BUILD SOMETHING"
              highlight="AMAZING."
              headingId="contact-heading"
              description={CONTACT_INFO.description}
            />

            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="mt-8 rounded-3xl bg-surface-light p-6 text-obsidian shadow-light-card sm:p-7"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-navy-800">
                Direct Channels
              </p>
              <p className="mt-1 text-sm text-navy-700">
                Prefer email, phone, or GitHub/LinkedIn—every channel below connects directly to me.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="group inline-flex items-center gap-2 rounded-full bg-obsidian px-5 py-2.5 text-sm font-bold text-surface-light transition hover:bg-navy-800"
                >
                  <Mail className="h-4 w-4 text-gold-500" />
                  <span>Send Email</span>
                  <ArrowUpRight className="h-4 w-4 text-gold-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-navy-900/20 bg-white px-5 py-2.5 text-sm font-semibold text-obsidian transition hover:border-gold-600"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-700" />
                      <span className="text-emerald-800">Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-gold-700" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <span className="sr-only" aria-live="polite">
                {copied ? "Email address copied to clipboard." : ""}
              </span>
            </motion.div>
          </div>

          {/* Right 4 Direct Contact Cards */}
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="grid gap-4 sm:grid-cols-2 lg:col-span-6"
          >
            <motion.a
              variants={staggerItemVariants}
              href={`mailto:${PERSONAL_INFO.email}`}
              className="group flex flex-col justify-between rounded-2xl border border-white/15 bg-charcoal/85 p-5 shadow-cinematic backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-gold-500/60"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500 text-obsidian">
                  <Mail className="h-4 w-4" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-navy-300 transition group-hover:text-gold-400" />
              </div>
              <div className="mt-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-navy-300">
                  Email
                </p>
                <p className="mt-1 break-all text-sm font-semibold text-surface-light group-hover:text-gold-400">
                  {PERSONAL_INFO.email}
                </p>
              </div>
            </motion.a>

            <motion.a
              variants={staggerItemVariants}
              href={PERSONAL_INFO.phoneHref}
              className="group flex flex-col justify-between rounded-2xl border border-white/15 bg-charcoal/85 p-5 shadow-cinematic backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-electric-500/60"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-electric-500 text-obsidian">
                  <Phone className="h-4 w-4" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-navy-300 transition group-hover:text-electric-300" />
              </div>
              <div className="mt-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-navy-300">
                  Phone
                </p>
                <p className="mt-1 text-sm font-semibold text-surface-light group-hover:text-electric-300">
                  {PERSONAL_INFO.phone}
                </p>
              </div>
            </motion.a>

            <motion.a
              variants={staggerItemVariants}
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-white/15 bg-charcoal/85 p-5 shadow-cinematic backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-gold-500/60"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold-500/40 bg-obsidian text-gold-400">
                  <Github className="h-4 w-4" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-navy-300 transition group-hover:text-gold-400" />
              </div>
              <div className="mt-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-navy-300">
                  GitHub
                </p>
                <p className="mt-1 truncate text-sm font-semibold text-surface-light group-hover:text-gold-400">
                  {PERSONAL_INFO.githubLabel}
                </p>
              </div>
            </motion.a>

            <motion.a
              variants={staggerItemVariants}
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-white/15 bg-charcoal/85 p-5 shadow-cinematic backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-electric-500/60"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-electric-500/40 bg-obsidian text-electric-400">
                  <Linkedin className="h-4 w-4" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-navy-300 transition group-hover:text-electric-300" />
              </div>
              <div className="mt-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-navy-300">
                  LinkedIn
                </p>
                <p className="mt-1 truncate text-sm font-semibold text-surface-light group-hover:text-electric-300">
                  {PERSONAL_INFO.linkedinLabel}
                </p>
              </div>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
