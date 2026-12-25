import {CheckCircle2, Database, Monitor, Smartphone, Tablet, Users, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import type {ProjectItem} from '../data/portfolio';

interface ProjectPreviewModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

type CrudTab = 'products' | 'users';
type ViewportMode = 'desktop' | 'tablet' | 'mobile';

const PREVIEW_PRODUCTS = [
  {id: '01', name: 'Wireless Keyboard', category: 'Accessory', status: 'In Stock'},
  {id: '02', name: 'Optical Mouse', category: 'Accessory', status: 'In Stock'},
  {id: '03', name: 'USB-C Hub', category: 'Hardware', status: 'Low Stock'},
  {id: '04', name: 'Laptop Stand', category: 'Workspace', status: 'In Stock'},
];

const PREVIEW_USERS = [
  {id: '01', name: 'Sample Admin', role: 'Administrator', status: 'Active'},
  {id: '02', name: 'Sample Editor', role: 'Editor', status: 'Active'},
  {id: '03', name: 'Sample Staff', role: 'Viewer', status: 'Active'},
];

export function ProjectPreviewModal({project, onClose}: ProjectPreviewModalProps) {
  const [crudTab, setCrudTab] = useState<CrudTab>('products');
  const [viewport, setViewport] = useState<ViewportMode>('desktop');

  useEffect(() => {
    if (!project) {
      return;
    }
    setCrudTab('products');
    setViewport('desktop');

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
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#05030B]/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="glass-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#6D28D9]/15 p-5 sm:p-6 dark:border-white/10">
          <div>
            <p className="text-xs font-medium text-[#7C3AED] dark:text-[#F5A07A]">
              {project.category} · Interface Preview
            </p>
            <h3
              id="project-modal-title"
              className="font-display mt-1 text-xl font-bold text-[#170F2B] sm:text-2xl dark:text-white"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="glass-pill inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#3D2C66] transition-colors hover:text-[#9B5DE5] dark:text-white dark:hover:text-[#F5A07A]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          <p className="text-sm leading-relaxed text-[#4F436E] dark:text-[#D5C9EE]">
            {project.description}
          </p>

          {/* Interactive layout preview */}
          <div className="mt-5 rounded-2xl border border-[#6D28D9]/15 bg-[#F4EEFF]/70 p-4 dark:border-white/10 dark:bg-[#05030B]/80">
            {project.id === 'crud-system' ? (
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                  <div
                    role="tablist"
                    aria-label="CRUD table preview tabs"
                    className="inline-flex items-center gap-1 rounded-full bg-[#9B5DE5]/12 p-1 dark:bg-white/8"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={crudTab === 'products'}
                      onClick={() => setCrudTab('products')}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                        crudTab === 'products'
                          ? 'theme-gradient-bg text-[#190B2F] shadow-sm dark:text-white'
                          : 'text-[#4F436E] hover:text-[#170F2B] dark:text-[#C5B8DF] dark:hover:text-white'
                      }`}
                    >
                      <Database className="h-3.5 w-3.5" aria-hidden="true" />
                      Products
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={crudTab === 'users'}
                      onClick={() => setCrudTab('users')}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                        crudTab === 'users'
                          ? 'theme-gradient-bg text-[#190B2F] shadow-sm dark:text-white'
                          : 'text-[#4F436E] hover:text-[#170F2B] dark:text-[#C5B8DF] dark:hover:text-white'
                      }`}
                    >
                      <Users className="h-3.5 w-3.5" aria-hidden="true" />
                      Users
                    </button>
                  </div>
                  <span className="text-xs text-[#6B5B91] dark:text-[#9C8DBA]">
                    Illustrative layout preview (PHP &amp; MySQL structure)
                  </span>
                </div>

                <div className="overflow-x-auto rounded-xl border border-[#6D28D9]/15 bg-white dark:border-white/10 dark:bg-[#100A1F]">
                  {crudTab === 'products' ? (
                    <table className="w-full min-w-[420px] text-left text-xs">
                      <thead className="border-b border-[#6D28D9]/12 bg-[#FAF8FF] text-[#6B5B91] dark:border-white/10 dark:bg-[#0B0617] dark:text-[#A898C9]">
                        <tr>
                          <th className="px-4 py-2.5 font-semibold">ID</th>
                          <th className="px-4 py-2.5 font-semibold">Product</th>
                          <th className="px-4 py-2.5 font-semibold">Category</th>
                          <th className="px-4 py-2.5 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#6D28D9]/8 dark:divide-white/8">
                        {PREVIEW_PRODUCTS.map((row) => (
                          <tr key={row.id} className="text-[#2A1E47] dark:text-[#EFE9FF]">
                            <td className="px-4 py-2.5 text-[#7C6CA0] tabular-nums dark:text-[#9C8DBA]">
                              {row.id}
                            </td>
                            <td className="px-4 py-2.5 font-medium">{row.name}</td>
                            <td className="px-4 py-2.5 text-[#6B5B91] dark:text-[#B4A5D1]">
                              {row.category}
                            </td>
                            <td className="px-4 py-2.5 text-[#4F436E] dark:text-[#D5C9EE]">
                              {row.status}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <table className="w-full min-w-[420px] text-left text-xs">
                      <thead className="border-b border-[#6D28D9]/12 bg-[#FAF8FF] text-[#6B5B91] dark:border-white/10 dark:bg-[#0B0617] dark:text-[#A898C9]">
                        <tr>
                          <th className="px-4 py-2.5 font-semibold">ID</th>
                          <th className="px-4 py-2.5 font-semibold">Name</th>
                          <th className="px-4 py-2.5 font-semibold">Role</th>
                          <th className="px-4 py-2.5 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#6D28D9]/8 dark:divide-white/8">
                        {PREVIEW_USERS.map((row) => (
                          <tr key={row.id} className="text-[#2A1E47] dark:text-[#EFE9FF]">
                            <td className="px-4 py-2.5 text-[#7C6CA0] tabular-nums dark:text-[#9C8DBA]">
                              {row.id}
                            </td>
                            <td className="px-4 py-2.5 font-medium">{row.name}</td>
                            <td className="px-4 py-2.5 text-[#6B5B91] dark:text-[#B4A5D1]">
                              {row.role}
                            </td>
                            <td className="px-4 py-2.5 text-[#4F436E] dark:text-[#D5C9EE]">
                              {row.status}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            ) : (
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                  <div
                    role="group"
                    aria-label="Viewport size preview"
                    className="inline-flex items-center gap-1 rounded-full bg-[#9B5DE5]/12 p-1 dark:bg-white/8"
                  >
                    {(
                      [
                        {id: 'desktop', label: 'Desktop', icon: Monitor},
                        {id: 'tablet', label: 'Tablet', icon: Tablet},
                        {id: 'mobile', label: 'Mobile', icon: Smartphone},
                      ] as const
                    ).map((option) => {
                      const Icon = option.icon;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setViewport(option.id)}
                          aria-pressed={viewport === option.id}
                          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                            viewport === option.id
                              ? 'theme-gradient-bg text-[#190B2F] shadow-sm dark:text-white'
                              : 'text-[#4F436E] hover:text-[#170F2B] dark:text-[#C5B8DF] dark:hover:text-white'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                  <span className="text-xs text-[#6B5B91] dark:text-[#9C8DBA]">
                    Adaptive grid demonstration
                  </span>
                </div>

                <div className="flex justify-center">
                  <div
                    className={`w-full rounded-xl border border-[#6D28D9]/15 bg-white p-4 transition-all duration-200 dark:border-white/10 dark:bg-[#100A1F] ${
                      viewport === 'desktop'
                        ? 'max-w-full'
                        : viewport === 'tablet'
                          ? 'max-w-[440px]'
                          : 'max-w-[260px]'
                    }`}
                  >
                    <div className="flex items-center justify-between border-b border-[#6D28D9]/12 pb-2.5 dark:border-white/10">
                      <span className="theme-gradient-bg h-2.5 w-16 rounded-full" />
                      {viewport === 'mobile' ? (
                        <div className="space-y-1">
                          <span className="block h-0.5 w-4 bg-[#6B5B91] dark:bg-white/60" />
                          <span className="block h-0.5 w-4 bg-[#6B5B91] dark:bg-white/60" />
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          <span className="h-1.5 w-8 rounded-sm bg-[#C4A1FF]/60 dark:bg-white/25" />
                          <span className="h-1.5 w-8 rounded-sm bg-[#C4A1FF]/60 dark:bg-white/25" />
                          <span className="h-1.5 w-8 rounded-sm bg-[#C4A1FF]/60 dark:bg-white/25" />
                        </div>
                      )}
                    </div>

                    <div
                      className={`mt-3 grid gap-3 ${
                        viewport === 'desktop'
                          ? 'grid-cols-3'
                          : viewport === 'tablet'
                            ? 'grid-cols-2'
                            : 'grid-cols-1'
                      }`}
                    >
                      {['Responsive Header', 'Flexible Grid', 'Mobile Navigation'].map((title) => (
                        <div
                          key={title}
                          className="rounded-lg border border-[#6D28D9]/12 bg-[#FAF8FF] p-3 dark:border-white/10 dark:bg-white/5"
                        >
                          <div className="theme-gradient-bg h-2 w-10 rounded-full" />
                          <p className="mt-2 text-xs font-semibold text-[#170F2B] dark:text-white">
                            {title}
                          </p>
                          <div className="mt-1.5 h-1.5 w-full rounded-sm bg-[#9B5DE5]/20 dark:bg-white/15" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-5">
            <h4 className="font-display text-sm font-semibold text-[#170F2B] dark:text-white">
              Key Highlights
            </h4>
            <ul className="mt-2.5 space-y-2">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-sm text-[#4F436E] dark:text-[#D5C9EE]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9B5DE5] dark:text-[#F5A07A]"
                    aria-hidden="true"
                  />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#6D28D9]/15 pt-4 dark:border-white/10">
            <p className="text-xs font-medium text-[#6B5B91] dark:text-[#A898C9]">
              Technologies: {project.technologies.join(' · ')}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="theme-gradient-bg theme-gradient-bg-hover cursor-pointer rounded-full px-5 py-2 text-xs font-semibold text-[#190B2F] transition-transform hover:scale-[1.02] dark:text-white"
            >
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
