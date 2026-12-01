import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleScrollToHero = (e) => {
    e.preventDefault();
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.history.replaceState(null, '', '#intro');
  };

  return (
    <header className="fixed top-4 right-0 left-0 z-50 px-4 sm:px-6">
      <div className="mx-auto max-w-4xl">

        {/* Floating Rounded Dark Obsidian Glass Pill */}
        <div className="relative flex items-center justify-between rounded-full border border-neutral-800/90 bg-[#0E0E0E]/85 px-3 py-2 backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05),0_14px_34px_-8px_rgba(0,0,0,0.92)] sm:px-4">
          {/* Subtle Neutral Rim Highlight Matching Bottom Border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-neutral-700/80 to-transparent"
          />

          {/* Left Monogram + Name -> Scrolls smoothly to top of Hero */}
          <a
            href="#intro"
            onClick={handleScrollToHero}
            className="group flex items-center gap-2.5 pl-1"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E61919] font-mono-tech text-xs font-bold tracking-tighter text-white shadow-[0_0_14px_rgba(230,25,25,0.45)] transition-transform group-hover:scale-105">
              D
            </div>
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-neutral-200 transition-colors group-hover:text-white">
              {portfolioData.firstName}
              <span className="text-[#E61919]"></span>
            </span>
          </a>

          {/* Center Links (Clean, Unnumbered) */}
          <nav className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono-tech text-[11px] uppercase tracking-widest text-neutral-400 transition-colors hover:text-[#E61919]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Pill + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E61919]/50 bg-[#E61919]/15 px-4 py-1.5 font-mono-tech text-[11px] font-medium uppercase tracking-wider text-white transition-all hover:border-[#E61919] hover:bg-[#E61919] hover:shadow-[0_0_16px_rgba(230,25,25,0.4)]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-neutral-800 bg-[#141414] text-neutral-300 transition-colors hover:border-[#E61919]/60 hover:text-white md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Glossy Dropdown Card */}
        {mobileOpen && (
          <nav className="mt-2 rounded-2xl border border-neutral-800/90 bg-[#0E0E0E]/95 p-3 backdrop-blur-xl shadow-[0_16px_40px_rgba(0,0,0,0.9)] md:hidden">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3.5 py-2.5 font-mono-tech text-xs uppercase tracking-widest text-neutral-300 transition-colors hover:bg-[#161616] hover:text-[#E61919]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-neutral-600" />
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}