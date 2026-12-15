import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function GoldCoin({ position, rotation = [0.2, 0, 0.15], scale = 1, speed = 0.6, phase = 0 }) {
  const ref = useRef(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y = t * speed + phase;
    ref.current.rotation.z = Math.sin(t * 0.6 + phase) * 0.16;
  });

  return (
    <Float speed={1.6} rotationIntensity={0.3} floatIntensity={0.6}>
      <group ref={ref} position={position} rotation={rotation} scale={scale}>
        {/* Outer gold disc */}
        <mesh>
          <cylinderGeometry args={[0.52, 0.52, 0.1, 36]} />
          <meshStandardMaterial
            color="#FBBF24"
            metalness={0.82}
            roughness={0.22}
            emissive="#78350F"
            emissiveIntensity={0.22}
          />
        </mesh>
        {/* Raised rim */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.052, 0]}>
          <torusGeometry args={[0.43, 0.035, 12, 36]} />
          <meshStandardMaterial color="#FDE68A" metalness={0.88} roughness={0.18} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.052, 0]}>
          <torusGeometry args={[0.43, 0.035, 12, 36]} />
          <meshStandardMaterial color="#FDE68A" metalness={0.88} roughness={0.18} />
        </mesh>
        {/* Center emblem */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 0.125, 6]} />
          <meshStandardMaterial
            color="#22D3EE"
            emissive="#22D3EE"
            emissiveIntensity={0.55}
            metalness={0.5}
            roughness={0.2}
          />
        </mesh>
      </group>
    </Float>
  );
}

function GlowingHourglass() {
  const groupRef = useRef(null);
  const coreRef = useRef(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.38;
      groupRef.current.rotation.z = Math.sin(t * 0.5) * 0.08;
    }
    if (coreRef.current) {
      const pulse = 0.8 + Math.sin(t * 2.4) * 0.25;
      coreRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.45}>
      <group ref={groupRef} position={[0, 0, 0]}>
        {/* Top & bottom metallic caps */}
        <mesh position={[0, 1.05, 0]}>
          <cylinderGeometry args={[0.78, 0.78, 0.12, 36]} />
          <meshStandardMaterial color="#7C5CFF" metalness={0.78} roughness={0.24} />
        </mesh>
        <mesh position={[0, -1.05, 0]}>
          <cylinderGeometry args={[0.78, 0.78, 0.12, 36]} />
          <meshStandardMaterial color="#7C5CFF" metalness={0.78} roughness={0.24} />
        </mesh>

        {/* Glass upper & lower cones */}
        <mesh position={[0, 0.52, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.65, 0.98, 32, 1, true]} />
          <meshPhysicalMaterial
            color="#A5B4FC"
            transparent
            opacity={0.34}
            roughness={0.1}
            metalness={0.15}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh position={[0, -0.52, 0]}>
          <coneGeometry args={[0.65, 0.98, 32, 1, true]} />
          <meshPhysicalMaterial
            color="#67E8F9"
            transparent
            opacity={0.34}
            roughness={0.1}
            metalness={0.15}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Glowing sand cones inside */}
        <mesh position={[0, 0.42, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.42, 0.58, 24]} />
          <meshStandardMaterial
            color="#FBBF24"
            emissive="#F59E0B"
            emissiveIntensity={0.85}
            roughness={0.3}
          />
        </mesh>
        <mesh position={[0, -0.66, 0]}>
          <coneGeometry args={[0.48, 0.52, 24]} />
          <meshStandardMaterial
            color="#22D3EE"
            emissive="#22D3EE"
            emissiveIntensity={0.75}
            roughness={0.3}
          />
        </mesh>

        {/* Center energy nexus */}
        <mesh ref={coreRef} position={[0, 0, 0]}>
          <sphereGeometry args={[0.13, 20, 20]} />
          <meshStandardMaterial
            color="#FDE68A"
            emissive="#FBBF24"
            emissiveIntensity={1.6}
          />
        </mesh>

        {/* Orbiting halo ring */}
        <mesh rotation={[Math.PI / 2.6, 0.35, 0]}>
          <torusGeometry args={[1.28, 0.025, 16, 64]} />
          <meshStandardMaterial
            color="#22D3EE"
            emissive="#22D3EE"
            emissiveIntensity={0.75}
          />
        </mesh>
      </group>
    </Float>
  );
}

function ParallaxRig({ children }) {
  const rig = useRef(null);
  const target = useMemo(() => new THREE.Vector2(0, 0), []);

  useFrame((state) => {
    if (!rig.current) return;
    target.set(state.pointer.x * 0.32, state.pointer.y * 0.22);
    rig.current.rotation.y = THREE.MathUtils.lerp(rig.current.rotation.y, target.x, 0.06);
    rig.current.rotation.x = THREE.MathUtils.lerp(rig.current.rotation.x, -target.y, 0.06);
  });

  return <group ref={rig}>{children}</group>;
}

export default function HeroScene({ active }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0.2, 5.2], fov: 42 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 6, 4]} intensity={1.8} color="#FFFBEB" />
      <pointLight position={[-3.5, 2, 2.5]} intensity={2.4} color="#7C5CFF" />
      <pointLight position={[3.5, -2, 2]} intensity={2.0} color="#22D3EE" />
      <pointLight position={[0, 0, 2]} intensity={1.4} color="#FBBF24" />

      <ParallaxRig>
        <GlowingHourglass />
        <GoldCoin position={[-1.75, 0.85, -0.3]} scale={0.78} speed={0.75} phase={0.4} />
        <GoldCoin position={[1.8, -0.75, 0.2]} scale={0.86} speed={0.62} phase={1.7} />
        <GoldCoin position={[1.65, 1.05, -0.65]} scale={0.6} speed={0.9} phase={3.1} />
        <GoldCoin position={[-1.6, -1.0, 0.35]} scale={0.64} speed={0.7} phase={4.4} />
      </ParallaxRig>

      <Sparkles count={32} scale={4.6} size={2.2} speed={0.35} color="#FBBF24" opacity={0.55} />
    </Canvas>
  );
}
