import { useState } from 'react';
import {
  Activity,
  BarChart3,
  ExternalLink,
  History,
  Map as MapIcon,
  Shield,
  Siren,
  Users,
} from 'lucide-react';
import { DASHBOARD_ROLES, PROJECT_LINKS, SAMPLE_INCIDENTS } from '../data/crashaid';
import { Reveal, SectionHeading } from './MotionPrimitives';

type DashboardTab = 'feed' | 'map' | 'analytics';

const STATUS_STYLES: Record<string, string> = {
  Active: 'border-[#FF3B4D]/40 bg-[#FF3B4D]/15 text-[#FF6B79]',
  Dispatched: 'border-[#00D4FF]/40 bg-[#00D4FF]/15 text-[#66E5FF]',
  Logged: 'border-amber-400/35 bg-amber-400/12 text-amber-300',
  Resolved: 'border-emerald-400/35 bg-emerald-400/12 text-emerald-300',
};

export function DashboardPreviewSection() {
  const [activeTab, setActiveTab] = useState<DashboardTab>('feed');

  return (
    <section className="relative py-24 sm:py-32 bg-[#0B1728]/50 hairline-top overflow-hidden">
      <div className="pointer-events-none absolute right-1/4 top-1/3 h-[420px] w-[520px] rounded-full bg-[#00D4FF]/8 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Web Admin Dashboard"
          title="Emergency Management. Simplified."
          description="A companion web dashboard built to give administrators and responders clear visibility into SOS alerts, incident history, status tracking, maps, and role-based user access."
        />

        {/* Sample data transparency badge */}
        <Reveal delay={0.08} className="mt-7 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-medium text-amber-200">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            Illustrative dashboard preview with clearly labeled sample records
          </div>
        </Reveal>

        {/* Dark Dashboard Mockup Shell */}
        <Reveal delay={0.14} className="mt-10">
          <div className="overflow-hidden rounded-3xl border border-[#00D4FF]/20 bg-[#060F1C]/95 shadow-[0_36px_95px_-22px_rgba(0,0,0,0.9)] backdrop-blur-xl">
            {/* Window Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#091627] px-5 py-3.5">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF3B4D]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-xs text-slate-400 hidden sm:inline">
                  crashaid-a1d3c.web.app · Incident Console (Sample View)
                </span>
              </div>

              <div className="flex items-center gap-2">
                {(
                  [
                    { id: 'feed', label: 'Live SOS Feed', icon: Siren },
                    { id: 'map', label: 'Incident Map', icon: MapIcon },
                    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-[#00D4FF]/18 text-[#66E5FF] border border-[#00D4FF]/35'
                        : 'text-slate-400 hover:bg-white/5 hover:text-white border border-transparent'
                    }`}
                  >
                    <tab.icon className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Dashboard Body */}
            <div className="grid lg:grid-cols-12">
              {/* Mini Sidebar */}
              <div className="hidden lg:flex lg:col-span-2 flex-col justify-between border-r border-white/8 bg-[#071322] p-4">
                <div className="space-y-1.5 text-xs">
                  {[
                    { icon: Siren, label: 'Live SOS Feed', tab: 'feed' as const },
                    { icon: History, label: 'Incident History', tab: 'feed' as const },
                    { icon: MapIcon, label: 'Incident Map', tab: 'map' as const },
                    { icon: BarChart3, label: 'Analytics', tab: 'analytics' as const },
                    { icon: Users, label: 'Users & Roles', tab: null },
                  ].map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => item.tab && setActiveTab(item.tab)}
                      className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left transition cursor-pointer ${
                        item.tab === activeTab && item.label !== 'Incident History'
                          ? 'bg-[#00D4FF]/12 text-white border border-[#00D4FF]/25'
                          : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                      }`}
                    >
                      <item.icon className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </button>
                  ))}
                </div>

                <a
                  href={PROJECT_LINKS.webApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex items-center justify-center gap-1.5 rounded-xl border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-3 py-2 text-[11px] font-semibold text-[#66E5FF] transition hover:bg-[#00D4FF]/20"
                >
                  Open Web App
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              {/* Main Workspace Area */}
              <div className="lg:col-span-10 p-5 sm:p-6">
                {/* Summary KPI Row (Sample figures) */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-6">
                  {[
                    { label: 'Active Alerts (Sample)', val: '02', accent: 'text-[#FF6B79]', icon: Siren },
                    { label: 'Dispatched (Sample)', val: '01', accent: 'text-[#00D4FF]', icon: Activity },
                    { label: 'Hazards Logged (Sample)', val: '14', accent: 'text-amber-300', icon: MapIcon },
                    { label: 'Resolved Queue (Sample)', val: '38', accent: 'text-emerald-300', icon: Shield },
                  ].map((kpi) => (
                    <div
                      key={kpi.label}
                      className="rounded-2xl border border-white/8 bg-[#0B1728]/80 p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                          {kpi.label}
                        </span>
                        <kpi.icon className={`h-4 w-4 ${kpi.accent}`} />
                      </div>
                      <p className={`mt-2 font-mono text-2xl font-bold ${kpi.accent}`}>{kpi.val}</p>
                    </div>
                  ))}
                </div>

                {/* Tab Content */}
                {activeTab === 'feed' && (
                  <div className="overflow-x-auto rounded-2xl border border-white/8 bg-[#081526]">
                    <table className="w-full min-w-[620px] text-left text-xs">
                      <thead className="border-b border-white/8 bg-[#0B1B30] text-[10px] uppercase tracking-wider text-slate-400">
                        <tr>
                          <th className="px-4 py-3 font-semibold">Incident ID</th>
                          <th className="px-4 py-3 font-semibold">Type</th>
                          <th className="px-4 py-3 font-semibold">Location (Sample)</th>
                          <th className="px-4 py-3 font-semibold">Channels</th>
                          <th className="px-4 py-3 font-semibold">Status</th>
                          <th className="px-4 py-3 font-semibold text-right">Time</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/6">
                        {SAMPLE_INCIDENTS.map((row) => (
                          <tr key={row.id} className="transition hover:bg-white/[0.03]">
                            <td className="px-4 py-3.5 font-mono font-semibold text-white">
                              {row.id}
                            </td>
                            <td className="px-4 py-3.5 text-slate-200">{row.type}</td>
                            <td className="px-4 py-3.5 text-slate-400">{row.location}</td>
                            <td className="px-4 py-3.5 font-mono text-[11px] text-[#66E5FF]">
                              {row.channel}
                            </td>
                            <td className="px-4 py-3.5">
                              <span
                                className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${
                                  STATUS_STYLES[row.status] ?? ''
                                }`}
                              >
                                {row.status}
                              </span>
                            </td>
                            <td className="px-4 py-3.5 text-right text-slate-400">{row.time}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {activeTab === 'map' && (
                  <div className="relative h-[265px] overflow-hidden rounded-2xl border border-[#00D4FF]/20 bg-[#081728]">
                    <svg viewBox="0 0 800 265" className="h-full w-full" aria-hidden="true">
                      <rect width="800" height="265" fill="#081728" />
                      {/* Grid roads */}
                      <path d="M0 70 H800 M0 140 H800 M0 205 H800" stroke="#16304E" strokeWidth="5" />
                      <path d="M120 0 V265 M280 0 V265 M460 0 V265 M640 0 V265" stroke="#16304E" strokeWidth="5" />
                      <path d="M120 205 L280 140 L460 140 L640 70" stroke="#00D4FF" strokeWidth="2.5" strokeDasharray="7 5" fill="none" />
                      {/* Incident markers */}
                      <g transform="translate(280,140)">
                        <circle r="22" fill="#FF3B4D" fillOpacity="0.18" />
                        <circle r="8" fill="#FF3B4D" stroke="#FFFFFF" strokeWidth="2" />
                        <text x="16" y="-8" fill="#FF8A95" fontSize="11" fontFamily="JetBrains Mono, monospace">INC-2041 (Sample)</text>
                      </g>
                      <g transform="translate(460,70)">
                        <circle r="18" fill="#FF3B4D" fillOpacity="0.15" />
                        <circle r="7" fill="#FF3B4D" stroke="#FFFFFF" strokeWidth="2" />
                        <text x="14" y="4" fill="#FFFFFF" fontSize="11" fontFamily="JetBrains Mono, monospace">INC-2040 (Sample)</text>
                      </g>
                      <g transform="translate(640,140)">
                        <circle r="15" fill="#F59E0B" fillOpacity="0.2" />
                        <circle r="6" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.8" />
                        <text x="-48" y="26" fill="#FCD34D" fontSize="11" fontFamily="JetBrains Mono, monospace">HAZ-0819</text>
                      </g>
                      <g transform="translate(120,205)">
                        <circle r="16" fill="#00D4FF" fillOpacity="0.2" stroke="#00D4FF" strokeWidth="1.8" />
                        <path d="M-4 0 H4 M0 -4 V4" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
                        <text x="20" y="4" fill="#66E5FF" fontSize="11" fontFamily="JetBrains Mono, monospace">Nearest Hospital</text>
                      </g>
                    </svg>
                    <div className="absolute bottom-3 left-3 rounded-lg border border-white/10 bg-[#07111F]/90 px-3 py-1.5 text-[11px] text-slate-300 backdrop-blur-md">
                      Illustrative incident map plotting sample SOS alerts &amp; road hazards
                    </div>
                  </div>
                )}

                {activeTab === 'analytics' && (
                  <div className="rounded-2xl border border-white/8 bg-[#081526] p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h4 className="text-sm font-bold text-white">Weekly Incident Categories (Sample)</h4>
                        <p className="text-xs text-slate-400">Illustrative distribution showing dashboard chart capability</p>
                      </div>
                      <span className="rounded-full bg-[#00D4FF]/12 px-2.5 py-1 text-[10px] font-mono text-[#66E5FF]">
                        Sample Chart
                      </span>
                    </div>
                    <div className="grid grid-cols-6 gap-3 sm:gap-5 items-end h-40 pt-4">
                      {[
                        { label: 'Mon', pct: 42, barClass: 'bg-[#00D4FF]/80' },
                        { label: 'Tue', pct: 68, barClass: 'bg-[#00D4FF]/85' },
                        { label: 'Wed', pct: 35, barClass: 'bg-[#38BDF8]/75' },
                        { label: 'Thu', pct: 84, barClass: 'bg-[#FF3B4D]/85' },
                        { label: 'Fri', pct: 58, barClass: 'bg-[#00D4FF]/80' },
                        { label: 'Sat', pct: 49, barClass: 'bg-[#66E5FF]/80' },
                      ].map((bar) => (
                        <div key={bar.label} className="flex flex-col items-center gap-2 h-full justify-end">
                          <div className="w-full max-w-[44px] h-full flex items-end rounded-t-lg bg-white/[0.04]">
                            <div
                              className={`w-full rounded-t-lg ${bar.barClass} transition-all duration-500 shadow-[0_0_18px_rgba(0,212,255,0.18)]`}
                              style={{ height: `${bar.pct}%` }}
                            />
                          </div>
                          <span className="font-mono text-[10px] text-slate-400">{bar.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-4 flex justify-end lg:hidden">
                  <a
                    href={PROJECT_LINKS.webApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-4 py-2 text-xs font-semibold text-[#66E5FF]"
                  >
                    Open Existing Web Dashboard
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Role-based access cards */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {DASHBOARD_ROLES.map((item, idx) => {
            const badgeClass =
              item.color === 'emergency'
                ? 'border-[#FF3B4D]/30 bg-[#FF3B4D]/12 text-[#FF6B79]'
                : item.color === 'emerald'
                ? 'border-emerald-400/30 bg-emerald-400/12 text-emerald-300'
                : 'border-[#00D4FF]/30 bg-[#00D4FF]/12 text-[#66E5FF]';

            return (
              <Reveal key={item.role} delay={idx * 0.08} className="h-full">
                <div className="glass-panel glass-panel-hover flex h-full flex-col rounded-2xl p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-bold text-white">{item.role}</h3>
                    <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${badgeClass}`}>
                      {item.level}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-slate-300/90">
                    {item.permissions.map((perm) => (
                      <li key={perm} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D4FF]" />
                        <span>{perm}</span>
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
