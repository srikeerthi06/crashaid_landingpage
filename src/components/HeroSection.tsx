import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  BellRing,
  MapPin,
  Play,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { PhoneMockup } from './PhoneMockup';
import { InteractivePhone3D } from './InteractivePhone3D';
import { LazyScene } from './three/SceneGuard';

const HeroScene3D = lazy(() => import('./three/HeroScene3D'));

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden pt-28 pb-20 lg:pt-32 lg:pb-28 flex items-center"
    >
      {/* Cinematic layered backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_72%_40%,rgba(0,212,255,0.16),transparent_68%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_40%_at_80%_66%,rgba(255,59,77,0.13),transparent_68%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_18%_22%,rgba(0,119,182,0.14),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-0 hero-grid" />

      {/* Interactive 3D Three.js background layer (shield, GPS pins, medical cross, particles) */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-90">
        <LazyScene eager fallback={null} className="h-full w-full">
          <Suspense fallback={null}>
            <HeroScene3D />
          </Suspense>
        </LazyScene>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left copy column */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#00D4FF]/25 bg-[#0B1728]/80 px-4 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF3B4D] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF3B4D]" />
              </span>
              <span>Team Nextplay · Prevent. Detect. Respond.</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-7 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.85rem] lg:leading-[1.06]"
            >
              Every Second Matters.
              <br />
              <span className="text-gradient-cyan">Every Life Counts.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg lg:mx-0"
            >
              Intelligent accident detection. Instant emergency alerts. Real-time location sharing.
              CrashAid connects people with emergency assistance when every second matters.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-9 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5"
            >
              <a
                href="#features"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#00D4FF] px-7 py-3.5 text-sm font-semibold text-[#04101D] shadow-[0_0_32px_rgba(0,212,255,0.32)] transition hover:bg-[#41E0FF] hover:shadow-[0_0_40px_rgba(0,212,255,0.5)]"
              >
                Explore CrashAid
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-[#00D4FF]/40 hover:bg-white/[0.08]"
              >
                <Play className="h-3.5 w-3.5 fill-current text-[#00D4FF]" />
                See How It Works
              </a>
            </motion.div>

            {/* Three highlights */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 border-t border-white/10 pt-7"
            >
              {[
                { label: 'Automatic Crash Detection', icon: Activity, color: 'text-[#FF6B79]' },
                { label: 'Real-Time GPS Tracking', icon: MapPin, color: 'text-[#00D4FF]' },
                { label: 'AI-Powered First Aid', icon: Sparkles, color: 'text-[#66E5FF]' },
              ].map((item) => (
                <div key={item.label} className="inline-flex items-center gap-2 text-sm text-slate-200">
                  <item.icon className={`h-4 w-4 ${item.color}`} />
                  <span>{item.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right visual column — Cursor-reactive 3D Smartphone & non-overlapping HUD badges */}
          <div className="relative lg:col-span-6 flex flex-col items-center justify-center py-6 lg:py-0">
            {/* Ambient halo behind phone */}
            <div className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[#00D4FF]/14 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-6 right-8 h-[240px] w-[240px] rounded-full bg-[#FF3B4D]/16 blur-[80px]" />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col items-center"
            >
              {/* Floating phone with cursor-reactive 3D perspective */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10"
              >
                <InteractivePhone3D baseRotateY={-6} baseRotateX={2} maxTilt={11}>
                  <PhoneMockup screen="home" />
                </InteractivePhone3D>
              </motion.div>

              {/* Floating HUD badges cleanly positioned OUTSIDE the phone frame on wide screens */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0, y: [0, -6, 0] }}
                transition={{
                  opacity: { duration: 0.6, delay: 0.45 },
                  x: { duration: 0.6, delay: 0.45 },
                  y: { duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.2 },
                }}
                className="hidden xl:flex glass-panel absolute -left-48 top-12 z-20 items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)]"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#00D4FF]/15 text-[#00D4FF]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-white whitespace-nowrap">GPS Tracking Active</p>
                  <p className="font-mono text-[10px] text-[#66E5FF] whitespace-nowrap">Live lock ±4m</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0, y: [0, 7, 0] }}
                transition={{
                  opacity: { duration: 0.6, delay: 0.55 },
                  x: { duration: 0.6, delay: 0.55 },
                  y: { duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 },
                }}
                className="hidden xl:flex absolute -right-48 top-20 z-20 items-center gap-2.5 rounded-2xl border border-[#FF3B4D]/35 bg-[#190D16]/88 px-3.5 py-2.5 backdrop-blur-xl shadow-[0_20px_50px_-15px_rgba(255,59,77,0.3)]"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FF3B4D]/20 text-[#FF6B79]">
                  <ShieldAlert className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-white whitespace-nowrap">Crash Guard Ready</p>
                  <p className="text-[10px] text-[#FF8A95] whitespace-nowrap">10s cancel countdown</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0, y: [0, 6, 0] }}
                transition={{
                  opacity: { duration: 0.6, delay: 0.65 },
                  x: { duration: 0.6, delay: 0.65 },
                  y: { duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 },
                }}
                className="hidden xl:flex glass-panel absolute -left-48 bottom-20 z-20 items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)]"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                  <BellRing className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-white whitespace-nowrap">Multi-Channel SOS</p>
                  <p className="text-[10px] text-slate-300 whitespace-nowrap">SMS · WhatsApp · Email</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0, y: [0, -7, 0] }}
                transition={{
                  opacity: { duration: 0.6, delay: 0.75 },
                  x: { duration: 0.6, delay: 0.75 },
                  y: { duration: 5.0, repeat: Infinity, ease: 'easeInOut', delay: 0.8 },
                }}
                className="hidden xl:flex glass-panel absolute -right-44 bottom-12 z-20 items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)]"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#00D4FF]/15 text-[#00D4FF]">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-white whitespace-nowrap">AI First-Aid Ready</p>
                  <p className="text-[10px] text-slate-300 whitespace-nowrap">Gemini + Offline Guide</p>
                </div>
              </motion.div>

              {/* Compact chip row beneath phone on smaller screens where xl badges hide */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-2 xl:hidden">
                {[
                  { icon: MapPin, text: 'GPS ±4m', cls: 'text-[#66E5FF]' },
                  { icon: ShieldAlert, text: '10s Safeguard', cls: 'text-[#FF6B79]' },
                  { icon: BellRing, text: 'SMS · WA · Email', cls: 'text-emerald-300' },
                ].map((chip) => (
                  <span
                    key={chip.text}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#0B1728]/80 px-3 py-1 text-[11px] font-medium text-slate-200 backdrop-blur-md"
                  >
                    <chip.icon className={`h-3.5 w-3.5 ${chip.cls}`} />
                    {chip.text}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
