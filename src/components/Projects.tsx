import {ExternalLink, Github} from 'lucide-react';
import {useState} from 'react';
import {portfolioData, type ProjectItem} from '../data/portfolio';
import {ProjectPreviewModal} from './ProjectPreviewModal';
import {ProjectVisual} from './ProjectVisuals';
import {Reveal} from './Reveal';

interface ProjectsProps {
  onMissingLink: (label: string) => void;
}

export function Projects({onMissingLink}: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-20 border-t border-[#6D28D9]/12 bg-[#F4EEFF]/60 py-20 sm:py-24 dark:border-white/8 dark:bg-[#080512]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-8 h-72 w-72 rounded-full bg-[#9B5DE5]/12 blur-[110px] dark:bg-[#9B5DE5]/18"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#7C3AED] dark:text-[#F5A07A]">Selected Work</p>
            <h2
              id="projects-heading"
              className="font-display mt-2 text-3xl font-bold tracking-tight text-[#170F2B] sm:text-4xl dark:text-white"
            >
              Projects
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4F436E] dark:text-[#C8BBE3]">
              Web development projects focused on CRUD functionality with PHP and MySQL, and
              responsive front-end design.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {portfolioData.projects.map((project, index) => (
            <Reveal key={project.id} delayMs={index * 80} className="flex">
              <article className="glass-panel group flex w-full flex-col overflow-hidden rounded-3xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C4A1FF]/45">
                <div className="overflow-hidden border-b border-[#6D28D9]/12 dark:border-white/10">
                  <ProjectVisual projectId={project.id} />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium text-[#6B5B91] dark:text-[#A898C9]">
                    {project.category}
                  </p>

                  <h3 className="font-display mt-1.5 text-xl font-bold text-[#170F2B] dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4F436E] sm:text-[0.9375rem] dark:text-[#D5C9EE]">
                    {project.description}
                  </p>

                  <p
                    aria-label={`Technologies: ${project.technologies.join(', ')}`}
                    className="mt-5 text-xs font-semibold tracking-wide text-[#7C3AED] dark:text-[#F5A07A]"
                  >
                    {project.technologies.join(' · ')}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#6D28D9]/12 pt-5 dark:border-white/10">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-pill inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap text-[#2E1065] transition-colors hover:text-[#7C3AED] dark:text-white dark:hover:text-[#F5A07A]"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        GitHub
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onMissingLink(`${project.title} GitHub link`)}
                        className="glass-pill inline-flex min-h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap text-[#2E1065] transition-colors hover:text-[#7C3AED] dark:text-white dark:hover:text-[#F5A07A]"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        GitHub
                      </button>
                    )}

                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="theme-gradient-bg theme-gradient-bg-hover inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-semibold whitespace-nowrap text-[#190B2F] shadow-sm transition-transform hover:scale-[1.02] dark:text-white"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        Demo
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="theme-gradient-bg theme-gradient-bg-hover inline-flex min-h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-semibold whitespace-nowrap text-[#190B2F] shadow-sm transition-transform hover:scale-[1.02] dark:text-white"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        Demo
                      </button>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectPreviewModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
