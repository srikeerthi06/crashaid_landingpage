import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Pause, Play, RotateCcw } from 'lucide-react';
import * as THREE from 'three';
import { GpsPin3D } from './ShieldGeometry';

export type DetectionPhase = 0 | 1 | 2 | 3 | 4;

const PHASES = [
  { id: 0 as const, label: 'Cruise & Monitor', color: '#00D4FF', desc: 'Vehicle moves along digital road while sensors sample motion.' },
  { id: 1 as const, label: 'Impact Event', color: '#F59E0B', desc: 'Sudden deceleration spike detected (illustrative, non-graphic).' },
  { id: 2 as const, label: 'Sensor Waves', color: '#00D4FF', desc: 'Accelerometer & speed validation waves evaluate crash risk.' },
  { id: 3 as const, label: 'Alert & GPS Pin', color: '#FF3B4D', desc: 'Red emergency alert activates and high-accuracy GPS pin locks.' },
  { id: 4 as const, label: 'Signals Broadcast', color: '#FF3B4D', desc: 'Emergency notification signals expand outward to contacts & hospitals.' },
];

function DigitalRoad({ moving }: { moving: boolean }) {
  const dashesRef = useRef<THREE.Group>(null);
  const dashPositions = useMemo(() => Array.from({ length: 14 }, (_, i) => -13 + i * 2), []);

  useFrame((_, delta) => {
    if (!dashesRef.current || !moving) return;
    dashesRef.current.children.forEach((child) => {
      child.position.x -= delta * 4.5;
      if (child.position.x < -13) {
        child.position.x += 28;
      }
    });
  });

  return (
    <group position={[0, -0.75, 0]}>
      {/* Main road asphalt plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[28, 3.8]} />
        <meshStandardMaterial color="#0A192D" roughness={0.7} metalness={0.25} />
      </mesh>
      {/* Glowing side lane borders */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -1.78]}>
        <planeGeometry args={[28, 0.08]} />
        <meshBasicMaterial color="#00D4FF" transparent opacity={0.65} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 1.78]}>
        <planeGeometry args={[28, 0.08]} />
        <meshBasicMaterial color="#00D4FF" transparent opacity={0.65} />
      </mesh>
      {/* Center animated dashed line */}
      <group ref={dashesRef}>
        {dashPositions.map((x, idx) => (
          <mesh key={idx} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.012, 0]}>
            <planeGeometry args={[1.0, 0.08]} />
            <meshBasicMaterial color="#66E5FF" transparent opacity={0.55} />
          </mesh>
        ))}
      </group>
      {/* Wide subtle grid ground */}
      <gridHelper args={[32, 32, '#0E3357', '#081F37']} position={[0, -0.02, 0]} />
    </group>
  );
}

