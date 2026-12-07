"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { SKILL_GROUPS, type SkillItem } from "@/data/portfolio";
import { useWorldState, ZONE_WORLD_Y } from "./WorldContext";

const ALL_SKILLS: SkillItem[] = SKILL_GROUPS.flatMap((group) => group.items);

function SkillNode3D({
  skill,
  position,
  isSelected,
  isHovered,
  onSelect,
  onHover,
  paused,
}: {
  skill: SkillItem;
  position: [number, number, number];
  isSelected: boolean;
  isHovered: boolean;
  onSelect: () => void;
  onHover: (hovered: boolean) => void;
  paused: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const active = isSelected || isHovered;
    const targetScale = active ? 1.32 : 1.0;

    if (meshRef.current) {
      meshRef.current.scale.setScalar(
        THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, 8 * dt)
      );
      if (!paused) {
        meshRef.current.rotation.y += dt * (active ? 1.35 : 0.45);
        meshRef.current.rotation.x += dt * 0.22;
      }
    }

    if (ringRef.current) {
      ringRef.current.scale.setScalar(
        THREE.MathUtils.lerp(ringRef.current.scale.x, active ? 1.35 : 0.01, 8 * dt)
      );
    }
  });

  return (
    <Float speed={paused ? 0 : 1.7} rotationIntensity={0.2} floatIntensity={0.22}>
      <group position={position}>
        <mesh
          ref={meshRef}
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            document.body.style.cursor = "pointer";
            onHover(true);
            onSelect();
          }}
          onPointerOut={() => {
            document.body.style.cursor = "auto";
            onHover(false);
          }}
        >
          {skill.isPrimary ? (
            <octahedronGeometry args={[0.34, 0]} />
          ) : skill.isLearning ? (
            <icosahedronGeometry args={[0.3, 0]} />
          ) : (
            <dodecahedronGeometry args={[0.27, 0]} />
          )}
          <meshStandardMaterial
            color={isSelected ? "#F5B923" : skill.nodeColor}
            metalness={0.62}
            roughness={0.24}
            emissive={isSelected ? "#F5B923" : skill.nodeColor}
            emissiveIntensity={isSelected ? 0.45 : 0.16}
          />
        </mesh>

        <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]} scale={0.01}>
          <torusGeometry args={[0.38, 0.025, 12, 36]} />
          <meshStandardMaterial
            color="#398BFF"
            emissive="#398BFF"
            emissiveIntensity={0.7}
          />
        </mesh>
      </group>
    </Float>
  );
}

export function SkillsZone3D({ isMobile }: { isMobile: boolean }) {
  const {
    stateRef,
    selectedSkillId,
    setSelectedSkillId,
    hoveredSkillId,
    setHoveredSkillId,
    effectivePaused,
  } = useWorldState();

  const zoneRef = useRef<THREE.Group>(null);
  const rigRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  const nodePositions = useMemo<[number, number, number][]>(() => {
    return ALL_SKILLS.map((_, idx) => {
      const angle = (idx / ALL_SKILLS.length) * Math.PI * 2;
      const radius = idx % 2 === 0 ? 1.95 : 1.45;
      const y = ((idx % 3) - 1) * 0.5;
      return [Math.cos(angle) * radius, y, Math.sin(angle) * radius];
    });
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const desktop = stateRef.current.isDesktop;

    if (zoneRef.current) {
      const targetX = desktop ? -1.9 : 0;
      const targetY = ZONE_WORLD_Y.skills + (desktop ? 0 : 0.9);
      zoneRef.current.position.x = THREE.MathUtils.lerp(
        zoneRef.current.position.x,
        targetX,
        4 * dt
      );
      zoneRef.current.position.y = THREE.MathUtils.lerp(
        zoneRef.current.position.y,
        targetY,
        4 * dt
      );
    }

    if (!effectivePaused && rigRef.current) {
      rigRef.current.rotation.y += dt * 0.18;
    }
    if (!effectivePaused && coreRef.current) {
      coreRef.current.rotation.y -= dt * 0.35;
      coreRef.current.rotation.z += dt * 0.18;
    }
  });

  return (
    <group
      ref={zoneRef}
      position={[isMobile ? 0 : -1.9, ZONE_WORLD_Y.skills, -0.4]}
    >
      <group ref={rigRef}>
        <mesh ref={coreRef}>
          <dodecahedronGeometry args={[0.56, 0]} />
          <meshStandardMaterial
            color="#172B46"
            metalness={0.75}
            roughness={0.24}
          />
        </mesh>

        <mesh rotation={[Math.PI / 2.2, 0.14, 0]}>
          <torusGeometry args={[1.75, 0.02, 14, isMobile ? 56 : 88]} />
          <meshStandardMaterial
            color="#F5B923"
            metalness={0.8}
            roughness={0.22}
          />
        </mesh>

        <mesh rotation={[-Math.PI / 2.8, -0.25, 0]}>
          <torusGeometry args={[1.38, 0.014, 12, isMobile ? 48 : 72]} />
          <meshStandardMaterial
            color="#398BFF"
            emissive="#398BFF"
            emissiveIntensity={0.45}
          />
        </mesh>

        {ALL_SKILLS.map((skill, idx) => (
          <SkillNode3D
            key={skill.id}
            skill={skill}
            position={nodePositions[idx]}
            isSelected={skill.id === selectedSkillId}
            isHovered={skill.id === hoveredSkillId}
            onSelect={() => setSelectedSkillId(skill.id)}
            onHover={(hovered) => setHoveredSkillId(hovered ? skill.id : null)}
            paused={effectivePaused}
          />
        ))}
      </group>
    </group>
  );
}
