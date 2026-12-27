import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { NAV_LINKS, PROJECT_LINKS } from '../data/crashaid';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const id = NAV_LINKS[i].href.replace('#', '');
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_LINKS[i].href);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    setActiveSection(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#07111F]/88 backdrop-blur-xl border-b border-[#00D4FF]/12 shadow-[0_12px_40px_-24px_rgba(0,0,0,0.85)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          onClick={() => handleNavClick('#home')}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] rounded-lg"
          aria-label="CrashAid Home"
        >
          <BrandLogo size="md" />
        </a>

        {/* Center Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1 rounded-full border border-white/8 bg-[#0B1728]/55 px-2 py-1.5 backdrop-blur-md">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`relative isolate rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 z-0 rounded-full bg-white/10 border border-[#00D4FF]/30"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={PROJECT_LINKS.webApp}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/12 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-[#00D4FF]/40 hover:bg-white/5 hover:text-white"
          >
            Login
          </a>
          <a
            href="#features"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#00D4FF] px-5 py-2 text-sm font-semibold text-[#04101D] shadow-[0_0_24px_rgba(0,212,255,0.28)] transition hover:bg-[#3CE0FF] hover:shadow-[0_0_30px_rgba(0,212,255,0.45)]"
          >
            Get Started
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-[#0B1728]/70 text-slate-100 transition hover:border-[#00D4FF]/40 lg:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: 'easeInOut' }}
            className="overflow-hidden border-b border-[#00D4FF]/15 bg-[#07111F]/96 backdrop-blur-2xl lg:hidden"
          >
            <div className="mx-auto max-w-7xl px-5 py-5 sm:px-8">
              <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className={`rounded-xl px-4 py-3 text-base font-medium transition ${
                      activeSection === link.href
                        ? 'bg-[#00D4FF]/12 text-[#00D4FF] border border-[#00D4FF]/20'
                        : 'text-slate-200 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
                <a
                  href={PROJECT_LINKS.webApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-white transition hover:border-[#00D4FF]/40"
                >
                  Login
                </a>
                <a
                  href="#features"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-[#00D4FF] px-4 py-2.5 text-sm font-semibold text-[#04101D] transition hover:bg-[#3CE0FF]"
                >
                  Get Started
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
