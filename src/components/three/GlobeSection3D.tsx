import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function latLngToVec3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

const SIGNAL_ROUTES: Array<{ from: [number, number]; to: [number, number]; color: string }> = [
  { from: [17.38, 78.48], to: [19.07, 72.87], color: '#FF3B4D' }, // Hyderabad -> Mumbai
  { from: [17.38, 78.48], to: [12.97, 77.59], color: '#00D4FF' }, // Hyderabad -> Bengaluru
  { from: [28.61, 77.2], to: [22.57, 88.36], color: '#00D4FF' }, // Delhi -> Kolkata
  { from: [51.5, -0.12], to: [48.85, 2.35], color: '#00D4FF' }, // London -> Paris
  { from: [40.71, -74.0], to: [37.77, -122.41], color: '#FF3B4D' }, // NYC -> SF
  { from: [1.35, 103.81], to: [35.67, 139.65], color: '#00D4FF' }, // Singapore -> Tokyo
  { from: [25.2, 55.27], to: [17.38, 78.48], color: '#00D4FF' }, // Dubai -> Hyderabad
];

const GPS_NODES: Array<{ coords: [number, number]; type: 'alert' | 'hospital' }> = [
  { coords: [17.38, 78.48], type: 'alert' },
  { coords: [19.07, 72.87], type: 'hospital' },
  { coords: [12.97, 77.59], type: 'hospital' },
  { coords: [28.61, 77.2], type: 'hospital' },
  { coords: [22.57, 88.36], type: 'hospital' },
  { coords: [51.5, -0.12], type: 'hospital' },
  { coords: [48.85, 2.35], type: 'hospital' },
  { coords: [40.71, -74.0], type: 'alert' },
  { coords: [37.77, -122.41], type: 'hospital' },
  { coords: [1.35, 103.81], type: 'hospital' },
  { coords: [35.67, 139.65], type: 'hospital' },
  { coords: [25.2, 55.27], type: 'hospital' },
];

function SignalArc({
  from,
  to,
  color,
  radius,
  speedOffset,
}: {
  from: [number, number];
  to: [number, number];
  color: string;
  radius: number;
  speedOffset: number;
}) {
  const pulseRef = useRef<THREE.Mesh>(null);

  const { curve, tubeGeo } = useMemo(() => {
    const p1 = latLngToVec3(from[0], from[1], radius);
    const p2 = latLngToVec3(to[0], to[1], radius);
    const distance = p1.distanceTo(p2);
    const mid = p1.clone().add(p2).multiplyScalar(0.5);
    mid.normalize().multiplyScalar(radius + Math.max(0.32, distance * 0.28));

    const c = new THREE.QuadraticBezierCurve3(p1, mid, p2);
    return { curve: c, tubeGeo: new THREE.TubeGeometry(c, 40, 0.014, 8, false) };
  }, [from, to, radius]);

  useFrame((state) => {
    if (!pulseRef.current) return;
    const t = (state.clock.elapsedTime * 0.35 + speedOffset) % 1;
    pulseRef.current.position.copy(curve.getPointAt(t));
  });

  return (
    <group>
      <mesh geometry={tubeGeo}>
        <meshBasicMaterial color={color} transparent opacity={0.55} />
      </mesh>
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
    </group>
  );
}

function GlobeMesh() {
  const globeRef = useRef<THREE.Group>(null);
  const radius = 2.05;

  // Fibonacci lattice surface dots representing global network coverage
  const dotPositions = useMemo(() => {
    const count = 950;
    const positions = new Float32Array(count * 3);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      positions[i * 3] = Math.cos(theta) * r * (radius + 0.015);
      positions[i * 3 + 1] = y * (radius + 0.015);
      positions[i * 3 + 2] = Math.sin(theta) * r * (radius + 0.015);
    }
    return positions;
  }, [radius]);

  useFrame((_, delta) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.14;
    }
  });

  return (
    <group ref={globeRef} rotation={[0.25, -1.6, 0.08]}>
      {/* Inner dark navy Earth core */}
      <mesh>
        <sphereGeometry args={[radius, 48, 48]} />
        <meshPhysicalMaterial
          color="#06162A"
          metalness={0.35}
          roughness={0.55}
          emissive="#041226"
          emissiveIntensity={0.4}
        />
      </mesh>

      {/* Subtle latitude/longitude grid wireframe */}
      <mesh>
        <sphereGeometry args={[radius + 0.008, 28, 18]} />
        <meshBasicMaterial color="#00D4FF" wireframe transparent opacity={0.11} />
      </mesh>

      {/* Dot matrix shell */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dotPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.028} color="#38BDF8" transparent opacity={0.55} depthWrite={false} />
      </points>

      {/* Atmospheric rim glow */}
      <mesh>
        <sphereGeometry args={[radius * 1.13, 36, 36]} />
        <meshBasicMaterial color="#00D4FF" transparent opacity={0.06} side={THREE.BackSide} />
      </mesh>

      {/* GPS Pins & Hospital Hubs */}
      {GPS_NODES.map((node, i) => {
        const pos = latLngToVec3(node.coords[0], node.coords[1], radius + 0.03);
        const col = node.type === 'alert' ? '#FF3B4D' : '#00D4FF';
        return (
          <group key={i} position={pos}>
            <mesh>
              <sphereGeometry args={[node.type === 'alert' ? 0.068 : 0.048, 14, 14]} />
              <meshBasicMaterial color={col} />
            </mesh>
            <mesh>
              <sphereGeometry args={[node.type === 'alert' ? 0.125 : 0.088, 12, 12]} />
              <meshBasicMaterial color={col} transparent opacity={0.28} />
            </mesh>
          </group>
        );
      })}

      {/* Animated connecting signal arcs */}
      {SIGNAL_ROUTES.map((route, i) => (
        <SignalArc
          key={i}
          from={route.from}
          to={route.to}
          color={route.color}
          radius={radius + 0.025}
          speedOffset={i * 0.17}
        />
      ))}
    </group>
  );
}

export default function GlobeSection3D() {
  return (
    <div className="relative h-[380px] sm:h-[440px] w-full">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.2, 5.8], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.65} />
        <directionalLight position={[6, 5, 6]} intensity={1.4} color="#CCF7FF" />
        <pointLight position={[-5, -3, 4]} intensity={14} color="#FF3B4D" distance={15} />
        <GlobeMesh />
        <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.55} />
      </Canvas>
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/12 bg-[#07111F]/80 px-3.5 py-1 text-[10px] font-medium text-slate-300 backdrop-blur-md">
        Drag to rotate globe · Illustrative GPS network arcs
      </div>
    </div>
  );
}
