import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function createShieldShape(scale = 1): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(0, 1.35 * scale);
  s.bezierCurveTo(0.45 * scale, 1.18 * scale, 0.85 * scale, 1.05 * scale, 1.05 * scale, 0.92 * scale);
  s.lineTo(1.05 * scale, 0.1 * scale);
  s.bezierCurveTo(1.05 * scale, -0.68 * scale, 0.56 * scale, -1.16 * scale, 0, -1.42 * scale);
  s.bezierCurveTo(-0.56 * scale, -1.16 * scale, -1.05 * scale, -0.68 * scale, -1.05 * scale, 0.1 * scale);
  s.lineTo(-1.05 * scale, 0.92 * scale);
  s.bezierCurveTo(-0.85 * scale, 1.05 * scale, -0.45 * scale, 1.18 * scale, 0, 1.35 * scale);
  return s;
}

export function EmergencyShield3D({
  accent = '#00D4FF',
  innerSymbol = 'pin',
  scale = 1,
  rotationSpeed = 0.35,
}: {
  accent?: string;
  innerSymbol?: 'pin' | 'cross' | 'none';
  scale?: number;
  rotationSpeed?: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const { outerGeo, innerGeo, rimGeo } = useMemo(() => {
    const outer = createShieldShape(1);
    const inner = createShieldShape(0.84);
    const frame = createShieldShape(1);
    frame.holes.push(createShieldShape(0.86));

    const outerGeometry = new THREE.ExtrudeGeometry(outer, {
      depth: 0.14,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.04,
      bevelThickness: 0.04,
    });
    outerGeometry.center();

    const innerGeometry = new THREE.ExtrudeGeometry(inner, {
      depth: 0.08,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.02,
      bevelThickness: 0.02,
    });
    innerGeometry.center();

    const rimGeometry = new THREE.ExtrudeGeometry(frame, {
      depth: 0.22,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.025,
      bevelThickness: 0.025,
    });
    rimGeometry.center();

    return { outerGeo: outerGeometry, innerGeo: innerGeometry, rimGeo: rimGeometry };
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * rotationSpeed;
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.1) * 0.08;
  });

  return (
    <group ref={groupRef} scale={scale}>
      {/* Main dark glass shield core */}
      <mesh geometry={outerGeo}>
        <meshPhysicalMaterial
          color="#091B33"
          metalness={0.55}
          roughness={0.22}
          transmission={0.2}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* Luminous beveled shield rim */}
      <mesh geometry={rimGeo}>
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={1.15}
          metalness={0.7}
          roughness={0.18}
        />
      </mesh>

      {/* Subtle recessed inner plate */}
      <mesh geometry={innerGeo} position={[0, 0, 0.05]}>
        <meshStandardMaterial color="#051020" metalness={0.3} roughness={0.5} />
      </mesh>

      {/* Front glowing symbol */}
      {innerSymbol === 'pin' && (
        <group position={[0, 0.05, 0.18]} scale={0.75}>
          <GpsPin3D color="#FF3B4D" pulse={false} />
        </group>
      )}
      {innerSymbol === 'cross' && (
        <group position={[0, 0.02, 0.2]}>
          <MedicalCross3D color="#FF3B4D" scale={0.9} />
        </group>
      )}

      {/* Subtle outer halo ring */}
      <mesh rotation={[0, 0, 0]} position={[0, 0, -0.1]}>
        <torusGeometry args={[1.65, 0.015, 16, 64]} />
        <meshBasicMaterial color={accent} transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

export function GpsPin3D({
  color = '#FF3B4D',
  scale = 1,
  pulse = true,
}: {
  color?: string;
  scale?: number;
  pulse?: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ref.current && pulse) {
      ref.current.position.y = Math.sin(t * 2.1) * 0.06;
    }
    if (ringRef.current && pulse) {
      const s = 1 + ((t * 0.85) % 1) * 1.1;
      ringRef.current.scale.set(s, s, 1);
      const mat = ringRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - ((t * 0.85) % 1)) * 0.65;
    }
  });

  return (
    <group ref={ref} scale={scale}>
      {/* Pin head */}
      <mesh position={[0, 0.22, 0]}>
        <sphereGeometry args={[0.38, 28, 28]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.85}
          metalness={0.35}
          roughness={0.22}
        />
      </mesh>
      {/* Pin cone tail */}
      <mesh position={[0, -0.26, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.32, 0.62, 24]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.6}
          metalness={0.35}
          roughness={0.28}
        />
      </mesh>
      {/* Glowing white core center */}
      <mesh position={[0, 0.22, 0.29]}>
        <sphereGeometry args={[0.14, 18, 18]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>
      {pulse && (
        <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.58, 0]}>
          <ringGeometry args={[0.28, 0.36, 32]} />
          <meshBasicMaterial color={color} transparent opacity={0.5} side={THREE.DoubleSide} />
        </mesh>
      )}
    </group>
  );
}

export function MedicalCross3D({ color = '#FF3B4D', scale = 1 }: { color?: string; scale?: number }) {
  return (
    <group scale={scale}>
      <mesh>
        <boxGeometry args={[0.28, 0.88, 0.14]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.95}
          metalness={0.3}
          roughness={0.2}
        />
      </mesh>
      <mesh>
        <boxGeometry args={[0.88, 0.28, 0.14]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.95}
          metalness={0.3}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

export function ParticleField3D({
  count = 160,
  spread = 10,
  color = '#00D4FF',
  secondaryColor = '#FF3B4D',
  size = 0.045,
}: {
  count?: number;
  spread?: number;
  color?: string;
  secondaryColor?: string;
  size?: number;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color(color);
    const c2 = new THREE.Color(secondaryColor);

    // Deterministic pseudo-random distribution for clean hydration/renders
    let seed = 42;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rand() - 0.5) * spread;
      pos[i * 3 + 1] = (rand() - 0.5) * spread * 0.72;
      pos[i * 3 + 2] = (rand() - 0.5) * spread * 0.65;

      const mix = rand() > 0.8 ? c2 : c1;
      col[i * 3] = mix.r;
      col[i * 3 + 1] = mix.g;
      col[i * 3 + 2] = mix.b;
    }

    return { positions: pos, colors: col };
  }, [count, spread, color, secondaryColor]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.025;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.06) * 0.04;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        vertexColors
        transparent
        opacity={0.72}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}
