import {
  Download,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  Printer,
  X,
} from 'lucide-react';
import {useEffect, useState} from 'react';
import {portfolioData} from '../data/portfolio';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type CvTab = 'summary' | 'pdf';

export function CvModal({isOpen, onClose}: CvModalProps) {
  const [activeTab, setActiveTab] = useState<CvTab>('summary');
  const {personal, about, skills, projects, education, activities, languages} = portfolioData;

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    setActiveTab('summary');

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#05030B]/85 p-3 backdrop-blur-sm sm:p-6 print:static print:bg-white print:p-0"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="glass-panel relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl print:max-h-none print:rounded-none print:border-0 print:bg-white print:shadow-none">
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#6D28D9]/15 px-5 py-4 sm:px-6 dark:border-white/10 print:hidden">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#C4A1FF] to-[#FB8159] text-white">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="cv-modal-title"
                className="font-display text-lg font-bold text-[#170F2B] dark:text-white"
              >
                Curriculum Vitae
              </h2>
              <p className="text-xs text-[#6B5B91] dark:text-[#A898C9]">
                {personal.name} · {personal.title}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={personal.cvUrl}
              download={personal.cvFileName}
              className="theme-gradient-bg theme-gradient-bg-hover inline-flex min-h-9 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-[#190B2F] shadow-sm transition-transform hover:scale-[1.02] dark:text-white"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download PDF
            </a>

            <button
              type="button"
              onClick={() => window.print()}
              className="glass-pill inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-[#2E1065] transition-colors hover:text-[#7C3AED] dark:text-white dark:hover:text-[#F5A07A]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Print
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV viewer"
              className="glass-pill inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#3D2C66] transition-colors hover:text-[#7C3AED] dark:text-white dark:hover:text-[#F5A07A]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* View switcher tabs */}
        <div className="flex items-center justify-between gap-4 border-b border-[#6D28D9]/12 px-5 py-3 sm:px-6 dark:border-white/10 print:hidden">
          <div
            role="tablist"
            aria-label="CV display mode"
            className="inline-flex items-center gap-1 rounded-full bg-[#9B5DE5]/12 p-1 dark:bg-white/8"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'summary'}
              onClick={() => setActiveTab('summary')}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                activeTab === 'summary'
                  ? 'theme-gradient-bg text-[#190B2F] shadow-sm dark:text-white'
                  : 'text-[#4F436E] hover:text-[#170F2B] dark:text-[#C5B8DF] dark:hover:text-white'
              }`}
            >
              Web CV
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'pdf'}
              onClick={() => setActiveTab('pdf')}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                activeTab === 'pdf'
                  ? 'theme-gradient-bg text-[#190B2F] shadow-sm dark:text-white'
                  : 'text-[#4F436E] hover:text-[#170F2B] dark:text-[#C5B8DF] dark:hover:text-white'
              }`}
            >
              Original PDF
            </button>
          </div>

          <a
            href={personal.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#7C3AED] hover:underline dark:text-[#F5A07A]"
          >
            Open PDF
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 print:overflow-visible print:p-0">
          {activeTab === 'summary' ? (
            <article className="mx-auto max-w-3xl rounded-2xl border border-[#6D28D9]/15 bg-white p-6 text-slate-800 shadow-sm sm:p-8 print:rounded-none print:border-0 print:shadow-none">
              {/* Printable Resume Header */}
              <div className="flex flex-col items-start gap-5 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
                <img
                  src={personal.photoUrl}
                  alt={personal.photoAlt}
                  referrerPolicy="no-referrer"
                  className="h-24 w-24 shrink-0 rounded-full border-2 border-[#9B5DE5]/40 object-cover object-top"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-2xl font-bold text-[#170F2B] sm:text-3xl">
                    {personal.name}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-[#7C3AED]">{personal.title}</p>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5 text-[#9B5DE5]" aria-hidden="true" />
                      {personal.email}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-[#9B5DE5]" aria-hidden="true" />
                      {personal.phone}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#9B5DE5]" aria-hidden="true" />
                      {personal.district}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-7 sm:grid-cols-12">
                {/* Left column */}
                <div className="space-y-6 sm:col-span-5">
                  <section>
                    <h4 className="font-display border-b border-slate-200 pb-1.5 text-sm font-bold text-[#170F2B]">
                      Education
                    </h4>
                    <ul className="mt-3 space-y-3">
                      {education.map((edu) => (
                        <li key={`${edu.period}-${edu.title}`}>
                          <p className="text-[11px] font-semibold text-[#7C3AED] tabular-nums">
                            {edu.period}
                          </p>
                          <p className="text-xs font-bold text-slate-900">{edu.title}</p>
                          <p className="text-xs text-slate-600">{edu.institution}</p>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <h4 className="font-display border-b border-slate-200 pb-1.5 text-sm font-bold text-[#170F2B]">
                      Skills
                    </h4>
                    <div className="mt-3 space-y-3">
                      {skills.map((group) => (
                        <div key={group.id}>
                          <p className="text-xs font-bold text-slate-900">{group.title}</p>
                          <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                            {group.items.join(' · ')}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h4 className="font-display border-b border-slate-200 pb-1.5 text-sm font-bold text-[#170F2B]">
                      Languages
                    </h4>
                    <ul className="mt-3 space-y-1.5">
                      {languages.map((lang) => (
                        <li
                          key={lang.name}
                          className="flex items-center justify-between text-xs text-slate-700"
                        >
                          <span className="font-semibold text-slate-900">{lang.name}</span>
                          <span>{lang.level}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>

                {/* Right column */}
                <div className="space-y-6 sm:col-span-7">
                  <section>
                    <h4 className="font-display border-b border-slate-200 pb-1.5 text-sm font-bold text-[#170F2B]">
                      About Me
                    </h4>
                    <div className="mt-3 space-y-2">
                      {about.paragraphs.map((paragraph, index) => (
                        <p key={index} className="text-xs leading-relaxed text-slate-600">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h4 className="font-display border-b border-slate-200 pb-1.5 text-sm font-bold text-[#170F2B]">
                      Projects
                    </h4>
                    <ul className="mt-3 space-y-4">
                      {projects.map((project) => (
                        <li key={project.id}>
                          <p className="text-xs font-bold text-slate-900">{project.title}</p>
                          <p className="mt-0.5 text-[11px] font-medium text-[#7C3AED]">
                            {project.technologies.join(' · ')}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            {project.description}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section>
                    <h4 className="font-display border-b border-slate-200 pb-1.5 text-sm font-bold text-[#170F2B]">
                      Activities
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {activities.map((activity) => (
                        <li key={activity.role}>
                          <p className="text-xs font-bold text-slate-900">{activity.role}</p>
                          <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                            {activity.description}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>
              </div>
            </article>
          ) : (
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl border border-[#6D28D9]/20 bg-white dark:border-white/12 dark:bg-[#0B0617]">
                <object
                  data={personal.cvUrl}
                  type="application/pdf"
                  aria-label="San Pheareak attached CV PDF"
                  className="h-[62vh] w-full"
                >
                  <div className="flex h-64 flex-col items-center justify-center p-6 text-center">
                    <FileText className="h-10 w-10 text-[#9B5DE5]" aria-hidden="true" />
                    <p className="mt-3 text-sm font-semibold text-[#170F2B] dark:text-white">
                      PDF preview is not supported in this browser view.
                    </p>
                    <p className="mt-1 text-xs text-[#6B5B91] dark:text-[#A898C9]">
                      Use the buttons below to download or open the file directly.
                    </p>
                    <div className="mt-4 flex flex-wrap justify-center gap-3">
                      <a
                        href={personal.cvUrl}
                        download={personal.cvFileName}
                        className="theme-gradient-bg inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-[#190B2F] dark:text-white"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        Download PDF
                      </a>
                      <a
                        href={personal.cvUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-[#2E1065] dark:text-white"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        Open PDF
                      </a>
                    </div>
                  </div>
                </object>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
