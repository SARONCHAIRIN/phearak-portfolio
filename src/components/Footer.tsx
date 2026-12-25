import {ArrowUp} from 'lucide-react';
import {portfolioData} from '../data/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#6D28D9]/12 py-10 dark:border-white/8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display theme-brand-text text-sm font-bold italic">
            {portfolioData.personal.name}
          </p>
          <p className="mt-1 text-xs text-[#6B5B91] dark:text-[#9C8DBA]">
            &copy; {currentYear} {portfolioData.personal.name}. {portfolioData.personal.location}.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
        >
          {portfolioData.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-xs font-medium text-[#4F436E] transition-colors hover:text-[#170F2B] dark:text-[#B4A5D1] dark:hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#top"
          aria-label="Back to top"
          className="glass-pill inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#3D2C66] transition-transform hover:scale-105 hover:text-[#7C3AED] dark:text-white dark:hover:text-[#F5A07A]"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
