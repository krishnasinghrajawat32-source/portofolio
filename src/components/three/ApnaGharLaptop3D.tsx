"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
  RoundedBox,
} from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { useWorldState } from "./WorldContext";
import { drawApnaGharStageCanvas } from "./apnaGharStageTextures";

function createKeyboardTexture(): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 420;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#0D1524";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const rows = [14, 14, 13, 12, 7];
  const rowHeight = 64;
  const startY = 24;

  rows.forEach((cols, rIdx) => {
    const padX = 26;
    const availW = canvas.width - padX * 2;
    const gap = 10;
    const keyW = (availW - gap * (cols - 1)) / cols;
    const y = startY + rIdx * (rowHeight + 11);

    for (let c = 0; c < cols; c++) {
      let w = keyW;
      let x = padX + c * (keyW + gap);
      if (rIdx === 4 && c === 3) {
        w = keyW * 2.1;
        x -= keyW * 0.55;
      } else if (rIdx === 4 && c > 3) {
        x += keyW * 1.1;
        if (x + w > canvas.width - padX) continue;
      }

      ctx.fillStyle = "#17253B";
      ctx.beginPath();
      ctx.roundRect(x, y, w, rowHeight, 9);
      ctx.fill();

      ctx.strokeStyle =
        rIdx === 0 || (rIdx === 4 && c === 3)
          ? "rgba(245, 185, 35, 0.35)"
          : "rgba(57, 139, 255, 0.22)";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

const STAGE_ANGLES: { rotY: number; rotX: number }[] = [
  { rotY: 0.14, rotX: 0.02 },
  { rotY: -0.14, rotX: 0.03 },
  { rotY: 0.1, rotX: 0.01 },
  { rotY: -0.12, rotX: 0.04 },
  { rotY: 0.12, rotX: 0.02 },
  { rotY: 0.0, rotX: 0.01 },
];

function LaptopMesh({
  desktopScreenshotSrc,
  resetSignal,
}: {
  desktopScreenshotSrc: string | null;
  resetSignal: number;
}) {
  const { activeStageIndex, effectivePaused } = useWorldState();
  const { invalidate } = useThree();
  const laptopRef = useRef<THREE.Group>(null);
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const screenLightRef = useRef<THREE.PointLight>(null);

  const [photoTexture, setPhotoTexture] = useState<THREE.Texture | null>(null);
  const keyboardTex = useMemo(() => createKeyboardTexture(), []);

  const screenCanvas = useMemo(() => {
    if (typeof document === "undefined") return null;
    return document.createElement("canvas");
  }, []);

  const stageTexture = useMemo(() => {
    if (!screenCanvas) return null;
    drawApnaGharStageCanvas(screenCanvas, 0);
    const tex = new THREE.CanvasTexture(screenCanvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return tex;
  }, [screenCanvas]);

  useEffect(() => {
    if (!screenCanvas || !stageTexture) return;
    drawApnaGharStageCanvas(screenCanvas, activeStageIndex);
    stageTexture.needsUpdate = true;
    invalidate();
  }, [activeStageIndex, screenCanvas, stageTexture, invalidate]);

  useEffect(() => {
    if (!desktopScreenshotSrc || typeof window === "undefined") {
      setPhotoTexture(null);
      return;
    }

    let active = true;
    let loadedTex: THREE.Texture | null = null;
    const loader = new THREE.TextureLoader();

    loader.load(
      desktopScreenshotSrc,
      (tex) => {
        if (!active) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        loadedTex = tex;
        setPhotoTexture(tex);
        invalidate();
      },
      undefined,
      () => {
        if (active) setPhotoTexture(null);
      }
    );

    return () => {
      active = false;
      loadedTex?.dispose();
    };
  }, [desktopScreenshotSrc, invalidate]);

  useEffect(() => {
    if (resetSignal > 0 && controlsRef.current) {
      controlsRef.current.reset();
      invalidate();
    }
  }, [resetSignal, invalidate]);

  useEffect(() => {
    return () => {
      keyboardTex?.dispose();
      stageTexture?.dispose();
    };
  }, [keyboardTex, stageTexture]);

  const useRealScreenshot =
    photoTexture !== null && (activeStageIndex === 0 || activeStageIndex === 5);
  const activeScreenTexture = useRealScreenshot ? photoTexture : stageTexture;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const angle = STAGE_ANGLES[activeStageIndex] ?? STAGE_ANGLES[0];

    if (laptopRef.current) {
      const floatY = effectivePaused
        ? 0
        : Math.sin(state.clock.elapsedTime * 1.1) * 0.03;

      laptopRef.current.position.y = THREE.MathUtils.lerp(
        laptopRef.current.position.y,
        -0.96 + floatY,
        5 * dt
      );
      laptopRef.current.rotation.y = THREE.MathUtils.lerp(
        laptopRef.current.rotation.y,
        effectivePaused ? 0 : angle.rotY,
        4.5 * dt
      );
      laptopRef.current.rotation.x = THREE.MathUtils.lerp(
        laptopRef.current.rotation.x,
        effectivePaused ? 0 : angle.rotX,
        4.5 * dt
      );
    }

    if (screenLightRef.current) {
      const isGoldStage =
        activeStageIndex === 0 || activeStageIndex === 2 || activeStageIndex === 5;
      screenLightRef.current.color.lerp(
        new THREE.Color(isGoldStage ? "#F5B923" : "#398BFF"),
        4 * dt
      );
    }
  });

  return (
    <>
      <OrbitControls
        ref={controlsRef}
        target={[0, 0.05, -0.15]}
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 2.7}
        maxPolarAngle={Math.PI / 1.88}
        minAzimuthAngle={-0.55}
        maxAzimuthAngle={0.55}
        onChange={() => invalidate()}
      />

      {/* Screen-focused single 3D laptop centered cleanly inside frame */}
      <group ref={laptopRef} position={[0, -0.96, 0]}>
        <pointLight
          ref={screenLightRef}
          position={[0, 1.1, 0.4]}
          intensity={0.85}
          distance={4}
          color="#398BFF"
        />

        {/* Slim Compact Base Deck */}
        <RoundedBox args={[3.48, 0.09, 1.85]} radius={0.04} smoothness={4} position={[0, 0, 0.34]}>
          <meshStandardMaterial color="#1C2A3E" metalness={0.82} roughness={0.24} />
        </RoundedBox>

        <RoundedBox args={[3.5, 0.025, 1.87]} radius={0.02} smoothness={2} position={[0, -0.02, 0.34]}>
          <meshStandardMaterial color="#8A9BB5" metalness={0.85} roughness={0.22} />
        </RoundedBox>

        {/* Backlit Keyboard Deck */}
        <mesh position={[0, 0.048, 0.08]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.95, 1.0]} />
          {keyboardTex ? (
            <meshStandardMaterial
              map={keyboardTex}
              emissive="#398BFF"
              emissiveMap={keyboardTex}
              emissiveIntensity={0.2}
              roughness={0.45}
              metalness={0.3}
            />
          ) : (
            <meshStandardMaterial color="#0D1524" />
          )}
        </mesh>

        {/* Compact Trackpad */}
        <RoundedBox args={[1.05, 0.012, 0.48]} radius={0.02} smoothness={2} position={[0, 0.048, 0.92]}>
          <meshPhysicalMaterial color="#17243A" metalness={0.45} roughness={0.18} clearcoat={1} />
        </RoundedBox>

        {/* Metallic Gold Precision Hinge */}
        <RoundedBox args={[2.25, 0.065, 0.1]} radius={0.025} smoothness={3} position={[0, 0.055, -0.53]}>
          <meshStandardMaterial color="#F5B923" metalness={0.86} roughness={0.2} />
        </RoundedBox>

        {/* Prominent Screen Lid Facing Viewer */}
        <group position={[0, 0.075, -0.55]} rotation={[-0.12, 0, 0]}>
          <RoundedBox args={[3.48, 2.18, 0.07]} radius={0.038} smoothness={4} position={[0, 1.09, -0.035]}>
            <meshStandardMaterial color="#111C2D" metalness={0.78} roughness={0.24} />
          </RoundedBox>

          <RoundedBox args={[3.5, 2.2, 0.02]} radius={0.03} smoothness={2} position={[0, 1.09, -0.052]}>
            <meshStandardMaterial color="#F5B923" metalness={0.82} roughness={0.24} />
          </RoundedBox>

          <mesh position={[0, 1.09, 0.002]}>
            <planeGeometry args={[3.36, 2.06]} />
            <meshStandardMaterial color="#050A14" roughness={0.15} metalness={0.2} />
          </mesh>

          {/* High-Res Screen Display */}
          <mesh position={[0, 1.09, 0.006]}>
            <planeGeometry args={[3.26, 1.98]} />
            {activeScreenTexture ? (
              <meshBasicMaterial map={activeScreenTexture} toneMapped={false} />
            ) : (
              <meshStandardMaterial color="#080F1C" />
            )}
          </mesh>

          <mesh position={[0, 2.13, 0.006]}>
            <circleGeometry args={[0.018, 14]} />
            <meshStandardMaterial color="#398BFF" emissive="#398BFF" emissiveIntensity={1.2} />
          </mesh>
        </group>
      </group>

      <ContactShadows
        position={[0, -1.08, 0.2]}
        opacity={0.45}
        scale={7.5}
        blur={2.2}
        far={2.8}
        color="#040811"
      />
    </>
  );
}