function StylizedVehicle({ phase }: { phase: DetectionPhase }) {
  const carRef = useRef<THREE.Group>(null);
  const wheelRefs = useRef<THREE.Mesh[]>([]);
  const alertColor = phase >= 3 ? '#FF3B4D' : phase === 1 ? '#F59E0B' : '#00D4FF';

  useFrame((state, delta) => {
    if (!carRef.current) return;
    const t = state.clock.elapsedTime;
    const targetX = phase === 0 ? Math.sin(t * 0.8) * 0.8 - 1.2 : phase >= 1 ? 0.15 : 0;
    carRef.current.position.x = THREE.MathUtils.lerp(carRef.current.position.x, targetX, delta * 3.2);
    // Subtle chassis pitch during sudden stop
    const targetPitch = phase === 1 ? -0.07 : phase === 2 ? Math.sin(t * 14) * 0.015 : 0;
    carRef.current.rotation.z = THREE.MathUtils.lerp(carRef.current.rotation.z, targetPitch, delta * 6);
    carRef.current.position.y = -0.24 + (phase === 0 ? Math.sin(t * 5) * 0.015 : 0);

    if (phase === 0) {
      wheelRefs.current.forEach((w) => {
        if (w) w.rotation.z -= delta * 7;
      });
    }
  });

  return (
    <group ref={carRef} position={[-1.2, -0.24, 0]}>
      {/* Lower body chassis */}
      <mesh position={[0, 0.18, 0]}>
        <boxGeometry args={[2.55, 0.48, 1.18]} />
        <meshPhysicalMaterial color="#102744" metalness={0.68} roughness={0.22} clearcoat={0.9} />
      </mesh>
      {/* Top cabin glasshouse */}
      <mesh position={[-0.12, 0.58, 0]}>
        <boxGeometry args={[1.38, 0.42, 1.02]} />
        <meshPhysicalMaterial color="#0A1B33" metalness={0.85} roughness={0.12} />
      </mesh>
      {/* Roof accent strip */}
      <mesh position={[-0.12, 0.8, 0]}>
        <boxGeometry args={[1.22, 0.04, 0.92]} />
        <meshStandardMaterial color={alertColor} emissive={alertColor} emissiveIntensity={1.1} />
      </mesh>
      {/* Headlights */}
      <mesh position={[1.29, 0.2, 0.36]}>
        <boxGeometry args={[0.04, 0.12, 0.28]} />
        <meshBasicMaterial color="#CCF7FF" />
      </mesh>
      <mesh position={[1.29, 0.2, -0.36]}>
        <boxGeometry args={[0.04, 0.12, 0.28]} />
        <meshBasicMaterial color="#CCF7FF" />
      </mesh>
      {/* Taillights */}
      <mesh position={[-1.29, 0.22, 0.36]}>
        <boxGeometry args={[0.04, 0.11, 0.28]} />
        <meshBasicMaterial color="#FF3B4D" />
      </mesh>
      <mesh position={[-1.29, 0.22, -0.36]}>
        <boxGeometry args={[0.04, 0.11, 0.28]} />
        <meshBasicMaterial color="#FF3B4D" />
      </mesh>
      {/* Wheels */}
      {[
        [-0.82, -0.08, 0.58],
        [0.82, -0.08, 0.58],
        [-0.82, -0.08, -0.58],
        [0.82, -0.08, -0.58],
      ].map((pos, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            if (el) wheelRefs.current[idx] = el;
          }}
          position={pos as [number, number, number]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry args={[0.29, 0.29, 0.22, 20]} />
          <meshStandardMaterial color="#0A0F18" roughness={0.6} metalness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

function WaveRing({
  delay,
  color,
  maxRadius = 4.2,
  speed = 0.65,
  y = -0.68,
}: {
  delay: number;
  color: string;
  maxRadius?: number;
  speed?: number;
  y?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const progress = ((state.clock.elapsedTime * speed + delay) % 1);
    const radius = 0.5 + progress * maxRadius;
    ref.current.scale.set(radius, radius, 1);
    const mat = ref.current.material as THREE.MeshBasicMaterial;
    mat.opacity = (1 - progress) * 0.72;
  });

  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[0.15, y, 0]}>
      <ringGeometry args={[0.88, 0.96, 48]} />
      <meshBasicMaterial color={color} transparent opacity={0.5} side={THREE.DoubleSide} />
    </mesh>
  );
}

function DetectionWorld({ phase }: { phase: DetectionPhase }) {
  const pinGroupRef = useRef<THREE.Group>(null);
  const beaconRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (pinGroupRef.current) {
      const targetY = phase >= 3 ? 1.72 + Math.sin(state.clock.elapsedTime * 3) * 0.08 : 4.2;
      const targetScale = phase >= 3 ? 0.78 : 0.01;
      pinGroupRef.current.position.y = THREE.MathUtils.lerp(pinGroupRef.current.position.y, targetY, delta * 5);
      const s = THREE.MathUtils.lerp(pinGroupRef.current.scale.x, targetScale, delta * 5);
      pinGroupRef.current.scale.setScalar(s);
    }
    if (beaconRef.current) {
      const show = phase >= 3 ? 0.25 + Math.sin(state.clock.elapsedTime * 5) * 0.12 : 0;
      const mat = beaconRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, show, delta * 5);
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 8, 6]} intensity={1.3} />
      <pointLight position={[0, 3, 2]} intensity={18} color={phase >= 3 ? '#FF3B4D' : '#00D4FF'} distance={14} />

      <DigitalRoad moving={phase === 0} />
      <StylizedVehicle phase={phase} />

      {/* Sensor checkpoint obstacle marker (non-graphic abstract barrier) */}
      {phase >= 1 && (
        <mesh position={[1.95, -0.35, 0]}>
          <octahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial
            color={phase >= 3 ? '#FF3B4D' : '#F59E0B'}
            emissive={phase >= 3 ? '#FF3B4D' : '#F59E0B'}
            emissiveIntensity={1.0}
            wireframe
          />
        </mesh>
      )}

      {/* Phase 2: Sensor evaluation cyan/amber waves */}
      {phase === 2 && (
        <>
          <WaveRing delay={0} color="#00D4FF" maxRadius={3.4} speed={0.85} />
          <WaveRing delay={0.33} color="#00D4FF" maxRadius={3.4} speed={0.85} />
          <WaveRing delay={0.66} color="#F59E0B" maxRadius={3.4} speed={0.85} />
        </>
      )}

      {/* Phase 3+: Vertical red emergency alert beam + GPS Pin */}
      <mesh ref={beaconRef} position={[0.15, 0.7, 0]}>
        <cylinderGeometry args={[0.65, 1.35, 2.8, 28, 1, true]} />
        <meshBasicMaterial color="#FF3B4D" transparent opacity={0} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <group ref={pinGroupRef} position={[0.15, 4.2, 0]} scale={0.01}>
        <GpsPin3D color="#FF3B4D" pulse={false} />
      </group>

      {/* Phase 4: Expanding notification broadcast waves + remote responder nodes */}
      {phase === 4 && (
        <>
          <WaveRing delay={0} color="#FF3B4D" maxRadius={6.2} speed={0.55} />
          <WaveRing delay={0.33} color="#00D4FF" maxRadius={6.2} speed={0.55} />
          <WaveRing delay={0.66} color="#FF3B4D" maxRadius={6.2} speed={0.55} />

          {[
            [-4.1, 0.3, -2.0],
            [4.3, 0.3, -1.8],
            [3.2, 0.3, 2.1],
          ].map((pos, i) => (
            <group key={i} position={pos as [number, number, number]}>
              <mesh>
                <sphereGeometry args={[0.24, 18, 18]} />
                <meshBasicMaterial color="#00D4FF" />
              </mesh>
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.95, 0]}>
                <ringGeometry args={[0.35, 0.45, 24]} />
                <meshBasicMaterial color="#00D4FF" side={THREE.DoubleSide} transparent opacity={0.7} />
              </mesh>
            </group>
          ))}
        </>
      )}
    </>
  );
}

