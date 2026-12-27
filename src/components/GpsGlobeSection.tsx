import { Suspense, lazy } from 'react';
import { Building2, MapPin, Radio, Wifi } from 'lucide-react';
import { Reveal, SectionHeading } from './MotionPrimitives';
import { LazyScene } from './three/SceneGuard';

const GlobeSection3D = lazy(() => import('./three/GlobeSection3D'));

const GLOBE_METRICS = [
  {
    icon: MapPin,
    title: 'Real-Time GPS Pins',
    desc: 'High-accuracy device coordinates pinpoint incidents with minimal ambiguity.',
    color: 'text-[#FF6B79]',
  },
  {
    icon: Radio,
    title: 'Expanding Signal Links',
    desc: 'Multi-channel notification arcs reach trusted contacts via SMS, WhatsApp, and email.',
    color: 'text-[#00D4FF]',
  },
  {
    icon: Building2,
    title: 'Nearby Hospital Routing',
    desc: 'Connects locations to OpenStreetMap & OSRM routes across ~27,000+ preloaded service entries.',
    color: 'text-emerald-300',
  },
  {
    icon: Wifi,
    title: 'Offline-Ready Fallback',
    desc: 'Local SQLite caching preserves core hospital discovery when mobile signals degrade.',
    color: 'text-[#66E5FF]',
  },
];

export function GpsGlobeSection() {
  return (
    <section className="relative py-24 sm:py-28 bg-[#07111F] hairline-top overflow-hidden">
      <div className="pointer-events-none absolute left-1/3 top-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-[#00D4FF]/9 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow="Live GPS Network"
              title="Connecting Every Signal to Nearby Care."
              description="Interactive 3D visualization showing how CrashAid links GPS location points to emergency notification channels and nearby hospital services."
            />

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {GLOBE_METRICS.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 0.08}>
                  <div className="glass-card-subtle h-full rounded-2xl p-5">
                    <item.icon className={`h-5 w-5 ${item.color}`} />
                    <h3 className="mt-3 text-sm font-bold text-white">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300/85">
                      {item.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <LazyScene
              fallback={
                <div className="glass-panel flex h-[380px] items-center justify-center rounded-3xl p-8 text-center text-sm text-slate-400">
                  Interactive 3D GPS globe fallback — real-time location links enabled via OpenStreetMap &amp; OSRM.
                </div>
              }
            >
              <Suspense
                fallback={
                  <div className="h-[380px] sm:h-[440px] rounded-full bg-[#0B1728]/50 animate-pulse" />
                }
              >
                <GlobeSection3D />
              </Suspense>
            </LazyScene>
          </div>
        </div>
      </div>
    </section>
  );
}
