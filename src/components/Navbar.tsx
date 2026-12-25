import {ArrowUpRight, Menu, Moon, Sun, X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {portfolioData, type NavSectionId} from '../data/portfolio';
import type {Theme} from '../hooks/useTheme';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
  activeSection: NavSectionId | null;
}

export function Navbar({theme, onToggleTheme, activeSection}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FAF8FF]/85 backdrop-blur-md dark:bg-[#05030B]/75'
          : 'bg-transparent'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#9B5DE5] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Zone 1: Brand mark matching reference glowing pill wordmark */}
        <a
          href="#top"
          className="glass-pill shrink-0 rounded-full px-4 py-1.5 whitespace-nowrap transition-transform duration-150 hover:scale-[1.02]"
        >
          <span className="font-display theme-brand-text text-base font-bold italic tracking-tight sm:text-lg">
            {portfolioData.personal.brandWordmark}
          </span>
        </a>

        {/* Zone 2: Centered floating glass nav pill */}
        <nav
          aria-label="Primary navigation"
          className="glass-pill hidden items-center gap-1 rounded-full p-1.5 lg:flex"
        >
          {portfolioData.nav.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium whitespace-nowrap transition-all duration-150 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#9B5DE5]/25 to-[#FB8159]/25 text-[#2E1065] shadow-inner dark:from-[#C4A1FF]/28 dark:to-[#FB8159]/28 dark:text-white'
                    : 'text-[#4B3F6B] hover:bg-[#9B5DE5]/10 hover:text-[#170F2B] dark:text-[#CEC3E8] dark:hover:bg-white/8 dark:hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme toggle + signature gradient CTA pill + mobile menu */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={theme === 'dark'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="glass-pill inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#3D2C66] transition-transform duration-150 hover:scale-105 hover:text-[#9B5DE5] dark:text-[#E9DFFF] dark:hover:text-[#FB8159]"
          >
            {theme === 'dark' ? (
              <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
            ) : (
              <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>

          <a
            href="#contact"
            className="theme-gradient-bg theme-gradient-bg-hover hidden min-h-10 shrink-0 items-center gap-1.5 rounded-full px-5 py-2 text-sm font-semibold whitespace-nowrap text-[#190B2F] shadow-[0_0_24px_-6px_rgba(251,129,89,0.55)] transition-all duration-150 hover:scale-[1.02] sm:inline-flex dark:text-white"
          >
            Contact Me
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="glass-pill inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#3D2C66] transition-colors lg:hidden dark:text-white"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="glass-panel mx-4 mb-3 rounded-2xl p-3 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {portfolioData.nav.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={handleLinkClick}
                    aria-current={isActive ? 'true' : undefined}
                    className={`flex min-h-11 items-center rounded-xl px-4 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-gradient-to-r from-[#9B5DE5]/20 to-[#FB8159]/20 text-[#2E1065] dark:from-[#C4A1FF]/25 dark:to-[#FB8159]/25 dark:text-white'
                        : 'text-[#3D2C66] hover:bg-[#9B5DE5]/10 dark:text-[#DDD3F4] dark:hover:bg-white/8 dark:hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li className="pt-2">
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="theme-gradient-bg flex min-h-11 items-center justify-center gap-1.5 rounded-xl px-4 text-sm font-semibold text-[#190B2F] dark:text-white"
              >
                Contact Me
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