export default function AccidentDetection3D() {
  const [phase, setPhase] = useState<DetectionPhase>(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setPhase((prev) => ((prev + 1) % 5) as DetectionPhase);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [playing]);

  const current = PHASES[phase];

  return (
    <div className="glass-panel rounded-3xl overflow-hidden border border-[#00D4FF]/22 shadow-[0_28px_80px_-24px_rgba(0,0,0,0.85)]">
      {/* Top status bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#081526]/90 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span
            className="h-2.5 w-2.5 rounded-full animate-pulse"
            style={{ backgroundColor: current.color }}
          />
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-white">
            3D Simulation · {current.label}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-[#00D4FF]/40 hover:text-white cursor-pointer"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            onClick={() => {
              setPhase(0);
              setPlaying(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-[#00D4FF]/40 hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Replay
          </button>
        </div>
      </div>

      {/* 3D Canvas Stage */}
      <div className="relative h-[340px] sm:h-[390px] w-full bg-gradient-to-b from-[#071324] via-[#06101E] to-[#040B14]">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0.8, 3.35, 8.2], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <DetectionWorld phase={phase} />
        </Canvas>

        {/* Bottom HUD caption inside canvas */}
        <div className="pointer-events-none absolute left-4 bottom-4 right-4 sm:right-auto max-w-md rounded-2xl border border-white/12 bg-[#07111F]/85 px-4 py-3 backdrop-blur-md">
          <p className="text-xs font-semibold text-white">
            Stage {phase + 1} / 5 — {current.label}
          </p>
          <p className="mt-1 text-xs text-slate-300 leading-relaxed">{current.desc}</p>
        </div>
      </div>

      {/* Interactive Phase Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 border-t border-white/10 bg-[#081526]/85 p-3">
        {PHASES.map((item) => {
          const isActive = item.id === phase;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setPhase(item.id);
                setPlaying(false);
              }}
              className={`rounded-xl border px-3 py-2 text-left transition cursor-pointer ${
                isActive
                  ? 'border-[#00D4FF]/50 bg-[#00D4FF]/14 text-white'
                  : 'border-white/8 bg-white/[0.02] text-slate-400 hover:border-white/25 hover:text-white'
              }`}
            >
              <span className="block font-mono text-[10px] opacity-75">0{item.id + 1}</span>
              <span className="block text-[11px] font-semibold truncate">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
