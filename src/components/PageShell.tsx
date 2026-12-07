"use client";

import { useRef, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { MotionConfig } from "motion/react";
import { WorldProvider } from "./three/WorldContext";

const WorldCanvas = dynamic(
  () => import("./three/WorldCanvas").then((mod) => mod.WorldCanvas),
  { ssr: false }
);

export function PageShell({ children }: { children: ReactNode }) {
  const worldRootRef = useRef<HTMLDivElement>(null);

  return (
    <MotionConfig reducedMotion="user">
      <WorldProvider>
        <div
          ref={worldRootRef}
          className="relative min-h-screen bg-obsidian text-surface-light"
        >
          {/* Persistent Unified 3D Digital Environment */}
          <WorldCanvas eventSourceRef={worldRootRef} />

          {/* Subtle atmospheric backdrop layer */}
          <div
            aria-hidden="true"
            className="world-atmosphere pointer-events-none fixed inset-0 z-[1]"
          />
          <div
            aria-hidden="true"
            className="hairline-grid-dark pointer-events-none fixed inset-0 z-[1] opacity-40"
          />

          <div className="relative z-10">{children}</div>
        </div>
      </WorldProvider>
    </MotionConfig>
  );
}
