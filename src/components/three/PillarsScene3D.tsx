import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { EmergencyShield3D } from './ShieldGeometry';

function RadarSensor3D() {
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.9;
      ring1Ref.current.rotation.x = Math.sin(t * 0.7) * 0.5 + 0.6;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 1.1;
      ring2Ref.current.rotation.x = -0.5;
    }
    if (coreRef.current) {
      const s = 1 + Math.sin(t * 3.2) * 0.12;
      coreRef.current.scale.setScalar(s);
    }
  });

  return (
    <group>
      {/* Pulsing radar core */}
      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.52, 1]} />
        <meshStandardMaterial
          color="#FF3B4D"
          emissive="#FF3B4D"
          emissiveIntensity={1.2}
          roughness={0.2}
          metalness={0.5}
        />
      </mesh>
      {/* Inner scanning torus */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[0.95, 0.045, 16, 48]} />
        <meshStandardMaterial
          color="#00D4FF"
          emissive="#00D4FF"
          emissiveIntensity={1.0}
          metalness={0.6}
          roughness={0.2}
        />
      </mesh>
      {/* Outer radar sweep ring */}
      <mesh ref={ring2Ref}>
        <torusGeometry args={[1.32, 0.03, 16, 64]} />
        <meshStandardMaterial
          color="#FF6B79"
          emissive="#FF3B4D"
          emissiveIntensity={0.85}
          metalness={0.6}
          roughness={0.2}
        />
      </mesh>
      {/* Equator tick dots */}
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 1.32, Math.sin(a) * 1.32, 0]}>
            <sphereGeometry args={[0.055, 10, 10]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
        );
      })}
    </group>
  );
}

function EnergyLink({ start, end, color }: { start: [number, number, number]; end: [number, number, number]; color: string }) {
  const pulseRef = useRef<THREE.Mesh>(null);

  const { curve, tubeGeo } = useMemo(() => {
    const mid: [number, number, number] = [
      (start[0] + end[0]) / 2,
      (start[1] + end[1]) / 2 + 0.45,
      (start[2] + end[2]) / 2 - 0.15,
    ];
    const c = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(...start),
      new THREE.Vector3(...mid),
      new THREE.Vector3(...end)
    );
    return { curve: c, tubeGeo: new THREE.TubeGeometry(c, 36, 0.028, 8, false) };
  }, [start, end]);

  useFrame((state) => {
    if (!pulseRef.current) return;
    const t = (state.clock.elapsedTime * 0.55) % 1;
    const pos = curve.getPointAt(t);
    pulseRef.current.position.copy(pos);
  });

  return (
    <group>
      <mesh geometry={tubeGeo}>
        <meshBasicMaterial color={color} transparent opacity={0.45} />
      </mesh>
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
    </group>
  );
}

export default function PillarsScene3D() {
  return (
    <div className="relative h-[220px] sm:h-[260px] w-full overflow-hidden rounded-3xl border border-[#00D4FF]/16 bg-gradient-to-b from-[#071528]/90 to-[#060F1D]/70">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.15, 7.6], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 5, 5]} intensity={1.2} />
        <pointLight position={[-4.2, 0.5, 3]} intensity={16} color="#00D4FF" distance={10} />
        <pointLight position={[0, 0.5, 3]} intensity={16} color="#FF3B4D" distance={10} />
        <pointLight position={[4.2, 0.5, 3]} intensity={16} color="#00D4FF" distance={10} />

        {/* PREVENT: 3D Road Shield */}
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.35}>
          <group position={[-4.1, 0, 0]}>
            <EmergencyShield3D accent="#00D4FF" innerSymbol="pin" scale={0.78} rotationSpeed={0.38} />
          </group>
        </Float>

        {/* DETECT: 3D Sensor / Radar */}
        <Float speed={1.7} rotationIntensity={0.25} floatIntensity={0.35}>
          <group position={[0, 0, 0]} scale={0.86}>
            <RadarSensor3D />
          </group>
        </Float>

        {/* RESPOND: 3D Emergency Medical Shield */}
        <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.35}>
          <group position={[4.1, 0, 0]}>
            <EmergencyShield3D accent="#00D4FF" innerSymbol="cross" scale={0.78} rotationSpeed={-0.38} />
          </group>
        </Float>

        {/* Animated glowing connections */}
        <EnergyLink start={[-2.9, 0, 0]} end={[-1.2, 0, 0]} color="#00D4FF" />
        <EnergyLink start={[1.2, 0, 0]} end={[2.9, 0, 0]} color="#FF3B4D" />
      </Canvas>

      {/* Crisp aligned bottom labels */}
      <div className="pointer-events-none absolute inset-x-0 bottom-3 grid grid-cols-3 text-center text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em]">
        <span className="text-[#00D4FF]">Prevent</span>
        <span className="text-[#FF6B79]">Detect</span>
        <span className="text-[#66E5FF]">Respond</span>
      </div>
    </div>
  );
}
