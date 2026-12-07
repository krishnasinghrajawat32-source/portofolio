"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { useWorldState, ZONE_WORLD_Y } from "./WorldContext";

export function HeroZone3D({ isMobile }: { isMobile: boolean }) {
  const { stateRef, effectivePaused } = useWorldState();
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const serverPrismRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const desktop = stateRef.current.isDesktop;

    if (groupRef.current) {
      const targetX = desktop ? 1.85 : 0;
      const targetY = ZONE_WORLD_Y.home + (desktop ? 0.05 : 0.6);
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        targetX,
        4 * dt
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetY,
        4 * dt
      );

      if (!effectivePaused) {
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y,
          state.pointer.x * 0.25,
          3.5 * dt
        );
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          -state.pointer.y * 0.14,
          3.5 * dt
        );
      }
    }

    if (!effectivePaused) {
      if (outerRingRef.current) outerRingRef.current.rotation.z += dt * 0.22;
      if (innerRingRef.current) innerRingRef.current.rotation.z -= dt * 0.16;
      if (serverPrismRef.current) serverPrismRef.current.rotation.y += dt * 0.3;
    }
  });

  return (
    <group ref={groupRef} position={[isMobile ? 0 : 1.85, ZONE_WORLD_Y.home, -0.5]}>
      {/* Metallic Gold Primary Orbital Ring */}
      <mesh ref={outerRingRef} rotation={[0.52, 0.34, 0]}>
        <torusGeometry args={[2.35, 0.035, 18, isMobile ? 64 : 96]} />
        <meshStandardMaterial
          color="#F5B923"
          metalness={0.84}
          roughness={0.2}
          emissive="#F5B923"
          emissiveIntensity={0.18}
        />
      </mesh>

      {/* Electric Blue Precision Inner Orbit */}
      <mesh ref={innerRingRef} rotation={[-0.68, -0.35, 0.42]}>
        <torusGeometry args={[1.92, 0.024, 16, isMobile ? 64 : 88]} />
        <meshStandardMaterial
          color="#398BFF"
          metalness={0.72}
          roughness={0.22}
          emissive="#398BFF"
          emissiveIntensity={0.45}
        />
      </mesh>

      {/* Floating Backend Server Rack Stack */}
      <Float speed={effectivePaused ? 0 : 1.6} rotationIntensity={0.2} floatIntensity={0.3}>
        <group ref={serverPrismRef} position={[-2.05, 1.35, 0.4]} rotation={[0.2, -0.3, 0.1]}>
          {[-0.22, 0, 0.22].map((y, idx) => (
            <group key={y} position={[0, y, 0]}>
              <RoundedBox args={[0.84, 0.12, 0.54]} radius={0.03} smoothness={3}>
                <meshStandardMaterial
                  color={idx === 1 ? "#172B46" : "#111C2D"}
                  metalness={0.72}
                  roughness={0.25}
                />
              </RoundedBox>
              <mesh position={[0.3, 0, 0.28]}>
                <sphereGeometry args={[0.028, 12, 12]} />
                <meshStandardMaterial
                  color={idx === 1 ? "#398BFF" : "#F5B923"}
                  emissive={idx === 1 ? "#398BFF" : "#F5B923"}
                  emissiveIntensity={1.4}
                />
              </mesh>
            </group>
          ))}
        </group>
      </Float>

      {/* Translucent Glass Architectural Icosahedron */}
      <Float speed={effectivePaused ? 0 : 1.8} rotationIntensity={0.35} floatIntensity={0.4}>
        <mesh position={[-2.1, -1.3, 0.5]} rotation={[0.4, 0.5, 0]}>
          <icosahedronGeometry args={[0.42, 0]} />
          <meshPhysicalMaterial
            color="#398BFF"
            roughness={0.14}
            metalness={0.15}
            transmission={0.45}
            thickness={0.7}
            clearcoat={1}
          />
        </mesh>
      </Float>

      {/* Metallic Gold Faceted Octahedron */}
      <Float speed={effectivePaused ? 0 : 2.1} rotationIntensity={0.42} floatIntensity={0.36}>
        <mesh position={[2.0, 1.45, 0.3]} rotation={[0.3, 0.5, 0.2]}>
          <octahedronGeometry args={[0.36, 0]} />
          <meshStandardMaterial
            color="#F5B923"
            metalness={0.86}
            roughness={0.18}
          />
        </mesh>
      </Float>

      {/* Wireframe Cube + Electric Core */}
      <Float speed={effectivePaused ? 0 : 1.4} rotationIntensity={0.28} floatIntensity={0.35}>
        <group position={[1.95, -1.35, 0.45]}>
          <mesh rotation={[0.5, 0.5, 0]}>
            <boxGeometry args={[0.64, 0.64, 0.64]} />
            <meshStandardMaterial color="#398BFF" wireframe />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.16, 16, 16]} />
            <meshStandardMaterial
              color="#F5B923"
              metalness={0.8}
              roughness={0.2}
              emissive="#F5B923"
              emissiveIntensity={0.35}
            />
          </mesh>
        </group>
      </Float>

      {!effectivePaused && (
        <Sparkles
          count={isMobile ? 16 : 34}
          scale={[5.4, 4.4, 2.5]}
          size={2.4}
          speed={0.28}
          opacity={0.65}
          color="#F5B923"
        />
      )}
    </group>
  );
}
