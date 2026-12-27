import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { PROGRESS_STATS, PROTOTYPE_CAPABILITIES } from '../data/crashaid';
import { Reveal, SectionHeading } from './MotionPrimitives';

function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 1200;
    const startTime = performance.now();

    let rafId = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-mono">
      {prefix}
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export function ImpactSection() {
  return (
    <section className="relative py-24 sm:py-32 hairline-top overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[320px] w-[700px] rounded-full bg-[#00D4FF]/7 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Prototype Progress"
          title="Built to Make a Difference."
          description="Current verified prototype milestones reflecting implemented capabilities — presented transparently as prototype progress rather than real-world clinical or field validation."
        />

        {/* Animated metrics row */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRESS_STATS.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 0.08} className="h-full">
              <div className="glass-panel glass-panel-hover flex h-full flex-col rounded-2xl p-6 text-center sm:text-left">
                <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  <AnimatedCounter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </p>
                <p className="mt-2 text-sm font-semibold text-[#66E5FF]">{stat.label}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{stat.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Prototype Capabilities list */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {PROTOTYPE_CAPABILITIES.map((cap, idx) => (
            <Reveal key={cap.title} delay={idx * 0.07}>
              <div className="glass-card-subtle flex items-start gap-4 rounded-2xl p-6">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#00D4FF]/30 bg-[#00D4FF]/12 text-[#00D4FF]">
                  <CheckCircle2 className="h-4.5 w-4.5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-white">{cap.title}</h3>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-slate-300">
                      Prototype Capability
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300/88">
                    {cap.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Explicit disclaimer */}
        <Reveal delay={0.18} className="mt-8">
          <div className="flex items-start gap-3 rounded-2xl border border-amber-400/25 bg-amber-400/[0.06] px-5 py-4 text-xs sm:text-sm text-amber-100/90">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            <p className="leading-relaxed">
              <strong className="font-semibold text-amber-200">Transparency Note:</strong> Figures
              and capabilities above describe the current working prototype and test suite. They are
              not independently validated real-world outcomes. CrashAid is not officially integrated
              with government emergency dispatch services, and real-world crash-detection accuracy
              and response-time improvements require further field testing.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
