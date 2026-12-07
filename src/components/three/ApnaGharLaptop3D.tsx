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
  canvas.width = 2048;
  canvas.height = 840;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#080F1C";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const rows = [14, 14, 13, 12, 7];
  const rowHeight = 132;
  const startY = 48;

  rows.forEach((cols, rIdx) => {
    const padX = 48;
    const availW = canvas.width - padX * 2;
    const gap = 18;
    const keyW = (availW - gap * (cols - 1)) / cols;
    const y = startY + rIdx * (rowHeight + 22);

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

      ctx.fillStyle = "#142136";
      ctx.beginPath();
      ctx.roundRect(x, y, w, rowHeight, 16);
      ctx.fill();

      ctx.strokeStyle =
        rIdx === 0 || (rIdx === 4 && c === 3)
          ? "rgba(245, 185, 35, 0.55)"
          : "rgba(57, 139, 255, 0.36)";
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

const STAGE_ANGLES: { rotY: number; rotX: number }[] = [
  { rotY: 0.1, rotX: 0.02 },
  { rotY: -0.1, rotX: 0.02 },
  { rotY: 0.08, rotX: 0.01 },
  { rotY: -0.09, rotX: 0.03 },
  { rotY: 0.09, rotX: 0.02 },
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
  const { gl, invalidate } = useThree();
  const laptopRef = useRef<THREE.Group>(null);
  const controlsRef = useRef<OrbitControlsImpl>(null);

  const [photoTexture, setPhotoTexture] = useState<THREE.Texture | null>(null);
  const maxAnisotropy = useMemo(
    () => Math.min(16, gl.capabilities.getMaxAnisotropy()),
    [gl]
  );

  const keyboardTex = useMemo(() => {
    const tex = createKeyboardTexture();
    if (tex) tex.anisotropy = maxAnisotropy;
    return tex;
  }, [maxAnisotropy]);

  const screenCanvas = useMemo(() => {
    if (typeof document === "undefined") return null;
    return document.createElement("canvas");
  }, []);

  const stageTexture = useMemo(() => {
    if (!screenCanvas) return null;
    drawApnaGharStageCanvas(screenCanvas, 0);
    const tex = new THREE.CanvasTexture(screenCanvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAnisotropy;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.needsUpdate = true;
    return tex;
  }, [screenCanvas, maxAnisotropy]);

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
        tex.anisotropy = maxAnisotropy;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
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
  }, [desktopScreenshotSrc, maxAnisotropy, invalidate]);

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
        : Math.sin(state.clock.elapsedTime * 1.05) * 0.025;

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
  });

  return (
    <>
      <OrbitControls
        ref={controlsRef}
        target={[0, 0.06, -0.2]}
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 2.6}
        maxPolarAngle={Math.PI / 1.9}
        minAzimuthAngle={-0.55}
        maxAzimuthAngle={0.55}
        onChange={() => invalidate()}
      />

      <group ref={laptopRef} position={[0, -0.94, 0]} scale={0.96}>
        {/* Anodized Matte-Metal Base (no harsh glare) */}
        <RoundedBox args={[3.5, 0.09, 1.84]} radius={0.04} smoothness={4} position={[0, 0, 0.34]}>
          <meshStandardMaterial color="#18253A" metalness={0.45} roughness={0.52} />
        </RoundedBox>

        <RoundedBox args={[3.52, 0.025, 1.86]} radius={0.02} smoothness={2} position={[0, -0.025, 0.34]}>
          <meshStandardMaterial color="#6D809E" metalness={0.65} roughness={0.35} />
        </RoundedBox>

        {/* Matte High-Res Backlit Keyboard Deck */}
        <mesh position={[0, 0.048, 0.08]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.98, 1.02]} />
          {keyboardTex ? (
            <meshStandardMaterial
              map={keyboardTex}
              emissive="#398BFF"
              emissiveMap={keyboardTex}
              emissiveIntensity={0.14}
              roughness={0.9}
              metalness={0.05}
            />
          ) : (
            <meshStandardMaterial color="#0D1524" roughness={0.9} />
          )}
        </mesh>

        {/* Matte Precision Trackpad (non-glare) */}
        <RoundedBox args={[1.05, 0.012, 0.48]} radius={0.02} smoothness={2} position={[0, 0.048, 0.92]}>
          <meshStandardMaterial color="#101B2D" metalness={0.15} roughness={0.65} />
        </RoundedBox>

        {/* Brushed Gold Precision Hinge */}
        <RoundedBox args={[2.25, 0.06, 0.1]} radius={0.025} smoothness={3} position={[0, 0.055, -0.53]}>
          <meshStandardMaterial color="#F5B923" metalness={0.78} roughness={0.28} />
        </RoundedBox>

        {/* Display Lid (clean Z-separation preventing edge shimmer) */}
        <group position={[0, 0.08, -0.55]} rotation={[-0.1, 0, 0]}>
          {/* Outer Navy-Charcoal Lid */}
          <RoundedBox args={[3.5, 2.2, 0.07]} radius={0.038} smoothness={4} position={[0, 1.1, -0.05]}>
            <meshStandardMaterial color="#111C2D" metalness={0.62} roughness={0.32} />
          </RoundedBox>

          {/* Subtle Gold Outer Trim Behind Lid */}
          <RoundedBox args={[3.52, 2.22, 0.02]} radius={0.03} smoothness={2} position={[0, 1.1, -0.08]}>
            <meshStandardMaterial color="#F5B923" metalness={0.78} roughness={0.26} />
          </RoundedBox>

          {/* Obsidian Glass Bezel */}
          <mesh position={[0, 1.1, -0.008]}>
            <planeGeometry args={[3.38, 2.08]} />
            <meshStandardMaterial color="#060B14" roughness={0.22} metalness={0.1} />
          </mesh>

          {/* Razor-Sharp 2K 16:10 Screen Display */}
          <mesh position={[0, 1.1, 0.006]}>
            <planeGeometry args={[3.28, 2.0]} />
            {activeScreenTexture ? (
              <meshBasicMaterial map={activeScreenTexture} toneMapped={false} />
            ) : (
              <meshStandardMaterial color="#080F1C" />
            )}
          </mesh>

          {/* Webcam Indicator */}
          <mesh position={[0, 2.16, 0.004]}>
            <circleGeometry args={[0.016, 14]} />
            <meshStandardMaterial color="#398BFF" emissive="#398BFF" emissiveIntensity={1.1} />
          </mesh>
        </group>
      </group>

      <ContactShadows
        position={[0, -1.08, 0.2]}
        opacity={0.4}
        scale={7.2}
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
      <ambientLight intensity={0.55} color="#e2ecfb" />
      <directionalLight position={[4, 6, 5]} intensity={0.95} color="#fff7e6" />
      <directionalLight position={[-5, 3, 4]} intensity={0.65} color="#398BFF" />
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#ffffff"
            rotation-x={Math.PI / 2}
            position={[0, 5, -1]}
            scale={[12, 12, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.1}
            color="#398BFF"
            rotation-y={Math.PI / 2}
            position={[-6, 1, 1]}
            scale={[8, 5, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.1}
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
    return (
      <div ref={containerRef} className="h-full w-full">
        {fallback}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      style={{ touchAction: "pan-y" }}
      className="h-full w-full cursor-grab active:cursor-grabbing"
    >
      <Canvas
        dpr={[1, 2]}
        frameloop={isVisible && !effectivePaused ? "always" : "demand"}
        camera={{ position: [0, 0.22, 5.45], fov: 34.5, near: 0.1, far: 40 }}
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
