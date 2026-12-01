import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import WireframeBox from '../components/WireframeBox';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  return (
    <section
      id="intro"
      className="relative mx-auto max-w-7xl px-5 pt-10 pb-20 sm:px-8 lg:pt-14"
    >
      {/* Oversized Outlined Display Backdrop */}
      <motion.div
        initial={{ opacity: 0, letterSpacing: '0.18em' }}
        animate={{ opacity: 1, letterSpacing: '0.06em' }}
        transition={{ duration: 0.9, delay: 0.4, ease: 'easeOut' }}
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden text-center"
      >
        <span
          className="block text-[14vw] leading-none font-bold uppercase tracking-wider text-transparent sm:text-[11.5vw] xl:text-[148px]"
          style={{ WebkitTextStroke: '1.5px rgba(230, 25, 25, 0.45)' }}
        >
          DEBASIS
        </span>
      </motion.div>

      {/* 3-Column Editorial Hero Grid */}
      <div className="-mt-4 grid grid-cols-1 gap-6 sm:-mt-8 lg:grid-cols-12 lg:items-stretch">
        {/* 1. Left Column */}
        <WireframeBox
          onScroll
          delay={0.1}
          label="HERO_INTRO"
          className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5"
        >
          <div>
            <span className="font-mono-tech inline-block rounded border border-[#E61919]/40 bg-[#E61919]/10 px-3 py-1 text-[11px] uppercase tracking-widest text-[#E61919]">
              {portfolioData.roleBadge}
            </span>

            <h1 className="mt-6 text-3xl leading-[1.12] font-bold tracking-tight text-white sm:text-5xl">
              Hello, I&apos;m{' '}
              <span className="text-[#E61919]">{portfolioData.name}.</span>
            </h1>

            <p className="mt-5 text-sm leading-relaxed text-neutral-400 sm:text-base">
              {portfolioData.heroSummary}
            </p>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-[#E61919] px-5 py-3 font-mono-tech text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#c81414]"
            >
              Explore Systems
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-neutral-700 bg-[#161616] px-5 py-3 font-mono-tech text-xs uppercase tracking-wider text-neutral-200 transition-colors hover:border-[#E61919] hover:text-white"
            >
              Get in Touch
            </a>
          </div>
        </WireframeBox>

        {/* 2. Center Portrait (Inner overflow-hidden preserves outer red corner brackets) */}
        <WireframeBox
          onScroll
          delay={0.22}
          label="VISUAL_ID"
          className="relative flex min-h-90 flex-col justify-end lg:col-span-4"
        >
          <div className="relative flex h-full w-full flex-col justify-end overflow-hidden bg-linear-to-b from-[#1a0505] via-[#2b0808] to-[#0d0d0d]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(230,25,25,0.35),transparent_70%)]" />

            <img
              src="/hero-portrait.png"
              alt={portfolioData.name}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
              className="relative z-10 mx-auto h-92.5 w-full object-cover object-top contrast-125 grayscale mix-blend-luminosity"
            />

            <div className="relative z-20 border-t border-[#E61919]/40 bg-[#0A0A0A]/90 px-4 py-3 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-white">
                  {portfolioData.name}
                </span>
                <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-widest text-[#E61919]">
                  BCA &apos;27
                </span>
              </div>
            </div>
          </div>
        </WireframeBox>

        {/* 3. Right Column Split into Two Balanced Stacked Cards */}
        <div className="flex flex-col justify-between gap-5 lg:col-span-3">
          {/* Upper Box: Currently Building + Motto + Concise Context Line */}
          <WireframeBox
            onScroll
            delay={0.34}
            label="STATUS_01"
            className="relative flex flex-1 flex-col justify-between p-6"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'radial-gradient(#404040 1px, transparent 1px)',
                backgroundSize: '14px 14px',
              }}
            />

            <div className="relative z-10 flex items-center justify-between border-b border-neutral-800/90 pb-4">
              <div className="flex items-center gap-2.5">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 shrink-0 text-[#E61919]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <circle cx="12" cy="12" r="7" />
                  <circle cx="12" cy="12" r="1.5" fill="currentColor" />
                  <line x1="12" y1="2" x2="12" y2="6" />
                  <line x1="12" y1="18" x2="12" y2="22" />
                  <line x1="2" y1="12" x2="6" y2="12" />
                  <line x1="18" y1="12" x2="22" y2="12" />
                </svg>
                <div className="font-mono-tech text-[11px] uppercase tracking-widest">
                  <span className="text-[#E61919]">CURRENTLY // </span>
                  <span className="text-neutral-200">BUILDING</span>
                </div>
              </div>
            </div>

            <div className="relative z-10 my-auto pt-4">
              <div className="font-mono-tech text-xl mt-3 font-semibold leading-snug text-white sm:text-2xl">
                Better Tools.
                <br />
                Bigger Ideas.
                <span className="ml-1.5 inline-block h-6 w-0.5 animate-pulse bg-[#E61919] align-middle" />
              </div>

              <p className="mt-9 text-xs leading-relaxed text-neutral-400">
                Shipping automated AI pipelines &amp; responsive web systems.
              </p>
            </div>
          </WireframeBox>

          {/* Lower Box: Availability Status */}
          <WireframeBox
            onScroll
            delay={0.46}
            label="STATUS_02"
            className="relative p-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'radial-gradient(#404040 1px, transparent 1px)',
                backgroundSize: '14px 14px',
              }}
            />

            <div className="relative z-10">
              <div className="mb-2.5 flex items-center justify-between">
                <div
                  className="h-2 w-12 opacity-85"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(-55deg, #E61919, #E61919 2px, transparent 2px, transparent 5px)',
                  }}
                />
                <span className="font-mono-tech text-[9px] uppercase tracking-widest text-neutral-500">
                  OPEN STATUS
                </span>
              </div>

              <div className="relative border border-neutral-800 bg-[#121212]/95 px-3.5 py-3">
                <span className="pointer-events-none absolute -left-px -top-px h-2 w-2 border-l border-t border-[#E61919]" />
                <span className="pointer-events-none absolute -bottom-px -right-px h-2 w-2 border-b border-r border-[#E61919]" />

                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-[#E61919] shadow-[0_0_8px_#E61919]" />
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-neutral-200">
                    AVAILABLE FOR OPPORTUNITIES
                  </span>
                </div>
              </div>
            </div>
          </WireframeBox>
        </div>
      </div>
    </section>
  );
}
