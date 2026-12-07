"use client";

import React, {
  Component,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { useWorldState } from "./WorldContext";
import { HeroZone3D } from "./HeroZone3D";
import { SkillsZone3D } from "./SkillsZone3D";
import { EnvironmentZones3D } from "./EnvironmentZones3D";

class WorldErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function checkWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
        canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false })
    );
  } catch {
    return false;
  }
}

function CinematicLighting() {
  return (
    <>
      <ambientLight intensity={0.42} color="#dce7f7" />
      <directionalLight position={[6, 8, 7]} intensity={1.35} color="#fff7e6" />
      <directionalLight position={[-6, 2, 4]} intensity={0.85} color="#398BFF" />
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#ffffff"
            rotation-x={Math.PI / 2}
            position={[0, 6, -1]}
            scale={[14, 14, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.7}
            color="#398BFF"
            rotation-y={Math.PI / 2}
            position={[-7, 1, 1]}
            scale={[10, 6, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.9}
            color="#F5B923"
            rotation-y={-Math.PI / 2}
            position={[7, 2, 1]}
            scale={[10, 6, 1]}
          />
          <Lightformer
            form="ring"
            intensity={1.0}
            color="#172B46"
            rotation-x={-Math.PI / 2}
            position={[0, -5, 0]}
            scale={[12, 12, 1]}
          />
        </group>
      </Environment>
    </>
  );
}

function CameraRigAndInvalidator() {
  const { stateRef, effectivePaused, activeStageIndex, selectedSkillId } =
    useWorldState();
  const { camera, invalidate } = useThree();
  const followLightRef = useRef<THREE.PointLight>(null);
  const lookTargetRef = useRef(new THREE.Vector3(0, 0, 0));

  useEffect(() => {
    invalidate();
  }, [activeStageIndex, selectedSkillId, effectivePaused, invalidate]);

  useEffect(() => {
    const onScroll = () => {
      if (effectivePaused) invalidate();
    };
    const onPointerMove = () => {
      if (effectivePaused && stateRef.current.isDraggingLaptop) {
        invalidate();
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [effectivePaused, invalidate, stateRef]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const s = stateRef.current;

    s.currentWorldY = THREE.MathUtils.lerp(
      s.currentWorldY,
      s.targetWorldY,
      6.5 * dt
    );

    const mouseParallaxX = effectivePaused ? 0 : state.pointer.x * 0.28;
    const mouseParallaxY = effectivePaused ? 0 : state.pointer.y * 0.16;

    const inApnaGhar = Math.abs(s.currentWorldY - -31) < 3.5;
    const targetCamZ = inApnaGhar ? (s.isDesktop ? 5.65 : 6.4) : 6.6;
    const targetCamY = s.currentWorldY + (inApnaGhar ? 0.55 : 0.12) + mouseParallaxY;

    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      mouseParallaxX,
      4.5 * dt
    );
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 6.5 * dt);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 5 * dt);

    lookTargetRef.current.set(0, s.currentWorldY, 0);
    camera.lookAt(lookTargetRef.current);

    if (followLightRef.current) {
      followLightRef.current.position.set(
        camera.position.x + 2.5,
        s.currentWorldY + 1.5,
        4.5
      );
    }
  });

  return (
    <pointLight
      ref={followLightRef}
      intensity={1.1}
      distance={18}
      color="#F5B923"
    />
  );
}

function StaticWorldFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-obsidian"
    >
      <div className="world-atmosphere absolute inset-0" />
      <div className="hairline-grid-dark absolute inset-0 opacity-60" />
    </div>
  );
}

export function WorldCanvas({
  eventSourceRef,
}: {
  eventSourceRef: React.RefObject<HTMLDivElement | null>;
}) {
  const { effectivePaused, webGLSupported, setWebGLSupported } = useWorldState();
  const [mounted, setMounted] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setMounted(true);
    setWebGLSupported(checkWebGL());
    setIsMobile(window.innerWidth < 1024);

    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    const handleVisibility = () => {
      setTabVisible(document.visibilityState === "visible");
    };

    window.addEventListener("resize", handleResize, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [setWebGLSupported]);

  if (!mounted || webGLSupported === false) {
    return <StaticWorldFallback />;
  }

  const shouldRunLoop = tabVisible && !effectivePaused;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    >
      <WorldErrorBoundary fallback={<StaticWorldFallback />}>
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          frameloop={shouldRunLoop ? "always" : "demand"}
          eventSource={eventSourceRef as React.RefObject<HTMLElement>}
          camera={{ position: [0, 0.12, 6.6], fov: 44, near: 0.1, far: 120 }}
          gl={{
            antialias: !isMobile,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <fog attach="fog" args={["#080F1C", 8, 22]} />
          <CinematicLighting />
          <CameraRigAndInvalidator />
          <HeroZone3D isMobile={isMobile} />
          <SkillsZone3D isMobile={isMobile} />
          <EnvironmentZones3D isMobile={isMobile} />
        </Canvas>
      </WorldErrorBoundary>
    </div>
  );
}
