"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useReducedMotion } from "motion/react";

export type ZoneId =
  | "home"
  | "about"
  | "skills"
  | "projects"
  | "education"
  | "approach"
  | "contact";

export const ZONE_WORLD_Y: Record<ZoneId, number> = {
  home: 0,
  about: -10,
  skills: -20,
  projects: -31,
  education: -42,
  approach: -51,
  contact: -60,
};

export interface SectionMetrics {
  id: ZoneId;
  worldY: number;
  top: number;
  height: number;
}

export interface WorldMutableState {
  targetWorldY: number;
  currentWorldY: number;
  projectsProgress: number;
  activeStageIndex: number;
  selectedSkillId: string;
  hoveredSkillId: string | null;
  laptopDragYaw: number;
  laptopDragPitch: number;
  isDraggingLaptop: boolean;
  isDesktop: boolean;
  desktopScreenshotSrc: string | null;
}

interface WorldContextValue {
  stateRef: React.MutableRefObject<WorldMutableState>;
  activeStageIndex: number;
  setActiveStageIndex: (index: number) => void;
  selectedSkillId: string;
  setSelectedSkillId: (id: string) => void;
  hoveredSkillId: string | null;
  setHoveredSkillId: (id: string | null) => void;
  motionPaused: boolean;
  setMotionPaused: React.Dispatch<React.SetStateAction<boolean>>;
  effectivePaused: boolean;
  webGLSupported: boolean | null;
  setWebGLSupported: (supported: boolean) => void;
  setDesktopScreenshotSrc: (src: string | null) => void;
}

const WorldContext = createContext<WorldContextValue | null>(null);

