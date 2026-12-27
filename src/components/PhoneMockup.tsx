import {
  Activity,
  Bell,
  CheckCircle2,
  Hospital,
  MapPin,
  MessageSquare,
  Mic,
  Navigation,
  Phone,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Wifi,
  WifiOff,
  Mail,
} from 'lucide-react';
import type { AppScreenId } from '../data/crashaid';

interface PhoneFrameProps {
  screen: AppScreenId;
  compact?: boolean;
}

export function PhoneMockup({ screen, compact = false }: PhoneFrameProps) {
  return (
    <div
      className={`relative mx-auto rounded-[2.6rem] border-[6px] border-[#1A2C46] bg-[#040B15] p-1.5 shadow-[0_32px_90px_-18px_rgba(0,0,0,0.9),0_0_0_1px_rgba(0,212,255,0.2)] ${
        compact ? 'w-[285px] sm:w-[300px]' : 'w-[300px] sm:w-[320px]'
      }`}
    >
      {/* Side hardware buttons */}
      <span className="absolute -left-[8px] top-24 h-8 w-[3px] rounded-l bg-[#263E5F]" aria-hidden="true" />
      <span className="absolute -left-[8px] top-36 h-12 w-[3px] rounded-l bg-[#263E5F]" aria-hidden="true" />
      <span className="absolute -right-[8px] top-28 h-14 w-[3px] rounded-r bg-[#263E5F]" aria-hidden="true" />

      {/* Screen bezel */}
      <div className="relative overflow-hidden rounded-[2.1rem] bg-gradient-to-b from-[#0A182B] via-[#071221] to-[#050D19]">
        {/* Subtle top screen sheen */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#00D4FF]/10 to-transparent" />

        {/* Dynamic island + status bar */}
        <div className="relative z-10 flex items-center justify-between px-5 pt-3 pb-2 text-[10px] font-medium text-slate-300">
          <span className="font-mono">09:41</span>
          <div className="h-[18px] w-[76px] rounded-full bg-black ring-1 ring-white/10" />
          <div className="flex items-center gap-1.5">
            {screen === 'firstaid' ? (
              <WifiOff className="h-3 w-3 text-[#00D4FF]" />
            ) : (
              <Wifi className="h-3 w-3 text-slate-200" />
            )}
            <span className="inline-block h-2.5 w-4 rounded-[3px] border border-slate-300/70 p-[1px]">
              <span className="block h-full w-3/4 rounded-[1px] bg-emerald-400" />
            </span>
          </div>
        </div>

        {/* Screen content */}
        <div className={`px-4 pb-5 pt-1 ${compact ? 'min-h-[505px]' : 'min-h-[530px]'} flex flex-col justify-between`}>
          {screen === 'home' && <HomeScreenView />}
          {screen === 'sos' && <SosScreenView />}
          {screen === 'tracking' && <TrackingScreenView />}
          {screen === 'hospitals' && <HospitalsScreenView />}
          {screen === 'firstaid' && <FirstAidScreenView />}
          {screen === 'contacts' && <ContactsScreenView />}

          {/* Bottom home indicator */}
          <div className="mt-4 flex justify-center">
            <div className="h-1 w-24 rounded-full bg-white/25" />
          </div>
        </div>
      </div>
    </div>
  );
}

function HomeScreenView() {
  return (
    <div className="flex flex-col gap-3.5">
      {/* App Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#00D4FF]/15 ring-1 ring-[#00D4FF]/35">
            <ShieldCheck className="h-4 w-4 text-[#00D4FF]" />
          </div>
          <div>
            <p className="text-xs font-bold text-white leading-tight">
              Crash<span className="text-[#00D4FF]">Aid</span>
            </p>
            <p className="text-[9px] text-slate-400 uppercase tracking-wider">Safety Active</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[9px] font-medium text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Monitoring
        </span>
      </div>

      {/* Monitoring Status Card */}
      <div className="rounded-2xl border border-[#00D4FF]/20 bg-[#0D2038]/80 p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-[#00D4FF]" />
            <span className="text-[11px] font-semibold text-white">Crash Monitoring</span>
          </div>
          <span className="rounded-full bg-[#00D4FF]/20 px-2 py-0.5 text-[9px] font-mono text-[#66E5FF]">ON</span>
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-2 text-[9px]">
          <div className="rounded-lg bg-black/30 px-2 py-1.5 border border-white/5">
            <span className="text-slate-400 block">GPS Lock</span>
            <span className="font-mono text-emerald-300 font-medium">High Accuracy</span>
          </div>
          <div className="rounded-lg bg-black/30 px-2 py-1.5 border border-white/5">
            <span className="text-slate-400 block">Voice SOS</span>
            <span className="font-mono text-[#66E5FF] font-medium">Listening</span>
          </div>
        </div>
      </div>

      {/* Central Emergency SOS Button */}
      <div className="flex flex-col items-center justify-center py-3">
        <div className="relative flex h-36 w-36 items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-[#FF3B4D]/15 animate-ping" style={{ animationDuration: '2.6s' }} />
          <div className="absolute inset-2 rounded-full border border-[#FF3B4D]/35 bg-[#FF3B4D]/10" />
          <div className="relative flex h-24 w-24 flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#FF4E5E] to-[#C81E30] shadow-[0_0_32px_rgba(255,59,77,0.55)] ring-4 ring-[#FF3B4D]/25">
            <span className="text-xl font-extrabold tracking-wider text-white">SOS</span>
            <span className="text-[8px] font-medium uppercase tracking-widest text-white/85">Tap or Say Help</span>
          </div>
        </div>
      </div>

      {/* Nearby Hospital Card */}
      <div className="rounded-2xl border border-white/10 bg-[#0B1A2E]/90 p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#00D4FF]/12 text-[#00D4FF]">
              <Hospital className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-white">Nearest Hospital</p>
              <p className="text-[9px] text-slate-400">Sample Emergency Center · 1.4 km</p>
            </div>
          </div>
          <Navigation className="h-3.5 w-3.5 text-[#00D4FF] shrink-0 mt-1" />
        </div>
      </div>

      {/* Emergency Contacts Strip */}
      <div className="rounded-2xl border border-white/10 bg-[#0B1A2E]/90 p-2.5">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] font-semibold text-slate-300">Emergency Contacts</span>
          <span className="text-[9px] text-[#00D4FF]">3 Active</span>
        </div>
        <div className="flex items-center gap-2">
          {['AM', 'RK', 'DR'].map((init, i) => (
            <div
              key={init}
              className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-white/8 bg-white/5 py-1.5 text-[9px] font-medium text-slate-200"
            >
              <span
                className={`h-4 w-4 rounded-full flex items-center justify-center text-[8px] font-bold ${
                  i === 0 ? 'bg-[#00D4FF]/25 text-[#66E5FF]' : i === 1 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-[#FF3B4D]/25 text-[#FF6B79]'
                }`}
              >
                {init}
              </span>
              <span>{i === 0 ? 'Mom' : i === 1 ? 'Friend' : 'Care'}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SosScreenView() {
  return (
    <div className="flex flex-col gap-3.5 pt-2">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF3B4D]/15 border border-[#FF3B4D]/35 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-[#FF6B79]">
          <Bell className="h-3 w-3" /> Impact Detected
        </span>
        <span className="text-[9px] font-mono text-slate-400">Preview</span>
      </div>

      <div className="text-center mt-1">
        <p className="text-sm font-bold text-white">Sending Emergency SOS</p>
        <p className="text-[10px] text-slate-400 mt-0.5">Tap cancel if this is a false alarm</p>
      </div>

      {/* Countdown ring */}
      <div className="relative mx-auto my-2 flex h-40 w-40 items-center justify-center">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="52" stroke="rgba(255,59,77,0.18)" strokeWidth="7" fill="none" />
          <circle
            cx="60"
            cy="60"
            r="52"
            stroke="#FF3B4D"
            strokeWidth="7"
            fill="none"
            strokeLinecap="round"
            strokeDasharray="326.7"
            strokeDashoffset="98"
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="font-mono text-4xl font-extrabold text-white">07</span>
          <span className="text-[9px] uppercase tracking-widest text-[#FF6B79]">seconds left</span>
        </div>
      </div>

      {/* Channels preparing */}
      <div className="space-y-2">
        {[
          { icon: MessageSquare, label: 'SMS Alert + GPS Link', status: 'Queued' },
          { icon: Phone, label: 'WhatsApp Location Share', status: 'Ready' },
          { icon: Mail, label: 'Email Incident Summary', status: 'Ready' },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2"
          >
            <span className="flex items-center gap-2 text-[10px] text-slate-200">
              <item.icon className="h-3.5 w-3.5 text-[#00D4FF]" />
              {item.label}
            </span>
            <span className="font-mono text-[9px] text-emerald-300">{item.status}</span>
          </div>
        ))}
      </div>

      {/* Cancel Action */}
      <div className="mt-2 rounded-2xl border border-white/20 bg-white/10 py-3 text-center text-xs font-semibold text-white">
        I&apos;m Safe — Cancel Alert
      </div>
    </div>
  );
}

function TrackingScreenView() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-white">Live GPS Tracking</p>
          <p className="text-[9px] text-slate-400">OpenStreetMap · Illustrative View</p>
        </div>
        <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[9px] font-medium text-emerald-300">
          Live
        </span>
      </div>

      {/* Stylized Vector Map */}
      <div className="relative h-[285px] overflow-hidden rounded-2xl border border-[#00D4FF]/20 bg-[#081728]">
        <svg viewBox="0 0 260 285" className="h-full w-full" aria-hidden="true">
          <rect width="260" height="285" fill="#081728" />
          {/* City blocks */}
          <rect x="18" y="20" width="58" height="45" rx="6" fill="#0D223A" />
          <rect x="92" y="18" width="76" height="48" rx="6" fill="#0D223A" />
          <rect x="184" y="24" width="60" height="42" rx="6" fill="#0D223A" />
          <rect x="18" y="88" width="64" height="72" rx="6" fill="#0D223A" />
          <rect x="102" y="88" width="64" height="58" rx="6" fill="#0D223A" />
          <rect x="184" y="84" width="60" height="76" rx="6" fill="#0D223A" />
          <rect x="18" y="184" width="90" height="78" rx="6" fill="#0D223A" />
          <rect x="128" y="176" width="116" height="86" rx="6" fill="#0D223A" />
          {/* Roads */}
          <path d="M0 76 H260" stroke="#183657" strokeWidth="10" />
          <path d="M0 168 H260" stroke="#183657" strokeWidth="8" />
          <path d="M84 0 V285" stroke="#183657" strokeWidth="10" />
          <path d="M174 0 V285" stroke="#183657" strokeWidth="8" />
          {/* Route path */}
          <path
            d="M84 220 L84 168 L174 168 L174 76 L210 76"
            stroke="#00D4FF"
            strokeWidth="3.5"
            strokeDasharray="6 4"
            fill="none"
          />
          {/* Pulsing User pin */}
          <circle cx="84" cy="220" r="24" fill="#FF3B4D" fillOpacity="0.16" />
          <circle cx="84" cy="220" r="10" fill="#FF3B4D" stroke="#FFFFFF" strokeWidth="2.5" />
          {/* Hospital marker */}
          <circle cx="210" cy="76" r="11" fill="#00D4FF" fillOpacity="0.22" stroke="#00D4FF" strokeWidth="2" />
          <path d="M206 76 H214 M210 72 V80" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </svg>

        {/* Overlay pill */}
        <div className="absolute left-3 top-3 rounded-lg border border-white/10 bg-[#07111F]/88 px-2.5 py-1.5 backdrop-blur-md">
          <p className="text-[8px] uppercase tracking-wider text-slate-400">Coordinates (Sample)</p>
          <p className="font-mono text-[10px] font-semibold text-[#66E5FF]">17.3850° N, 78.4867° E</p>
        </div>

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-[#00D4FF]/25 bg-[#07111F]/90 px-3 py-2 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-[#FF3B4D]" />
            <span className="text-[10px] font-medium text-white">Sharing with 3 contacts</span>
          </div>
          <span className="font-mono text-[9px] text-emerald-300">OSRM · 6 min</span>
        </div>
      </div>

      {/* Telemetry metrics */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'Speed', val: '0 km/h' },
          { label: 'Accuracy', val: '±4 m' },
          { label: 'Signal', val: 'Locked' },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-white/8 bg-white/5 p-2 text-center">
            <p className="text-[8px] uppercase text-slate-400">{stat.label}</p>
            <p className="mt-0.5 font-mono text-[10px] font-semibold text-white">{stat.val}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function HospitalsScreenView() {
  const list = [
    { name: 'City Trauma & Care Center', dist: '1.4 km', eta: '5 min', tag: '24/7 ER' },
    { name: 'Metro General Hospital', dist: '2.8 km', eta: '9 min', tag: 'Emergency' },
    { name: 'Highway Relief Clinic', dist: '4.1 km', eta: '12 min', tag: 'Offline Cached' },
    { name: 'District Medical Institute', dist: '5.6 km', eta: '15 min', tag: '24/7 ER' },
  ];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-white">Nearby Hospitals</p>
          <p className="text-[9px] text-slate-400">SQLite + OSRM Routing · Sample</p>
        </div>
        <Hospital className="h-4 w-4 text-[#00D4FF]" />
      </div>

      <div className="rounded-xl border border-[#00D4FF]/20 bg-[#0D2038]/75 px-3 py-2 text-[10px] text-slate-300 flex items-center justify-between">
        <span>Showing preloaded &amp; nearby centers</span>
        <span className="font-mono text-[#66E5FF]">~27k DB</span>
      </div>

      <div className="space-y-2.5">
        {list.map((h, idx) => (
          <div
            key={h.name}
            className={`rounded-2xl border p-3 ${
              idx === 0
                ? 'border-[#00D4FF]/35 bg-[#00D4FF]/10'
                : 'border-white/10 bg-white/5'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[11px] font-semibold text-white">{h.name}</p>
                <div className="mt-1 flex items-center gap-2 text-[9px] text-slate-300">
                  <span className="font-mono text-[#66E5FF]">{h.dist}</span>
                  <span>·</span>
                  <span>{h.eta} route</span>
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-white/10 px-2 py-0.5 text-[8px] font-medium text-emerald-300">
                {h.tag}
              </span>
            </div>
            {idx === 0 && (
              <div className="mt-2.5 flex items-center justify-center gap-1.5 rounded-xl bg-[#00D4FF] py-1.5 text-[10px] font-semibold text-[#04101D]">
                <Navigation className="h-3 w-3" /> Start Route Preview
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function FirstAidScreenView() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#00D4FF]/15 text-[#00D4FF]">
            <Sparkles className="h-3.5 w-3.5" />
          </div>
          <div>
            <p className="text-xs font-bold text-white">AI First-Aid</p>
            <p className="text-[9px] text-slate-400">Gemini + Offline Fallback</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-[8px] font-medium text-amber-300">
          <WifiOff className="h-2.5 w-2.5" /> Cached
        </span>
      </div>

      {/* Chat bubbles */}
      <div className="space-y-2.5 text-[10px] leading-relaxed">
        <div className="ml-6 rounded-2xl rounded-tr-sm bg-[#00D4FF]/18 border border-[#00D4FF]/25 px-3 py-2 text-white">
          Minor bleeding after a bike fall. What should I do while waiting?
        </div>

        <div className="mr-2 rounded-2xl rounded-tl-sm border border-white/10 bg-[#0D2038]/90 p-3 text-slate-200 space-y-2">
          <p className="text-[9px] font-semibold uppercase tracking-wider text-[#66E5FF]">
            Immediate Steps (Sample Guide)
          </p>
          <ol className="space-y-1.5 list-decimal list-inside text-[9.5px] text-slate-300">
            <li>Move to a safe area away from active traffic if possible.</li>
            <li>Apply firm, steady pressure using a clean cloth.</li>
            <li>Avoid removing deeply embedded objects from wounds.</li>
            <li>Monitor breathing and wait for medical responders.</li>
          </ol>
          <p className="text-[8px] text-slate-400 border-t border-white/10 pt-1.5">
            Informational guidance only — not a substitute for professional medical care.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {['Severe Bleeding', 'Unconscious', 'Head Injury', 'Burns'].map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-white/12 bg-white/5 px-2.5 py-1 text-[8.5px] text-slate-300"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between rounded-xl border border-white/12 bg-black/35 px-3 py-2 text-[10px] text-slate-400">
        <span>Ask first-aid question…</span>
        <Mic className="h-3.5 w-3.5 text-[#00D4FF]" />
      </div>
    </div>
  );
}

function ContactsScreenView() {
  const contacts = [
    { name: 'Primary Contact', role: 'Family', channels: 'SMS · WA · Email', active: true },
    { name: 'Secondary Contact', role: 'Friend', channels: 'SMS · WA', active: true },
    { name: 'Backup Contact', role: 'Colleague', channels: 'SMS · Email', active: true },
  ];

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-white">Emergency Contacts</p>
          <p className="text-[9px] text-slate-400">Synced with Firebase · Sample</p>
        </div>
        <UserCheck className="h-4 w-4 text-[#00D4FF]" />
      </div>

      <div className="space-y-2.5">
        {contacts.map((c, idx) => (
          <div key={c.name} className="rounded-2xl border border-white/10 bg-[#0D2038]/75 p-3">
            <div className="flex items-center gap-2.5">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white ${
                  idx === 0
                    ? 'bg-gradient-to-br from-[#00D4FF] to-[#0284C7]'
                    : idx === 1
                    ? 'bg-gradient-to-br from-[#FF3B4D] to-[#9E192A]'
                    : 'bg-gradient-to-br from-[#34D399] to-[#059669]'
                }`}
              >
                {idx + 1}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold text-white truncate">{c.name}</p>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                </div>
                <p className="text-[9px] text-slate-400">{c.role} · Placeholder Number</p>
                <p className="mt-1 font-mono text-[8.5px] text-[#66E5FF]">{c.channels}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-dashed border-[#00D4FF]/35 bg-[#00D4FF]/8 py-3 text-center text-[10px] font-semibold text-[#66E5FF]">
        + Add Trusted Contact
      </div>
    </div>
  );
}
