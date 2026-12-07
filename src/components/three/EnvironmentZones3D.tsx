"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { useWorldState, ZONE_WORLD_Y } from "./WorldContext";

export function EnvironmentZones3D({ isMobile }: { isMobile: boolean }) {
  const { effectivePaused } = useWorldState();
  const aboutGroupRef = useRef<THREE.Group>(null);
  const eduGroupRef = useRef<THREE.Group>(null);
  const approachGroupRef = useRef<THREE.Group>(null);
  const contactBeaconRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (effectivePaused) return;
    const dt = Math.min(delta, 0.05);

    if (aboutGroupRef.current) {
      aboutGroupRef.current.rotation.y += dt * 0.14;
    }
    if (eduGroupRef.current) {
      eduGroupRef.current.rotation.y -= dt * 0.12;
    }
    if (approachGroupRef.current) {
      approachGroupRef.current.rotation.y += dt * 0.16;
    }
    if (contactBeaconRef.current) {
      contactBeaconRef.current.rotation.y += dt * 0.22;
      contactBeaconRef.current.rotation.z += dt * 0.08;
    }
  });

  return (
    <>
      {/* ABOUT ZONE (y = -10): Layered Architectural Depth Slabs */}
      <group position={[isMobile ? 0 : -2.35, ZONE_WORLD_Y.about, -1.1]}>
        <group ref={aboutGroupRef}>
          <Float speed={effectivePaused ? 0 : 1.4} floatIntensity={0.28}>
            <RoundedBox args={[1.5, 2.1, 0.14]} radius={0.08} smoothness={3} position={[0, 0, -0.3]} rotation={[0.08, 0.25, 0]}>
              <meshPhysicalMaterial
                color="#172B46"
                metalness={0.55}
                roughness={0.2}
                clearcoat={1}
              />
            </RoundedBox>
            <RoundedBox args={[1.3, 1.7, 0.08]} radius={0.06} smoothness={3} position={[0.45, -0.25, 0.25]} rotation={[-0.05, -0.2, 0.06]}>
              <meshPhysicalMaterial
                color="#398BFF"
                roughness={0.18}
                transmission={0.55}
                thickness={0.5}
              />
            </RoundedBox>
            <mesh position={[-0.45, 0.75, 0.45]}>
              <octahedronGeometry args={[0.24, 0]} />
              <meshStandardMaterial color="#F5B923" metalness={0.85} roughness={0.18} />
            </mesh>
          </Float>
        </group>
      </group>

      {/* EDUCATION ZONE (y = -42): 3D Vertical Timeline Spire & Ascending Milestone Beacons */}
      <group position={[isMobile ? 0 : -2.15, ZONE_WORLD_Y.education, -0.9]}>
        <group ref={eduGroupRef}>
          {/* Timeline vertical metallic spine */}
          <mesh>
            <cylinderGeometry args={[0.035, 0.035, 3.8, 16]} />
            <meshStandardMaterial color="#172B46" metalness={0.75} roughness={0.25} />
          </mesh>

          {[-1.2, 0, 1.2].map((yPos, idx) => (
            <group key={yPos} position={[0, yPos, 0]}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.48 - idx * 0.06, 0.024, 14, 48]} />
                <meshStandardMaterial
                  color={idx === 2 ? "#F5B923" : "#398BFF"}
                  emissive={idx === 2 ? "#F5B923" : "#398BFF"}
                  emissiveIntensity={0.55}
                />
              </mesh>
              <mesh>
                <sphereGeometry args={[0.14, 16, 16]} />
                <meshStandardMaterial
                  color="#F5B923"
                  metalness={0.82}
                  roughness={0.2}
                />
              </mesh>
            </group>
          ))}
        </group>
      </group>

      {/* APPROACH ZONE (y = -51): Disciplined Geometric Polyhedra Lattice */}
      <group position={[isMobile ? 0 : 2.35, ZONE_WORLD_Y.approach, -1.1]}>
        <group ref={approachGroupRef}>
          <Float speed={effectivePaused ? 0 : 1.5} floatIntensity={0.25}>
            <mesh>
              <icosahedronGeometry args={[1.15, 0]} />
              <meshStandardMaterial color="#398BFF" wireframe />
            </mesh>
            <mesh>
              <dodecahedronGeometry args={[0.62, 0]} />
              <meshStandardMaterial
                color="#172B46"
                metalness={0.78}
                roughness={0.22}
              />
            </mesh>
            <mesh rotation={[0.7, 0.4, 0]}>
              <torusGeometry args={[1.55, 0.02, 12, 64]} />
              <meshStandardMaterial color="#F5B923" metalness={0.84} roughness={0.2} />
            </mesh>
          </Float>
        </group>
      </group>

      {/* CONTACT ZONE (y = -60): Final Cinematic Horizon Beacon */}
      <group position={[isMobile ? 0 : -1.9, ZONE_WORLD_Y.contact, -1.0]}>
        <group ref={contactBeaconRef}>
          <mesh rotation={[0.45, 0.3, 0]}>
            <torusGeometry args={[1.8, 0.03, 18, isMobile ? 64 : 96]} />
            <meshStandardMaterial
              color="#F5B923"
              metalness={0.85}
              roughness={0.18}
              emissive="#F5B923"
              emissiveIntensity={0.22}
            />
          </mesh>
          <mesh rotation={[-0.5, -0.4, 0.2]}>
            <torusGeometry args={[1.35, 0.02, 16, isMobile ? 56 : 80]} />
            <meshStandardMaterial
              color="#398BFF"
              emissive="#398BFF"
              emissiveIntensity={0.55}
            />
          </mesh>
          <mesh>
            <octahedronGeometry args={[0.45, 0]} />
            <meshStandardMaterial
              color="#F5B923"
              metalness={0.88}
              roughness={0.16}
            />
          </mesh>
        </group>
      </group>
    </>
  );
}
