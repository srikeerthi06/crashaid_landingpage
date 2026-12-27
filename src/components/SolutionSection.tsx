import { Suspense, lazy } from 'react';
import { Activity, ArrowRight, CheckCircle2, ShieldAlert, Siren } from 'lucide-react';
import { SOLUTION_PILLARS } from '../data/crashaid';
import { Reveal, SectionHeading } from './MotionPrimitives';
import { LazyScene } from './three/SceneGuard';

const PillarsScene3D = lazy(() => import('./three/PillarsScene3D'));

const PILLAR_ICONS = {
  ShieldAlert,
  Activity,
  Siren,
};

export function SolutionSection() {
  return (
    <section className="relative py-24 sm:py-32 hairline-top overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[480px] w-[760px] rounded-full bg-[#00D4FF]/6 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our Solution"
          title="One Platform. Three Powerful Actions."
          description="CrashAid brings proactive road reporting, sensor-driven crash detection, and coordinated emergency response together inside a single smartphone experience."
        />

        {/* Horizontal connected flow indicator */}
        <Reveal delay={0.12} className="mt-12 flex items-center justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-[#00D4FF]/20 bg-[#0B1728]/80 px-6 py-3 backdrop-blur-md">
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.14em] text-[#00D4FF]">
              <span className="h-2 w-2 rounded-full bg-[#00D4FF]" /> PREVENT
            </span>
            <ArrowRight className="h-4 w-4 text-slate-500" />
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.14em] text-[#FF6B79]">
              <span className="h-2 w-2 rounded-full bg-[#FF3B4D]" /> DETECT
            </span>
            <ArrowRight className="h-4 w-4 text-slate-500" />
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.14em] text-[#66E5FF]">
              <span className="h-2 w-2 rounded-full bg-[#00D4FF]" /> RESPOND
            </span>
          </div>
        </Reveal>

        {/* Interactive 3D Prevent -> Detect -> Respond floating objects */}
        <Reveal delay={0.14} className="mt-10">
          <LazyScene
            fallback={
              <div className="h-[180px] rounded-3xl border border-[#00D4FF]/16 bg-[#071528]/70 flex items-center justify-center text-xs uppercase tracking-[0.2em] text-slate-400">
                Prevent · Detect · Respond
              </div>
            }
          >
            <Suspense
              fallback={
                <div className="h-[220px] sm:h-[260px] rounded-3xl border border-[#00D4FF]/16 bg-[#071528]/70 animate-pulse" />
              }
            >
              <PillarsScene3D />
            </Suspense>
          </LazyScene>
        </Reveal>

        {/* Three large connected panels */}
        <div className="relative mt-8 grid gap-6 lg:grid-cols-3">
          {/* Connecting line on desktop */}
          <div
            className="pointer-events-none hidden lg:block absolute left-16 right-16 top-14 h-[1px] bg-gradient-to-r from-[#00D4FF]/40 via-[#FF3B4D]/45 to-[#00D4FF]/40"
            aria-hidden="true"
          />

          {SOLUTION_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.icon];
            const isEmergency = pillar.accent === 'emergency';

            return (
              <Reveal key={pillar.phase} delay={idx * 0.1} className="h-full">
                <div className="group glass-panel glass-panel-hover relative flex h-full flex-col rounded-3xl p-8">
                  <div
                    className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] rounded-t-3xl ${
                      isEmergency
                        ? 'bg-gradient-to-r from-transparent via-[#FF3B4D]/75 to-transparent'
                        : 'bg-gradient-to-r from-transparent via-[#00D4FF]/70 to-transparent'
                    }`}
                  />

                  <div className="flex items-center justify-between">
                    <div
                      className={`relative z-10 flex h-13 w-13 items-center justify-center rounded-2xl border ${
                        isEmergency
                          ? 'border-[#FF3B4D]/35 bg-[#190D16] text-[#FF6B79] shadow-[0_0_24px_rgba(255,59,77,0.2)]'
                          : 'border-[#00D4FF]/35 bg-[#081A2E] text-[#00D4FF] shadow-[0_0_24px_rgba(0,212,255,0.18)]'
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-mono text-sm font-semibold text-slate-500">
                      {pillar.step}
                    </span>
                  </div>

                  <div className="mt-7">
                    <p
                      className={`text-xs font-bold uppercase tracking-[0.2em] ${
                        isEmergency ? 'text-[#FF6B79]' : 'text-[#00D4FF]'
                      }`}
                    >
                      {pillar.phase}
                    </p>
                    <h3 className="mt-2 text-2xl font-bold text-white">{pillar.subtitle}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                      {pillar.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                    {pillar.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isEmergency ? 'text-[#FF6B79]' : 'text-[#00D4FF]'
                          }`}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
