import {Code2, Database, FileSpreadsheet, Users} from 'lucide-react';
import {portfolioData, type SkillGroup} from '../data/portfolio';
import {Reveal} from './Reveal';

const SKILL_ICONS: Record<SkillGroup['id'], typeof Code2> = {
  frontend: Code2,
  backend: Database,
  tools: FileSpreadsheet,
  soft: Users,
};

const SKILL_GRADIENTS: Record<SkillGroup['id'], string> = {
  frontend: 'from-[#C4A1FF] to-[#9B5DE5]',
  backend: 'from-[#A855F7] to-[#FB8159]',
  tools: 'from-[#FB8159] to-[#F472B6]',
  soft: 'from-[#818CF8] to-[#C084FC]',
};

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-20 border-t border-[#6D28D9]/12 py-20 sm:py-24 dark:border-white/8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-10 h-72 w-72 rounded-full bg-[#FB8159]/10 blur-[110px] dark:bg-[#FB8159]/15"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#7C3AED] dark:text-[#F5A07A]">Capabilities</p>
            <h2
              id="skills-heading"
              className="font-display mt-2 text-3xl font-bold tracking-tight text-[#170F2B] sm:text-4xl dark:text-white"
            >
              Skills
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4F436E] dark:text-[#C8BBE3]">
              Technologies, office tools, and interpersonal strengths I use in my studies and web
              development projects.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {portfolioData.skills.map((group, index) => {
            const Icon = SKILL_ICONS[group.id];
            const gradient = SKILL_GRADIENTS[group.id];
            return (
              <Reveal key={group.id} delayMs={index * 60} className="flex">
                <article className="glass-panel group flex w-full flex-col rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C4A1FF]/45">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-white shadow-md transition-transform duration-200 group-hover:scale-105`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="font-display mt-5 text-lg font-semibold text-[#170F2B] dark:text-white">
                    {group.title}
                  </h3>

                  <p className="mt-1.5 text-sm leading-relaxed text-[#4F436E] dark:text-[#C5B8DF]">
                    {group.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#6D28D9]/12 pt-4 dark:border-white/10">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm font-medium text-[#2A1E47] dark:text-[#EFE9FF]"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#C4A1FF] to-[#FB8159]"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
