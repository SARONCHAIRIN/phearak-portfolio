import {Download, FileText} from 'lucide-react';
import {portfolioData} from '../data/portfolio';
import {Reveal} from './Reveal';

interface AboutProps {
  onOpenCv: () => void;
}

export function About({onOpenCv}: AboutProps) {
  const {about, personal} = portfolioData;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-20 border-t border-[#6D28D9]/12 bg-[#F4EEFF]/60 py-20 sm:py-24 dark:border-white/8 dark:bg-[#080512]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-0 h-64 w-64 rounded-full bg-[#9B5DE5]/10 blur-[100px] dark:bg-[#9B5DE5]/16"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="glass-panel rounded-3xl p-7 sm:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <p className="text-sm font-medium text-[#7C3AED] dark:text-[#F5A07A]">
                  Introduction
                </p>
                <h2
                  id="about-heading"
                  className="font-display mt-2 text-3xl font-bold tracking-tight text-[#170F2B] sm:text-4xl dark:text-white"
                >
                  {about.heading}
                </h2>

                <div className="mt-6 space-y-4">
                  {about.paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className="max-w-[65ch] text-base leading-relaxed text-[#4F436E] sm:text-[1.0625rem] dark:text-[#D5C9EE]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onOpenCv}
                    className="theme-gradient-bg theme-gradient-bg-hover inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-[#190B2F] shadow-sm transition-transform hover:scale-[1.02] dark:text-white"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    View CV
                  </button>

                  <a
                    href={personal.cvUrl}
                    download={personal.cvFileName}
                    className="glass-pill inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium whitespace-nowrap text-[#2E1065] transition-colors hover:text-[#7C3AED] dark:text-white dark:hover:text-[#F5A07A]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download CV
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 lg:pt-8">
                <dl className="divide-y divide-[#6D28D9]/12 border-y border-[#6D28D9]/12 dark:divide-white/10 dark:border-white/10">
                  {about.facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                    >
                      <dt className="shrink-0 text-sm font-medium text-[#6B5B91] dark:text-[#A898C9]">
                        {fact.label}
                      </dt>
                      <dd className="text-sm font-medium text-[#170F2B] sm:text-right dark:text-white">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
