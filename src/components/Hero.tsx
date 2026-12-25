import {
  ArrowRight,
  Braces,
  Database,
  FileCode2,
  FileText,
  LayoutGrid,
  Palette,
  Server,
} from 'lucide-react';
import {useState} from 'react';
import {portfolioData} from '../data/portfolio';

interface HeroProps {
  onOpenCv: () => void;
}

const HERO_STACK = [
  {name: 'HTML', icon: FileCode2, color: 'from-[#FB8159] to-[#F43F5E]'},
  {name: 'CSS', icon: Palette, color: 'from-[#A855F7] to-[#6366F1]'},
  {name: 'JavaScript', icon: Braces, color: 'from-[#F59E0B] to-[#FB8159]'},
  {name: 'Bootstrap', icon: LayoutGrid, color: 'from-[#8B5CF6] to-[#C084FC]'},
  {name: 'PHP', icon: Server, color: 'from-[#6366F1] to-[#A855F7]'},
  {name: 'MySQL', icon: Database, color: 'from-[#EC4899] to-[#FB8159]'},
];

export function Hero({onOpenCv}: HeroProps) {
  const {personal} = portfolioData;
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="hero-streak-bg relative -mt-20 overflow-hidden pt-28 pb-12 sm:pt-32 lg:pt-36 lg:pb-14"
    >
      {/* Sweeping diagonal violet-to-coral kinetic light streaks */}
      <div aria-hidden="true" className="hero-beam hero-beam-primary" />
      <div aria-hidden="true" className="hero-beam hero-beam-secondary" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-6%] bottom-10 h-80 w-80 rounded-full bg-[#FB8159]/25 blur-[95px] dark:bg-[#FB7142]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 left-[14%] h-72 w-72 rounded-full bg-[#A855F7]/20 blur-[100px] dark:bg-[#C4A1FF]/26"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Editorial stacked hero headline */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <p className="font-display text-2xl font-semibold italic tracking-tight text-[#2E1065] sm:text-3xl lg:text-[2.15rem] dark:text-white">
              I Am {personal.name}
            </p>

            <h1 className="font-display mt-2 text-[2.6rem] leading-[0.98] font-extrabold tracking-tight uppercase sm:text-[4rem] lg:text-[4.65rem]">
              <span className="theme-gradient-text block">IT Student</span>
              <span className="mt-2 flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href="#projects"
                  aria-label="View projects"
                  className="theme-gradient-bg theme-gradient-bg-hover inline-flex h-12 w-24 shrink-0 items-center justify-center rounded-full text-[#1A0B30] shadow-[0_0_32px_-4px_rgba(251,129,89,0.55)] transition-transform duration-200 hover:scale-105 sm:h-16 sm:w-32 dark:text-white"
                >
                  <ArrowRight className="h-7 w-7 sm:h-9 sm:w-9" strokeWidth={2} aria-hidden="true" />
                </a>
                <span className="text-[#170F2B] dark:text-white">Web Dev</span>
              </span>
            </h1>

            <p className="mt-6 max-w-[54ch] text-sm leading-relaxed text-[#4F436E] sm:text-base dark:text-[#D5C9EE]">
              {personal.heroSummary}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="theme-gradient-bg theme-gradient-bg-hover inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold whitespace-nowrap text-[#190B2F] shadow-[0_10px_28px_-10px_rgba(251,129,89,0.65)] transition-all duration-150 hover:scale-[1.02] dark:text-white"
              >
                View Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenCv}
                className="glass-pill inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold whitespace-nowrap text-[#2E1065] transition-all duration-150 hover:border-[#9B5DE5]/50 hover:text-[#7C3AED] dark:text-white dark:hover:border-[#C4A1FF]/60 dark:hover:text-[#F5B293]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                View CV
              </button>

              <a
                href="#contact"
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold whitespace-nowrap text-[#4F436E] underline decoration-[#9B5DE5]/40 underline-offset-4 transition-colors hover:text-[#170F2B] hover:decoration-[#FB8159] dark:text-[#D5C9EE] dark:hover:text-white"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Right-hand animated circular portrait with rotating gradient & dashed orbital rings */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <div className="avatar-float group relative aspect-square w-64 sm:w-80 lg:w-[340px]">
              {/* Soft outer atmospheric halo */}
              <div
                aria-hidden="true"
                className="absolute -inset-5 rounded-full bg-gradient-to-tr from-[#9B5DE5]/35 via-[#C084FC]/25 to-[#FB8159]/45 blur-3xl dark:from-[#9B5DE5]/45 dark:via-[#D946EF]/25 dark:to-[#FB7142]/60"
              />

              {/* Counter-rotating dashed orbital ring */}
              <div
                aria-hidden="true"
                className="avatar-orbit-dashed absolute -inset-3 rounded-full border border-dashed border-[#9B5DE5]/45 dark:border-[#C4A1FF]/45"
              >
                <span className="absolute top-1/2 -left-1.5 h-3 w-3 -translate-y-1/2 rounded-full bg-[#FB8159] shadow-[0_0_12px_rgba(251,129,89,0.9)]" />
                <span className="absolute top-1/2 -right-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#C4A1FF] shadow-[0_0_12px_rgba(196,161,255,0.9)]" />
              </div>

              {/* Rotating luminous conic-gradient circle frame */}
              <div
                aria-hidden="true"
                className="avatar-orbit-ring absolute inset-0 rounded-full p-[3px] shadow-[0_0_40px_-8px_rgba(192,132,252,0.55)]"
              />

              {/* Inner circular mask & photo */}
              <div className="absolute inset-[5px] overflow-hidden rounded-full bg-[#0A0614] p-1.5 dark:bg-[#05030B]">
                {imageError ? (
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#2E1065] via-[#7C3AED] to-[#FB8159] p-8 text-center text-white">
                    <span className="font-display text-5xl font-extrabold italic">SP</span>
                    <span className="mt-2 text-sm text-white/90">{personal.name}</span>
                  </div>
                ) : (
                  <div className="relative h-full w-full overflow-hidden rounded-full bg-[#0B0616]">
                    <img
                      src={personal.photoUrl}
                      alt={personal.photoAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/20"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#7C3AED]/20 via-transparent to-[#FB8159]/18 mix-blend-soft-light"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom horizontal tech stack bar */}
        <div className="mt-14 border-t border-[#6D28D9]/15 pt-7 lg:mt-16 dark:border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
            {HERO_STACK.map((tech) => {
              const Icon = tech.icon;
              return (
                <div
                  key={tech.name}
                  className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#3C2C66] transition-colors hover:text-[#170F2B] dark:text-[#C9BEE2] dark:hover:text-white"
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br ${tech.color} text-white shadow-sm`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-display tracking-tight">{tech.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
