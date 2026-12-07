"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

export function ScrollProgress() {
  const shouldReduceMotion = useReducedMotion();
  const [supportsNativeTimeline, setSupportsNativeTimeline] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (typeof CSS !== "undefined" && CSS.supports("animation-timeline", "scroll()")) {
      setSupportsNativeTimeline(true);
    }
  }, []);

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-white/[0.06]"
      aria-hidden="true"
    >
      {supportsNativeTimeline ? (
        <div className="native-scroll-progress h-full w-full bg-gradient-to-r from-electric-500 via-gold-500 to-gold-300" />
      ) : (
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-electric-500 via-gold-500 to-gold-300"
          style={{ scaleX }}
        />
      )}
    </div>
  );
}
