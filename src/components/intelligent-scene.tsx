"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { MotionValue } from "framer-motion";
import { Suspense, useMemo, useRef } from "react";

function SystemCore({ progress }: { progress: MotionValue<number> }) {
  const assembly = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const satellites = useRef<(THREE.Mesh | null)[]>([]);
  const links = useRef<THREE.LineSegments>(null);
  const positionAttribute = useMemo(() => new THREE.BufferAttribute(new Float32Array(12 * 2 * 3), 3), []);

  // R3F's frame loop owns this mutable Three.js geometry; React state is not updated per frame.
  // eslint-disable-next-line react-hooks/immutability
  useFrame((state, delta) => {
    if (!assembly.current) return;
    const p = THREE.MathUtils.clamp(progress.get(), 0, 1);
    const unfold = THREE.MathUtils.smoothstep(p, 0.16, 0.82);
    assembly.current.rotation.y += delta * (0.095 + unfold * 0.07);
    assembly.current.rotation.x = THREE.MathUtils.damp(assembly.current.rotation.x, state.pointer.y * 0.24, 3.4, delta);
    assembly.current.rotation.z = THREE.MathUtils.damp(assembly.current.rotation.z, -state.pointer.x * 0.18, 3.4, delta);
    assembly.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 0.6) * 0.013);
    if (core.current) core.current.rotation.y = -state.clock.elapsedTime * 0.11;

    const attribute = positionAttribute;
    for (let i = 0; i < 12; i += 1) {
      const angle = (i / 12) * Math.PI * 2;
      const compact = new THREE.Vector3(Math.cos(angle) * 1.05, Math.sin(angle) * 0.68, Math.sin(angle * 2) * 0.12);
      const spread = new THREE.Vector3(Math.cos(angle) * 2.02, Math.sin(angle) * 1.2, Math.sin(angle * 2) * 0.48);
      const current = compact.lerp(spread, unfold);
      const node = satellites.current[i];
      if (node) node.position.copy(current);
      const nextAngle = ((i + 1) / 12) * Math.PI * 2;
      const nextCompact = new THREE.Vector3(Math.cos(nextAngle) * 1.05, Math.sin(nextAngle) * 0.68, Math.sin(nextAngle * 2) * 0.12);
      const nextSpread = new THREE.Vector3(Math.cos(nextAngle) * 2.02, Math.sin(nextAngle) * 1.2, Math.sin(nextAngle * 2) * 0.48);
      const next = nextCompact.lerp(nextSpread, unfold);
      attribute.setXYZ(i * 2, current.x, current.y, current.z);
      attribute.setXYZ(i * 2 + 1, next.x, next.y, next.z);
    }
    // eslint-disable-next-line react-hooks/immutability
    attribute.needsUpdate = true;
    if (links.current) {
      links.current.geometry.setAttribute("position", attribute);
      links.current.geometry.computeBoundingSphere();
      const material = links.current.material as THREE.LineBasicMaterial;
      material.opacity = 0.24 + unfold * 0.55;
    }
  });

  return (
    <group ref={assembly}>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.64, 2]} />
        <meshPhysicalMaterial color="#b9e37d" emissive="#62864c" emissiveIntensity={0.32} roughness={0.22} metalness={0.32} clearcoat={0.9} wireframe />
      </mesh>
      <mesh scale={0.48}>
        <icosahedronGeometry args={[0.64, 1]} />
        <meshStandardMaterial color="#d9efbb" emissive="#89ba62" emissiveIntensity={1.1} roughness={0.18} metalness={0.16} />
      </mesh>
      {[0, 1, 2].map((ring) => (
        <mesh key={ring} rotation={[0.8 + ring * 0.7, ring * 0.48, 0.35]}>
          <torusGeometry args={[0.94 + ring * 0.15, 0.006, 8, 120]} />
          <meshBasicMaterial color={ring === 1 ? "#b9e37d" : "#86b9da"} transparent opacity={0.7 - ring * 0.12} />
        </mesh>
      ))}
      <lineSegments ref={links}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positionAttribute.array, 3]} count={positionAttribute.count} itemSize={3} />
        </bufferGeometry>
        <lineBasicMaterial color="#9bc3c9" transparent opacity={0.35} />
      </lineSegments>
      {Array.from({ length: 12 }, (_, i) => (
        <mesh key={i} ref={(node) => { satellites.current[i] = node; }} scale={i % 3 === 0 ? 0.075 : 0.052}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color={i % 3 === 0 ? "#c8e2a1" : "#95c4d5"} emissive={i % 3 === 0 ? "#86b75f" : "#477184"} emissiveIntensity={0.5} roughness={0.25} metalness={0.4} />
        </mesh>
      ))}
      <mesh rotation={[Math.PI / 2.2, 0.2, 0.6]}>
        <torusGeometry args={[1.65, 0.0025, 6, 160]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.27} />
      </mesh>
    </group>
  );
}

export default function IntelligentScene({ progress }: { progress: MotionValue<number> }) {
  return (
    <div className="hero-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5.4], fov: 38 }}
        dpr={[1, 1.4]}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        fallback={<div className="scene-fallback"><span /></div>}
        onCreated={({ gl }) => { gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.18; }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.8} />
          <pointLight position={[2.3, 2.8, 3.1]} intensity={35} color="#d5edbe" />
          <pointLight position={[-2.5, -1.2, -1.8]} intensity={18} color="#80bad5" />
          <SystemCore progress={progress} />
        </Suspense>
      </Canvas>
    </div>
  );
}
