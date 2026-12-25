import {GraduationCap, Handshake, Languages} from 'lucide-react';
import {portfolioData} from '../data/portfolio';
import {Reveal} from './Reveal';

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative scroll-mt-20 border-t border-[#6D28D9]/12 py-20 sm:py-24 dark:border-white/8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-10 h-64 w-64 rounded-full bg-[#FB8159]/10 blur-[110px] dark:bg-[#FB8159]/14"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#7C3AED] dark:text-[#F5A07A]">Background</p>
            <h2
              id="education-heading"
              className="font-display mt-2 text-3xl font-bold tracking-tight text-[#170F2B] sm:text-4xl dark:text-white"
            >
              Education &amp; Activities
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Education timeline */}
          <Reveal className="lg:col-span-7">
            <div className="flex items-center gap-2.5 text-[#170F2B] dark:text-white">
              <GraduationCap className="h-5 w-5 text-[#9B5DE5] dark:text-[#F5A07A]" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold">Education</h3>
            </div>

            <ol className="relative mt-6 ml-2.5 space-y-8 border-l border-[#9B5DE5]/30 pl-7 dark:border-[#C4A1FF]/25">
              {portfolioData.education.map((item) => (
                <li key={`${item.period}-${item.title}`} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-[36.5px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#C4A1FF] bg-[#FAF8FF] shadow-[0_0_14px_rgba(196,161,255,0.65)] dark:border-[#FB8159] dark:bg-[#05030B] dark:shadow-[0_0_14px_rgba(251,129,89,0.55)]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#C4A1FF] to-[#FB8159]" />
                  </span>

                  <p className="text-xs font-semibold tracking-wide text-[#7C3AED] tabular-nums dark:text-[#F5A07A]">
                    {item.period}
                  </p>
                  <h4 className="font-display mt-1 text-lg font-semibold text-[#170F2B] dark:text-white">
                    {item.title}
                  </h4>
                  <p className="mt-0.5 text-sm font-medium text-[#3C2C66] dark:text-[#E5DCFA]">
                    {item.institution}
                  </p>
                  <p className="mt-1.5 max-w-[55ch] text-sm leading-relaxed text-[#4F436E] dark:text-[#C5B8DF]">
                    {item.details}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>

          {/* Activities and Languages */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal delayMs={80}>
              <article className="glass-panel rounded-2xl p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#C4A1FF] to-[#FB8159] text-white shadow-sm">
                    <Handshake className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#170F2B] dark:text-white">
                    Activities
                  </h3>
                </div>

                <ul className="mt-4 space-y-3">
                  {portfolioData.activities.map((activity) => (
                    <li key={activity.role}>
                      <p className="text-sm font-semibold text-[#170F2B] dark:text-white">
                        {activity.role}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#4F436E] dark:text-[#C5B8DF]">
                        {activity.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>

            <Reveal delayMs={140}>
              <article className="glass-panel rounded-2xl p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#9B5DE5] to-[#C084FC] text-white shadow-sm">
                    <Languages className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#170F2B] dark:text-white">
                    Languages
                  </h3>
                </div>

                <dl className="mt-4 divide-y divide-[#6D28D9]/12 dark:divide-white/10">
                  {portfolioData.languages.map((lang) => (
                    <div key={lang.name} className="flex items-center justify-between py-2.5">
                      <dt className="text-sm font-medium text-[#170F2B] dark:text-white">
                        {lang.name}
                      </dt>
                      <dd className="text-sm text-[#4F436E] dark:text-[#C5B8DF]">{lang.level}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
