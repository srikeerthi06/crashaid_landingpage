import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Hospital,
  MapPin,
  ShieldCheck,
  Siren,
  Sparkles,
  Users,
} from 'lucide-react';
import { APP_SCREENS, type AppScreenId } from '../data/crashaid';
import { PhoneMockup } from './PhoneMockup';
import { InteractivePhone3D } from './InteractivePhone3D';
import { SectionHeading } from './MotionPrimitives';

const SCREEN_ICONS: Record<AppScreenId, typeof ShieldCheck> = {
  home: ShieldCheck,
  sos: Siren,
  tracking: MapPin,
  hospitals: Hospital,
  firstaid: Sparkles,
  contacts: Users,
};

export function AppPreviewSection() {
  const [selectedId, setSelectedId] = useState<AppScreenId>('home');
  const activeScreen = APP_SCREENS.find((s) => s.id === selectedId) ?? APP_SCREENS[0];

  return (
    <section className="relative py-24 sm:py-32 bg-[#0B1728]/55 hairline-top overflow-hidden">
      <div className="pointer-events-none absolute left-1/4 top-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-[#00D4FF]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Application Preview"
          title="Safety, Designed for Your Pocket."
          description="Explore illustrative interface previews from the CrashAid mobile application across monitoring, SOS alerts, mapping, hospital care, and AI first-aid."
        />

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-12">
          {/* Left selector list */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3">
              {APP_SCREENS.map((screen) => {
                const Icon = SCREEN_ICONS[screen.id];
                const isSelected = screen.id === selectedId;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    onClick={() => setSelectedId(screen.id)}
                    className={`flex items-center gap-2.5 rounded-2xl border px-3.5 py-3 text-left transition-all cursor-pointer ${
                      isSelected
                        ? screen.id === 'sos'
                          ? 'border-[#FF3B4D]/55 bg-[#FF3B4D]/12 text-white shadow-[0_0_24px_rgba(255,59,77,0.2)]'
                          : 'border-[#00D4FF]/55 bg-[#00D4FF]/12 text-white shadow-[0_0_24px_rgba(0,212,255,0.18)]'
                        : 'border-white/10 bg-[#0B1728]/65 text-slate-300 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isSelected
                          ? screen.id === 'sos'
                            ? 'text-[#FF6B79]'
                            : 'text-[#00D4FF]'
                          : 'text-slate-400'
                      }`}
                    />
                    <span className="text-xs sm:text-sm font-semibold truncate">
                      {screen.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active screen description card */}
            <div className="mt-6 glass-panel rounded-3xl p-6 sm:p-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeScreen.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <span className="inline-flex items-center rounded-full border border-[#00D4FF]/25 bg-[#00D4FF]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#66E5FF]">
                    {activeScreen.label}
                  </span>
                  <h3 className="mt-4 text-2xl font-bold text-white">{activeScreen.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {activeScreen.description}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                    {activeScreen.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-slate-200">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00D4FF]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              <p className="mt-5 text-[11px] text-slate-400/90 border-t border-white/8 pt-4">
                Note: Screens shown are illustrative product previews, not live mobile app instances.
              </p>
            </div>
          </div>

          {/* Right smartphone display */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex justify-center">
            <div className="relative">
              <div
                className={`pointer-events-none absolute inset-0 -z-10 rounded-full blur-[95px] transition-colors duration-500 ${
                  selectedId === 'sos' ? 'bg-[#FF3B4D]/22' : 'bg-[#00D4FF]/18'
                }`}
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedId}
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <InteractivePhone3D maxTilt={13}>
                    <PhoneMockup screen={selectedId} compact />
                  </InteractivePhone3D>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
