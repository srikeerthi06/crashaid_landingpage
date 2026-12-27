import { Suspense, lazy } from 'react';
import { TECH_STACK } from '../data/crashaid';
import { Reveal, SectionHeading } from './MotionPrimitives';
import { LazyScene } from './three/SceneGuard';

const TechOrbs3D = lazy(() => import('./three/TechOrbs3D'));

export function TechStackSection() {
  return (
    <section id="technology" className="relative py-24 sm:py-32 hairline-top">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Technology Stack"
          title="Powered by Intelligent Technology."
          description="CrashAid combines cross-platform mobile engineering, real-time cloud synchronization, on-device offline storage, open mapping, and AI guidance."
        />

        {/* Floating 3D technology emblems */}
        <Reveal delay={0.1} className="mt-12">
          <LazyScene fallback={null}>
            <Suspense
              fallback={
                <div className="mb-12 h-[220px] rounded-3xl border border-[#00D4FF]/15 bg-[#08172B]/60 animate-pulse" />
              }
            >
              <TechOrbs3D />
            </Suspense>
          </LazyScene>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TECH_STACK.map((tech, idx) => (
            <Reveal key={tech.name} delay={idx * 0.05} className="h-full">
              <div className="group glass-panel glass-panel-hover flex h-full flex-col rounded-2xl p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-[#07111F] font-mono text-sm font-bold tracking-tight transition-transform duration-300 group-hover:scale-105"
                      style={{
                        color: tech.accent,
                        boxShadow: `0 0 24px -10px ${tech.accent}66`,
                      }}
                    >
                      {tech.code}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">{tech.name}</h3>
                      <p className="text-xs font-medium text-slate-400">{tech.category}</p>
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-300/88">{tech.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
