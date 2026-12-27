import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import {
  EmergencyShield3D,
  GpsPin3D,
  MedicalCross3D,
  ParticleField3D,
} from './ShieldGeometry';

function NotificationBeacon({ position, color = '#00D4FF' }: { position: [number, number, number]; color?: string }) {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ringRef.current) return;
    const t = (state.clock.elapsedTime * 0.7) % 1;
    const s = 1 + t * 1.4;
    ringRef.current.scale.set(s, s, 1);
    const mat = ringRef.current.material as THREE.MeshBasicMaterial;
    mat.opacity = (1 - t) * 0.5;
  });

  return (
    <group position={position}>
      <mesh>
        <icosahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.1}
          roughness={0.2}
          metalness={0.5}
        />
      </mesh>
      <mesh ref={ringRef}>
        <ringGeometry args={[0.24, 0.29, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.45} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function HeroWorld() {
  const rigRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!rigRef.current) return;
    // Smooth mouse-parallax rig response
    const targetX = state.pointer.x * 0.45;
    const targetY = state.pointer.y * 0.28;
    rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetX * 0.35, delta * 3);
    rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, -targetY * 0.25, delta * 3);
    rigRef.current.position.x = THREE.MathUtils.lerp(rigRef.current.position.x, targetX * 0.3, delta * 2.5);
  });

  return (
    <>
      <ambientLight intensity={0.55} />
      <pointLight position={[5, 4, 5]} intensity={22} color="#00D4FF" distance={18} />
      <pointLight position={[-4, -2, 4]} intensity={14} color="#FF3B4D" distance={15} />
      <directionalLight position={[0, 6, 4]} intensity={1.1} color="#FFFFFF" />

      <group ref={rigRef}>
        {/* Ambient deep particle field */}
        <ParticleField3D count={180} spread={16} color="#00D4FF" secondaryColor="#FF3B4D" size={0.055} />

        {/* Large slowly rotating 3D Emergency Shield anchored right-of-center behind phone */}
        <group position={[2.65, 0.35, -2.1]}>
          <EmergencyShield3D accent="#00D4FF" innerSymbol="pin" scale={1.18} rotationSpeed={0.28} />
        </group>

        {/* Secondary distant shield accent on far left for depth balance */}
        <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.4}>
          <group position={[-5.1, -1.65, -3.5]} scale={0.62}>
            <mesh rotation={[0.2, 0.4, 0]}>
              <torusGeometry args={[1.4, 0.02, 16, 64]} />
              <meshBasicMaterial color="#00D4FF" transparent opacity={0.22} />
            </mesh>
            <mesh rotation={[0.6, -0.2, 0]}>
              <torusGeometry args={[1.85, 0.015, 16, 64]} />
              <meshBasicMaterial color="#FF3B4D" transparent opacity={0.18} />
            </mesh>
          </group>
        </Float>

        {/* Floating 3D GPS Pin left side */}
        <Float speed={1.8} rotationIntensity={0.35} floatIntensity={0.55}>
          <group position={[0.45, 2.15, -0.8]}>
            <GpsPin3D color="#FF3B4D" scale={0.46} pulse />
          </group>
        </Float>

        {/* Floating 3D GPS Pin lower right */}
        <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.4}>
          <group position={[5.2, -1.55, -1.2]}>
            <GpsPin3D color="#00D4FF" scale={0.4} pulse />
          </group>
        </Float>

        {/* Floating 3D Medical Cross symbol */}
        <Float speed={1.6} rotationIntensity={0.5} floatIntensity={0.5}>
          <group position={[5.1, 1.95, -1.5]} rotation={[0.2, -0.4, 0.15]}>
            <MedicalCross3D color="#FF3B4D" scale={0.5} />
          </group>
        </Float>

        {/* Notification beacon nodes */}
        <NotificationBeacon position={[-2.9, 2.2, -1.6]} color="#00D4FF" />
        <NotificationBeacon position={[0.15, -2.05, -0.9]} color="#FF3B4D" />
      </group>
    </>
  );
}

export default function HeroScene3D() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 7.5], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full pointer-events-none"
      style={{ background: 'transparent' }}
    >
      <HeroWorld />
    </Canvas>
  );
}
