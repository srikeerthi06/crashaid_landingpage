import { useRef, type PointerEvent, type ReactNode } from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

interface InteractivePhone3DProps {
  children: ReactNode;
  className?: string;
  baseRotateY?: number;
  baseRotateX?: number;
  maxTilt?: number;
}

/**
 * Adds tactile cursor-driven 3D perspective tilt, depth shadows, and a dynamic
 * specular glass reflection sheen across the smartphone mockup.
 */
export function InteractivePhone3D({
  children,
  className = '',
  baseRotateY = 0,
  baseRotateX = 0,
  maxTilt = 11,
}: InteractivePhone3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const rawX = useMotionValue(baseRotateX);
  const rawY = useMotionValue(baseRotateY);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(25);

  const rotateX = useSpring(rawX, { stiffness: 180, damping: 20, mass: 0.4 });
  const rotateY = useSpring(rawY, { stiffness: 180, damping: 20, mass: 0.4 });
  const smoothGlareX = useSpring(glareX, { stiffness: 180, damping: 24 });
  const smoothGlareY = useSpring(glareY, { stiffness: 180, damping: 24 });

  const glareBg = useMotionTemplate`radial-gradient(circle at ${smoothGlareX}% ${smoothGlareY}%, rgba(255,255,255,0.16), transparent 55%)`;

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawY.set((px - 0.5) * 2 * maxTilt);
    rawX.set(-(py - 0.5) * 2 * (maxTilt * 0.75));
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handlePointerLeave = () => {
    rawX.set(baseRotateX);
    rawY.set(baseRotateY);
    glareX.set(50);
    glareY.set(25);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative ${className}`}
      style={{ perspective: 1300 }}
    >
      <motion.div
        style={{
          rotateX: prefersReduced ? 0 : rotateX,
          rotateY: prefersReduced ? 0 : rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative"
      >
        {children}

        {/* Dynamic glass specular reflection overlay */}
        {!prefersReduced && (
          <motion.div
            style={{ background: glareBg }}
            className="pointer-events-none absolute inset-[6px] rounded-[2.2rem] mix-blend-screen opacity-80"
            aria-hidden="true"
          />
        )}
      </motion.div>
    </div>
  );
}