function LaptopStudioLighting() {
  return (
    <>
      <ambientLight intensity={0.6} color="#e2ecfb" />
      <directionalLight position={[4, 6, 6]} intensity={1.35} color="#fff7e6" />
      <directionalLight position={[-5, 3, 4]} intensity={0.85} color="#398BFF" />
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#ffffff"
            rotation-x={Math.PI / 2}
            position={[0, 5, -1]}
            scale={[12, 12, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.5}
            color="#398BFF"
            rotation-y={Math.PI / 2}
            position={[-6, 1, 1]}
            scale={[8, 5, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.7}
            color="#F5B923"
            rotation-y={-Math.PI / 2}
            position={[6, 2, 1]}
            scale={[8, 5, 1]}
          />
        </group>
      </Environment>
    </>
  );
}

export function ApnaGharLaptopStage({
  desktopScreenshotSrc,
  resetSignal,
  fallback,
}: {
  desktopScreenshotSrc: string | null;
  resetSignal: number;
  fallback: ReactNode;
}) {
  const { effectivePaused, webGLSupported } = useWorldState();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const node = containerRef.current;
    if (!node) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { rootMargin: "160px 0px" }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  if (!mounted || webGLSupported === false) {
    return <div ref={containerRef} className="h-full w-full">{fallback}</div>;
  }

  return (
    <div
      ref={containerRef}
      style={{ touchAction: "pan-y" }}
      className="h-full w-full cursor-grab active:cursor-grabbing"
    >
      <Canvas
        dpr={[1, 1.75]}
        frameloop={isVisible && !effectivePaused ? "always" : "demand"}
        camera={{ position: [0, 0.25, 5.75], fov: 33, near: 0.1, far: 40 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <LaptopStudioLighting />
        <LaptopMesh
          desktopScreenshotSrc={desktopScreenshotSrc}
          resetSignal={resetSignal}
        />
      </Canvas>
    </div>
  );
}
