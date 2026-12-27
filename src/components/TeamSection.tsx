import { User } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/crashaid';
import { Reveal, SectionHeading } from './MotionPrimitives';

export function TeamSection() {
  return (
    <section id="about" className="relative py-24 sm:py-32 bg-[#0B1728]/50 hairline-top">
      <div className="pointer-events-none absolute inset-0 section-grid opacity-25" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Team Nextplay"
          title="The People Behind CrashAid."
          description="Built collaboratively by Team Nextplay to combine mobile sensors, real-time cloud infrastructure, open routing APIs, and AI guidance into a cohesive road-safety prototype."
        />

        <div className="mx-auto mt-14 grid max-w-3xl gap-6 sm:grid-cols-2">
          {TEAM_MEMBERS.map((member, idx) => (
            <Reveal key={member.name} delay={idx * 0.08} className="h-full">
              <div className="group glass-panel glass-panel-hover flex h-full flex-col items-center rounded-3xl p-7 text-center">
                {/* Replaceable profile avatar placeholder */}
                <div className="relative">
                  <div
                    className={`flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br ${member.accent} p-[2px] shadow-[0_12px_32px_-12px_rgba(0,212,255,0.45)] transition-transform duration-300 group-hover:scale-105`}
                  >
                    <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-[#091526]">
                      <span className="font-display text-2xl font-extrabold tracking-tight text-white">
                        {member.initials}
                      </span>
                      <User className="mt-0.5 h-3 w-3 text-slate-400" aria-hidden="true" />
                    </div>
                  </div>
                  <span
                    className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border border-[#07111F] bg-[#00D4FF] text-[10px] font-bold text-[#04101D]"
                    title="Team Nextplay"
                  >
                    N
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-bold text-white">{member.name}</h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#66E5FF]">
                  {member.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300/85">
                  {member.focus}
                </p>

                <span className="mt-auto pt-5 text-[10px] font-mono uppercase tracking-widest text-slate-500">
                  Photo Placeholder · Nextplay
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
