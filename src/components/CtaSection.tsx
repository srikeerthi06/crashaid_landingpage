import { Suspense, lazy } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import { LazyScene } from './three/SceneGuard';

const CtaShield3D = lazy(() => import('./three/CtaShield3D'));

export function CtaSection() {
  return (
    <section className="relative py-24 sm:py-28 hairline-top overflow-hidden">
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-[#00D4FF]/25 bg-gradient-to-br from-[#0D213B] via-[#09172A] to-[#1A0D18] px-6 py-16 text-center sm:px-14 sm:py-20 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85)]">
            {/* Subtle radial glow accents */}
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#00D4FF]/18 blur-[90px]" />
            <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[#FF3B4D]/18 blur-[90px]" />

            {/* Slowly rotating glowing 3D emergency shield behind headline */}
            <div className="pointer-events-none absolute inset-0 opacity-45">
              <LazyScene fallback={null} className="h-full w-full">
                <Suspense fallback={null}>
                  <CtaShield3D />
                </Suspense>
              </LazyScene>
            </div>

            <div className="relative z-10 mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#66E5FF]">
                Prevent · Detect · Respond
              </span>

              <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.1]">
                Be Ready. Stay Connected.
                <br />
                <span className="text-gradient-cyan">Save Lives.</span>
              </h2>

              <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
                Join us in building a safer and more responsive road-safety ecosystem powered by
                modern smartphone sensors, real-time tracking, and accessible AI first-aid.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <a
                  href="#features"
                  className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#00D4FF] px-7 py-3.5 text-sm font-semibold text-[#04101D] shadow-[0_0_30px_rgba(0,212,255,0.32)] transition hover:bg-[#41E0FF]"
                >
                  Explore CrashAid
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/18 bg-white/[0.06] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-[#00D4FF]/45 hover:bg-white/[0.1]"
                >
                  <Mail className="h-4 w-4 text-[#00D4FF]" />
                  Contact Our Team
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
