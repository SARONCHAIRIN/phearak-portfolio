/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {Info, X} from 'lucide-react';
import {useCallback, useMemo, useRef, useState} from 'react';
import {About} from './components/About';
import {Contact} from './components/Contact';
import {CvModal} from './components/CvModal';
import {Education} from './components/Education';
import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {Navbar} from './components/Navbar';
import {Projects} from './components/Projects';
import {Skills} from './components/Skills';
import {portfolioData} from './data/portfolio';
import {useActiveSection} from './hooks/useActiveSection';
import {useTheme} from './hooks/useTheme';

export default function App() {
  const {theme, toggleTheme} = useTheme();
  const sectionIds = useMemo(() => portfolioData.nav.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);
  const [cvOpen, setCvOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const noticeTimerRef = useRef<number | null>(null);

  const handleMissingLink = useCallback((label: string) => {
    setNotice(`${label} hasn't been added yet. You can update it in src/data/portfolio.ts.`);
    if (noticeTimerRef.current) {
      window.clearTimeout(noticeTimerRef.current);
    }
    noticeTimerRef.current = window.setTimeout(() => {
      setNotice(null);
    }, 4500);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#170F2B] transition-colors duration-200 dark:bg-[#05030B] dark:text-[#F8F5FF]">
      <Navbar theme={theme} onToggleTheme={toggleTheme} activeSection={activeSection} />

      <main id="main-content">
        <Hero onOpenCv={() => setCvOpen(true)} />
        <About onOpenCv={() => setCvOpen(true)} />
        <Skills />
        <Projects onMissingLink={handleMissingLink} />
        <Education />
        <Contact onMissingLink={handleMissingLink} />
      </main>

      <Footer />

      <CvModal isOpen={cvOpen} onClose={() => setCvOpen(false)} />

      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="glass-panel fixed right-4 bottom-4 left-4 z-50 mx-auto flex max-w-md items-start gap-3 rounded-2xl px-4 py-3 text-sm text-[#2E1065] sm:left-auto sm:mx-0 dark:text-[#EFE9FF]"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9B5DE5] dark:text-[#F5A07A]" aria-hidden="true" />
          <p className="flex-1 leading-snug">{notice}</p>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Dismiss notification"
            className="shrink-0 cursor-pointer rounded-md p-0.5 text-[#6B5B91] transition-colors hover:text-[#170F2B] dark:text-[#A898C9] dark:hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