export function WorldProvider({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();
  const [activeStageIndex, setActiveStageIndexState] = useState(0);
  const [selectedSkillId, setSelectedSkillIdState] = useState("javascript");
  const [hoveredSkillId, setHoveredSkillIdState] = useState<string | null>(null);
  const [motionPaused, setMotionPaused] = useState(false);
  const [webGLSupported, setWebGLSupported] = useState<boolean | null>(null);

  const stateRef = useRef<WorldMutableState>({
    targetWorldY: 0,
    currentWorldY: 0,
    projectsProgress: 0,
    activeStageIndex: 0,
    selectedSkillId: "javascript",
    hoveredSkillId: null,
    laptopDragYaw: 0,
    laptopDragPitch: 0,
    isDraggingLaptop: false,
    isDesktop: true,
    desktopScreenshotSrc: null,
  });

  const setActiveStageIndex = useCallback((index: number) => {
    stateRef.current.activeStageIndex = index;
    setActiveStageIndexState((prev) => (prev !== index ? index : prev));
  }, []);

  const setSelectedSkillId = useCallback((id: string) => {
    stateRef.current.selectedSkillId = id;
    setSelectedSkillIdState((prev) => (prev !== id ? id : prev));
  }, []);

  const setHoveredSkillId = useCallback((id: string | null) => {
    stateRef.current.hoveredSkillId = id;
    setHoveredSkillIdState((prev) => (prev !== id ? id : prev));
  }, []);

  const setDesktopScreenshotSrc = useCallback((src: string | null) => {
    stateRef.current.desktopScreenshotSrc = src;
  }, []);

  // Measure DOM section bounds without thrashing layout inside requestAnimationFrame
  useEffect(() => {
    let metrics: SectionMetrics[] = [];

    const measureSections = () => {
      stateRef.current.isDesktop = window.innerWidth >= 1024;
      const ids: ZoneId[] = [
        "home",
        "about",
        "skills",
        "projects",
        "education",
        "approach",
        "contact",
      ];
      metrics = ids
        .map((id) => {
          const el = document.getElementById(id);
          if (!el) return null;
          const rect = el.getBoundingClientRect();
          return {
            id,
            worldY: ZONE_WORLD_Y[id],
            top: rect.top + window.scrollY,
            height: rect.height,
          };
        })
        .filter((item): item is SectionMetrics => item !== null);
    };

    const syncScrollToWorld = () => {
      if (metrics.length === 0) measureSections();
      if (metrics.length === 0) return;

      const viewFocusY = window.scrollY + window.innerHeight * 0.48;
      const projectsSection = metrics.find((m) => m.id === "projects");

      if (projectsSection) {
        const travelSpan = Math.max(
          projectsSection.height - window.innerHeight * 0.85,
          1
        );
        const rawProj =
          (window.scrollY - projectsSection.top) / travelSpan;
        const clampedProj = Math.min(Math.max(rawProj, 0), 1);
        stateRef.current.projectsProgress = clampedProj;

        if (
          window.scrollY >= projectsSection.top - 120 &&
          window.scrollY <= projectsSection.top + travelSpan + 120
        ) {
          const stageIdx = Math.min(5, Math.max(0, Math.floor(clampedProj * 6)));
          setActiveStageIndex(stageIdx);
        }
      }

      // Compute continuous worldY anchored to section midpoints (locking flat on sticky Projects)
      const anchors = metrics.map((m) => {
        if (m.id === "projects") {
          return {
            start: m.top,
            end: Math.max(m.top, m.top + m.height - window.innerHeight * 0.85),
            worldY: m.worldY,
          };
        }
        const mid = m.top + m.height * 0.45;
        return { start: mid, end: mid, worldY: m.worldY };
      });

      if (viewFocusY <= anchors[0].start) {
        stateRef.current.targetWorldY = anchors[0].worldY;
        return;
      }

      const last = anchors[anchors.length - 1];
      if (viewFocusY >= last.end) {
        stateRef.current.targetWorldY = last.worldY;
        return;
      }

      for (let i = 0; i < anchors.length; i++) {
        const curr = anchors[i];
        if (viewFocusY >= curr.start && viewFocusY <= curr.end) {
          stateRef.current.targetWorldY = curr.worldY;
          return;
        }
        const next = anchors[i + 1];
        if (next && viewFocusY > curr.end && viewFocusY < next.start) {
          const t = (viewFocusY - curr.end) / Math.max(next.start - curr.end, 1);
          const smoothT = t * t * (3 - 2 * t);
          stateRef.current.targetWorldY =
            curr.worldY + (next.worldY - curr.worldY) * smoothT;
          return;
        }
      }
    };

    measureSections();
    syncScrollToWorld();

    const ro = new ResizeObserver(() => {
      measureSections();
      syncScrollToWorld();
    });
    ro.observe(document.body);

    window.addEventListener("scroll", syncScrollToWorld, { passive: true });
    window.addEventListener("resize", measureSections, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", syncScrollToWorld);
      window.removeEventListener("resize", measureSections);
    };
  }, [setActiveStageIndex]);

  const effectivePaused = Boolean(prefersReducedMotion) || motionPaused;

  const value = useMemo(
    () => ({
      stateRef,
      activeStageIndex,
      setActiveStageIndex,
      selectedSkillId,
      setSelectedSkillId,
      hoveredSkillId,
      setHoveredSkillId,
      motionPaused,
      setMotionPaused,
      effectivePaused,
      webGLSupported,
      setWebGLSupported,
      setDesktopScreenshotSrc,
    }),
    [
      activeStageIndex,
      setActiveStageIndex,
      selectedSkillId,
      setSelectedSkillId,
      hoveredSkillId,
      setHoveredSkillId,
      motionPaused,
      effectivePaused,
      webGLSupported,
      setDesktopScreenshotSrc,
    ]
  );

  return <WorldContext.Provider value={value}>{children}</WorldContext.Provider>;
}

export function useWorldState() {
  const ctx = useContext(WorldContext);
  if (!ctx) {
    throw new Error("useWorldState must be used inside WorldProvider");
  }
  return ctx;
}
