import { BellOff, ClockAlert, MapPinOff, PhoneOff } from 'lucide-react';
import { PROBLEMS } from '../data/crashaid';
import { Reveal, SectionHeading } from './MotionPrimitives';

const ICON_MAP = {
  PhoneOff,
  BellOff,
  MapPinOff,
  ClockAlert,
};

export function ProblemSection() {
  return (
    <section className="relative py-24 sm:py-28 bg-[#0B1728]/55 hairline-top">
      <div className="pointer-events-none absolute inset-0 section-grid opacity-30" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="The Problem"
          title="An Accident Can Happen in Seconds. Help Shouldn't Be Delayed."
          description="The gap between impact and emergency assistance is shaped by four critical breakdowns that CrashAid is designed to address."
          accent="emergency"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROBLEMS.map((problem, idx) => {
            const Icon = ICON_MAP[problem.icon];
            const isEmergency = problem.accent === 'emergency';

            return (
              <Reveal key={problem.id} delay={idx * 0.08} className="h-full">
                <div className="group glass-panel glass-panel-hover relative flex h-full flex-col rounded-2xl p-6 overflow-hidden">
                  <div
                    className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${
                      isEmergency ? 'bg-[#FF3B4D]/22' : 'bg-[#00D4FF]/20'
                    }`}
                  />
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl border ${
                        isEmergency
                          ? 'border-[#FF3B4D]/30 bg-[#FF3B4D]/12 text-[#FF6B79]'
                          : 'border-[#00D4FF]/28 bg-[#00D4FF]/12 text-[#00D4FF]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold tracking-widest text-slate-500">
                      {problem.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-white">{problem.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300/85">
                    {problem.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
