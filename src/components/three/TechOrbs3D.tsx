import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { GpsPin3D } from './ShieldGeometry';

function FlutterSymbol() {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.55;
  });
  return (
    <group ref={ref} rotation={[0.1, 0.2, -0.15]}>
      <mesh position={[0, 0.22, 0]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.92, 0.24, 0.12]} />
        <meshStandardMaterial color="#38BDF8" emissive="#00D4FF" emissiveIntensity={0.6} metalness={0.5} roughness={0.2} />
      </mesh>
      <mesh position={[0.1, -0.22, 0.08]} rotation={[0, 0, -Math.PI / 4]}>
        <boxGeometry args={[0.72, 0.24, 0.12]} />
        <meshStandardMaterial color="#0284C7" emissive="#0284C7" emissiveIntensity={0.5} metalness={0.5} roughness={0.2} />
      </mesh>
    </group>
  );
}

function FirebaseSymbol() {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y -= delta * 0.5;
  });
  return (
    <group ref={ref}>
      <mesh position={[-0.14, 0.02, 0]} rotation={[0, 0, 0.18]}>
        <coneGeometry args={[0.38, 1.08, 4]} />
        <meshStandardMaterial color="#F59E0B" emissive="#F59E0B" emissiveIntensity={0.7} metalness={0.3} roughness={0.25} />
      </mesh>
      <mesh position={[0.2, -0.1, 0.06]} rotation={[0, 0, -0.28]}>
        <coneGeometry args={[0.28, 0.78, 4]} />
        <meshStandardMaterial color="#FB923C" emissive="#EA580C" emissiveIntensity={0.75} metalness={0.3} roughness={0.25} />
      </mesh>
    </group>
  );
}

function GeminiSymbol() {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.65;
      ref.current.rotation.z = Math.sin(Date.now() * 0.001) * 0.1;
    }
  });
  return (
    <group ref={ref}>
      <mesh scale={[0.55, 1.0, 0.35]}>
        <octahedronGeometry args={[0.68, 0]} />
        <meshStandardMaterial color="#00D4FF" emissive="#00D4FF" emissiveIntensity={1.1} metalness={0.7} roughness={0.12} />
      </mesh>
      <mesh scale={[1.0, 0.55, 0.35]}>
        <octahedronGeometry args={[0.68, 0]} />
        <meshStandardMaterial color="#66E5FF" emissive="#38BDF8" emissiveIntensity={0.95} metalness={0.7} roughness={0.12} />
      </mesh>
    </group>
  );
}

function MapsTileSymbol() {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.45;
  });
  return (
    <group ref={ref} rotation={[0.45, 0, 0]}>
      <mesh position={[-0.36, 0, 0]} rotation={[0, 0.25, 0]}>
        <boxGeometry args={[0.36, 0.76, 0.06]} />
        <meshStandardMaterial color="#34D399" emissive="#10B981" emissiveIntensity={0.45} />
      </mesh>
      <mesh position={[0, 0, -0.05]} rotation={[0, -0.25, 0]}>
        <boxGeometry args={[0.36, 0.76, 0.06]} />
        <meshStandardMaterial color="#059669" emissive="#059669" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[0.36, 0, 0]} rotation={[0, 0.25, 0]}>
        <boxGeometry args={[0.36, 0.76, 0.06]} />
        <meshStandardMaterial color="#34D399" emissive="#10B981" emissiveIntensity={0.45} />
      </mesh>
    </group>
  );
}

const LABELS = ['Flutter', 'Firebase', 'Gemini AI', 'Live GPS', 'Open Maps'];

export default function TechOrbs3D() {
  return (
    <div className="relative mb-12 overflow-hidden rounded-3xl border border-[#00D4FF]/15 bg-gradient-to-b from-[#08172B]/85 to-[#060E1B]/75">
      <div className="h-[190px] sm:h-[220px] w-full">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.1, 7.6], fov: 38 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.65} />
          <directionalLight position={[4, 6, 5]} intensity={1.3} />
          <pointLight position={[0, 2, 4]} intensity={14} color="#00D4FF" distance={15} />

          <Float speed={1.5} floatIntensity={0.35}>
            <group position={[-4.6, 0.1, 0]}>
              <FlutterSymbol />
            </group>
          </Float>

          <Float speed={1.7} floatIntensity={0.35}>
            <group position={[-2.3, 0.05, 0]}>
              <FirebaseSymbol />
            </group>
          </Float>

          <Float speed={1.9} floatIntensity={0.4}>
            <group position={[0, 0.1, 0]}>
              <GeminiSymbol />
            </group>
          </Float>

          <Float speed={1.6} floatIntensity={0.35}>
            <group position={[2.3, 0.1, 0]}>
              <GpsPin3D color="#FF3B4D" scale={0.78} pulse={false} />
            </group>
          </Float>

          <Float speed={1.4} floatIntensity={0.35}>
            <group position={[4.6, 0.1, 0]}>
              <MapsTileSymbol />
            </group>
          </Float>
        </Canvas>
      </div>

      <div className="pointer-events-none grid grid-cols-5 border-t border-white/8 bg-[#071323]/70 py-2.5 text-center text-[10px] sm:text-xs font-mono font-semibold text-slate-300">
        {LABELS.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </div>
  );
}
