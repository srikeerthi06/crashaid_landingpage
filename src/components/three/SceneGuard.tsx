import { Component, useEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';

let cachedWebGLSupport: boolean | null = null;

export function hasWebGLSupport(): boolean {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    cachedWebGLSupport = Boolean(gl);
    return cachedWebGLSupport;
  } catch {
    cachedWebGLSupport = false;
    return false;
  }
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully degrade to fallback visuals when WebGL fails.
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface LazySceneProps {
  children: ReactNode;
  fallback: ReactNode;
  className?: string;
  rootMargin?: string;
  eager?: boolean;
}

/**
 * Defers mounting heavy WebGL canvases until the container approaches the viewport,
 * degrades cleanly if WebGL is unavailable, and honors prefers-reduced-motion.
 */
export function LazyScene({
  children,
  fallback,
  className = '',
  rootMargin = '220px',
  eager = false,
}: LazySceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldRender, setShouldRender] = useState(eager);
  const [webglOk, setWebglOk] = useState(true);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setWebglOk(hasWebGLSupport());
  }, []);

  useEffect(() => {
    if (eager || shouldRender) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldRender(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [eager, rootMargin, shouldRender]);

  if (!webglOk || prefersReduced) {
    return <div className={className}>{fallback}</div>;
  }

  return (
    <div ref={containerRef} className={className}>
      {shouldRender ? (
        <SceneErrorBoundary fallback={fallback}>{children}</SceneErrorBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}
