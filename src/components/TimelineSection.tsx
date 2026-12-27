import { Suspense, lazy, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, BellRing, HeartPulse, MapPin, Radar, Timer } from 'lucide-react';
import { TIMELINE_STEPS } from '../data/crashaid';
import { Reveal, SectionHeading } from './MotionPrimitives';
import { LazyScene } from './three/SceneGuard';

const AccidentDetection3D = lazy(() => import('./three/AccidentDetection3D'));

const STEP_ICONS = {
  Radar,
  Activity,
  Timer,
  MapPin,
  BellRing,
  HeartPulse,
};

export function TimelineSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="how-it-works" className="relative py-24 sm:py-32 hairline-top overflow-hidden">
      <div className="pointer-events-none absolute right-0 top-1/3 h-[420px] w-[420px] rounded-full bg-[#FF3B4D]/8 blur-[110px]" />
      <div className="pointer-events-none absolute left-0 bottom-0 h-[360px] w-[360px] rounded-full bg-[#00D4FF]/8 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="From Detection to Assistance."
          description="A transparent, six-stage pipeline designed to validate potential crashes, protect against false alarms, and surface critical help fast."
        />

        {/* Desktop interactive horizontal stepper + vertical list on mobile */}
        <div className="mt-16">
          {/* Desktop Top Connecting Track */}
          <div className="hidden lg:block relative mb-10 px-6">
            <div className="absolute left-12 right-12 top-6 h-[2px] bg-white/10" />
            <motion.div
              className="absolute left-12 top-6 h-[2px] bg-gradient-to-r from-[#00D4FF] via-[#FF3B4D] to-[#00D4FF]"
              initial={false}
              animate={{ width: `calc(${(activeIndex / (TIMELINE_STEPS.length - 1)) * 100}% - 3rem)` }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{ maxWidth: 'calc(100% - 6rem)' }}
            />
            <div className="relative grid grid-cols-6 gap-4">
              {TIMELINE_STEPS.map((step, idx) => {
                const Icon = STEP_ICONS[step.icon];
                const isActive = idx === activeIndex;
                const isPassed = idx <= activeIndex;

                return (
                  <button
                    key={step.step}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="group flex flex-col items-center text-center cursor-pointer focus:outline-none"
                  >
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition-all duration-300 ${
                        isActive
                          ? idx === 2
                            ? 'border-[#FF3B4D] bg-[#FF3B4D]/20 text-[#FF6B79] shadow-[0_0_28px_rgba(255,59,77,0.4)] scale-110'
                            : 'border-[#00D4FF] bg-[#00D4FF]/20 text-[#66E5FF] shadow-[0_0_28px_rgba(0,212,255,0.4)] scale-110'
                          : isPassed
                          ? 'border-[#00D4FF]/45 bg-[#0B1728] text-[#00D4FF]'
                          : 'border-white/12 bg-[#0B1728] text-slate-400 group-hover:border-white/30 group-hover:text-white'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="mt-3 font-mono text-[11px] font-semibold text-slate-400">
                      STEP {step.step}
                    </span>
                    <span
                      className={`mt-1 text-sm font-bold transition-colors ${
                        isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'
                      }`}
                    >
                      {step.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* All 6 Steps Cards Grid */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TIMELINE_STEPS.map((step, idx) => {
              const Icon = STEP_ICONS[step.icon];
              const isActive = idx === activeIndex;
              const isConfirm = idx === 2;

              return (
                <Reveal key={step.step} delay={idx * 0.06}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`group flex h-full w-full flex-col rounded-2xl border p-6 text-left transition-all duration-300 cursor-pointer ${
                      isActive
                        ? isConfirm
                          ? 'border-[#FF3B4D]/55 bg-[#160D17]/80 shadow-[0_18px_45px_-20px_rgba(255,59,77,0.35)]'
                          : 'border-[#00D4FF]/50 bg-[#0D1E35]/85 shadow-[0_18px_45px_-20px_rgba(0,212,255,0.28)]'
                        : 'glass-panel hover:border-[#00D4FF]/30'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                            isConfirm
                              ? 'border-[#FF3B4D]/35 bg-[#FF3B4D]/12 text-[#FF6B79]'
                              : 'border-[#00D4FF]/30 bg-[#00D4FF]/12 text-[#00D4FF]'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="font-mono text-xs font-semibold text-slate-400">
                          {step.step}
                        </span>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                          isConfirm
                            ? 'bg-[#FF3B4D]/15 text-[#FF6B79]'
                            : 'bg-[#00D4FF]/12 text-[#66E5FF]'
                        }`}
                      >
                        {step.badge}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-white">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300/90">
                      {step.detail}
                    </p>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Interactive 3D Accident Detection Visual Sequence */}
        <Reveal delay={0.14} className="mt-16">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF6B79]">
                Interactive 3D Sequence
              </p>
              <h3 className="mt-1 text-2xl font-bold text-white">
                How Crash Detection Triggers Emergency Signals
              </h3>
            </div>
            <p className="text-xs text-slate-400 max-w-sm">
              Non-graphic illustrative simulation showing sensor waves, alert activation, GPS pin lock, and signal broadcast.
            </p>
          </div>
          <LazyScene
            fallback={
              <div className="glass-panel rounded-3xl p-10 text-center text-sm text-slate-400">
                Interactive 3D accident detection simulation unavailable on this device.
              </div>
            }
          >
            <Suspense
              fallback={
                <div className="glass-panel h-[420px] rounded-3xl animate-pulse" />
              }
            >
              <AccidentDetection3D />
            </Suspense>
          </LazyScene>
        </Reveal>
      </div>
    </section>
  );
}
