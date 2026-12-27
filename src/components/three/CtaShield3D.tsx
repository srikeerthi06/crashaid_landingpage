import { Canvas } from '@react-three/fiber';
import { EmergencyShield3D, ParticleField3D } from './ShieldGeometry';

export default function CtaShield3D() {
  return (
    <Canvas
      dpr={[1, 1.4]}
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full pointer-events-none"
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.45} />
      <pointLight position={[3, 3, 4]} intensity={16} color="#00D4FF" distance={14} />
      <pointLight position={[-3, -2, 3]} intensity={12} color="#FF3B4D" distance={12} />

      <ParticleField3D count={100} spread={12} color="#00D4FF" secondaryColor="#FF3B4D" size={0.05} />
      <group position={[0, 0, -0.8]}>
        <EmergencyShield3D accent="#00D4FF" innerSymbol="pin" scale={1.38} rotationSpeed={0.22} />
      </group>
    </Canvas>
  );
}
