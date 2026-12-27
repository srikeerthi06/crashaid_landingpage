import {
  ExternalLink,
  FileText,
  Github,
  Globe,
  Mail,
  MapPin,
  Phone,
  PlayCircle,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CORE_FEATURES, NAV_LINKS, PROJECT_LINKS } from '../data/crashaid';

export function Footer() {
  return (
    <footer id="contact" className="relative bg-[#050C16] hairline-top">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-16 pb-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <a href="#home" aria-label="Back to CrashAid Home">
              <BrandLogo size="lg" showTagline />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              AI-powered smartphone road safety and emergency response platform built with Flutter,
              Firebase, and Google Gemini by Team Nextplay.
            </p>

            {/* Actual Project Links */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={PROJECT_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-[#00D4FF]/40 hover:text-white"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={PROJECT_LINKS.webApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-[#00D4FF]/40 hover:text-white"
              >
                <Globe className="h-3.5 w-3.5" />
                Live Dashboard
              </a>
              <a
                href={PROJECT_LINKS.demoVideo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-[#00D4FF]/40 hover:text-white"
              >
                <PlayCircle className="h-3.5 w-3.5" />
                Demo Video
              </a>
              <a
                href={PROJECT_LINKS.pitchDeck}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-[#00D4FF]/40 hover:text-white"
              >
                <FileText className="h-3.5 w-3.5" />
                Pitch Deck
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="sm:col-span-4 lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 transition hover:text-[#00D4FF]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Features */}
          <div className="sm:col-span-4 lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
              Key Features
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CORE_FEATURES.slice(0, 6).map((feature) => (
                <li key={feature.id}>
                  <a
                    href="#features"
                    className="text-slate-400 transition hover:text-[#00D4FF]"
                  >
                    {feature.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact placeholders */}
          <div className="sm:col-span-4 lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
              Contact Team Nextplay
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" />
                <span>team-nextplay@example.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" />
                <span>+91 XXXXX XXXXX</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" />
                <span>Department / Campus Address (Placeholder)</span>
              </li>
            </ul>
            <a
              href={PROJECT_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#66E5FF] transition hover:text-white"
            >
              View source repository
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} CrashAid by Team Nextplay. All rights reserved.</p>
          <p className="text-center sm:text-right">
            Prototype showcase · Not officially integrated with government emergency services.
          </p>
        </div>
      </div>
    </footer>
  );
}
