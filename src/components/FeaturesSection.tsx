import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Construction,
  Gauge,
  Hospital,
  Mic,
  Navigation,
  Send,
  Sparkles,
  WifiOff,
} from 'lucide-react';
import { CORE_FEATURES } from '../data/crashaid';
import { Reveal, SectionHeading } from './MotionPrimitives';

const FEATURE_ICONS = {
  Gauge,
  Send,
  Navigation,
  Sparkles,
  Mic,
  Hospital,
  Construction,
  WifiOff,
};

const FILTERS = ['All', 'Detection & SOS', 'Navigation & Care', 'Resilience'] as const;
type FilterType = (typeof FILTERS)[number];

const FILTER_MAP: Record<string, FilterType> = {
  'crash-detection': 'Detection & SOS',
  'smart-sos': 'Detection & SOS',
  'voice-sos': 'Detection & SOS',
  'live-gps': 'Navigation & Care',
  'hospital-discovery': 'Navigation & Care',
  'ai-first-aid': 'Navigation & Care',
  'hazard-reporting': 'Resilience',
  'offline-support': 'Resilience',
};

export function FeaturesSection() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');

  const visibleFeatures =
    activeFilter === 'All'
      ? CORE_FEATURES
      : CORE_FEATURES.filter((f) => FILTER_MAP[f.id] === activeFilter);

  return (
    <section id="features" className="relative py-24 sm:py-32 bg-[#0B1728]/45 hairline-top">
      <div className="pointer-events-none absolute inset-0 section-grid opacity-25" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Core Capabilities"
          title="Everything You Need When It Matters Most."
          description="Eight integrated capabilities built into the CrashAid smartphone platform to monitor, alert, guide, and assist during road emergencies."
        />

        {/* Interactive Filter Tabs */}
        <Reveal delay={0.1} className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {FILTERS.map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`relative isolate rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  isSelected
                    ? 'text-[#04101D]'
                    : 'border border-white/10 bg-[#0B1728]/70 text-slate-300 hover:border-[#00D4FF]/35 hover:text-white'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="featureFilterBg"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 z-0 rounded-full bg-[#00D4FF] shadow-[0_0_24px_rgba(0,212,255,0.35)]"
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            );
          })}
        </Reveal>

        {/* Feature Grid */}
        <motion.div
          layout
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {visibleFeatures.map((feature) => {
            const Icon = FEATURE_ICONS[feature.icon];
            const isEmergency = feature.accent === 'emergency';

            return (
              <motion.article
                layout
                key={feature.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="group glass-panel glass-panel-hover relative flex h-full flex-col rounded-2xl p-6 overflow-hidden"
              >
                <div
                  className={`pointer-events-none absolute -right-12 -bottom-12 h-32 w-32 rounded-full blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${
                    isEmergency ? 'bg-[#FF3B4D]/20' : 'bg-[#00D4FF]/18'
                  }`}
                />

                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${
                      isEmergency
                        ? 'border-[#FF3B4D]/30 bg-[#FF3B4D]/12 text-[#FF6B79]'
                        : 'border-[#00D4FF]/28 bg-[#00D4FF]/12 text-[#00D4FF]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-medium text-slate-300">
                    {feature.tag}
                  </span>
                </div>

                <h3 className="mt-5 text-[1.06rem] font-bold text-white leading-snug">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300/85">
                  {feature.description}
                </p>

                <div className="mt-auto pt-5">
                  <div
                    className={`h-[2px] w-10 rounded-full transition-all duration-300 group-hover:w-20 ${
                      isEmergency ? 'bg-[#FF3B4D]/70' : 'bg-[#00D4FF]/70'
                    }`}
                  />
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
