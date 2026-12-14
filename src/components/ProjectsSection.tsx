import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Code2, Globe, Layers, X } from 'lucide-react';
import { Language, ProjectCategoryId, ProjectItem } from '../types/portfolio';
import { TranslationSchema } from '../data/translations';
import { PROJECTS_DATA } from '../data/projects';

interface ProjectsSectionProps {
  language: Language;
  t: TranslationSchema;
  onDiscussProject: (projectTitle: string) => void;
}

const CATEGORY_ORDER: ProjectCategoryId[] = [
  'all',
  'websites',
  'web-apps',
  'mobile-apps',
  'saas',
  'telegram',
  'automation',
  'ai',
];

function ArchitecturalProjectGraphic({
  project,
  language,
}: {
  project: ProjectItem;
  language: Language;
}) {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#060E21] via-[#0B1734] to-[#13295B] p-6 text-white">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          {project.visualVariant === 'webapp' || project.visualVariant === 'saas' ? (
            <Layers className="h-4 w-4 text-blue-400" aria-hidden="true" />
          ) : (
            <Globe className="h-4 w-4 text-blue-400" aria-hidden="true" />
          )}
          <span className="font-mono text-[11px] text-slate-300 tabular-nums">{project.year}</span>
        </div>
        <Code2 className="h-4 w-4 text-slate-400" aria-hidden="true" />
      </div>

      <div className="my-auto py-3">
        <p className="font-display text-base font-bold leading-snug text-white">
          {project.title[language]}
        </p>
        <p className="mt-2 text-xs text-slate-300">{project.technologies.join(' · ')}</p>
      </div>

      <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-3">
        <div className="h-5 rounded bg-white/5" />
        <div className="h-5 rounded bg-white/5" />
        <div className="h-5 rounded bg-white/5" />
      </div>
    </div>
  );
}

function ProjectVisual({ project, language }: { project: ProjectItem; language: Language }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.image && !imgFailed) {
    return (
      <img
        src={project.image}
        alt={project.title[language]}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    );
  }

  return <ArchitecturalProjectGraphic project={project} language={language} />;
}

export function ProjectsSection({ language, t, onDiscussProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryId>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS_DATA;
    return PROJECTS_DATA.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="projects"
      className="border-t border-slate-200/80 bg-white py-16 sm:py-20 lg:py-24 dark:border-slate-800/80 dark:bg-[#070B14]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
            {t.projects.eyebrow}
          </p>
          <h2 className="font-display mt-2.5 text-2xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-3xl lg:text-4xl dark:text-white">
            {t.projects.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            {t.projects.subtitle}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={t.projects.eyebrow}
          className="mt-8 flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100/80 p-1.5 dark:border-slate-800 dark:bg-[#0A101D]"
        >
          {CATEGORY_ORDER.filter(
            (categoryId) =>
              categoryId === 'all' || PROJECTS_DATA.some((p) => p.category === categoryId)
          ).map((categoryId) => {
            const isActive = activeCategory === categoryId;
            return (
              <button
                key={categoryId}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(categoryId)}
                className={`min-h-9 rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#2563EB] ${
                  isActive
                    ? 'bg-[#2563EB] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {t.projects.categories[categoryId]}
              </button>
            );
          })}
        </div>

        {/* Dynamic Bento Grid */}
        {filteredProjects.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => {
              const isFeaturedBento = activeCategory === 'all' && index === 0;

              if (isFeaturedBento) {
                return (
                  <article
                    key={project.id}
                    className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] transition-all duration-200 hover:border-slate-300 md:col-span-2 md:grid-cols-2 dark:border-slate-800 dark:bg-[#0D1526] dark:hover:border-slate-700"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`${project.title[language]} — ${t.projects.viewDetails}`}
                      className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-200 text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2563EB] md:aspect-auto md:h-full md:border-b-0 md:border-r dark:border-slate-800"
                    >
                      <ProjectVisual project={project} language={language} />
                    </button>

                    <div className="flex flex-col justify-between p-6 sm:p-8">
                      <div>
                        <div className="flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                          <span>{t.projects.categories[project.category]}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{project.year}</span>
                        </div>

                        <h3 className="font-display mt-3 text-xl font-bold leading-snug text-slate-950 sm:text-2xl dark:text-white">
                          {project.title[language]}
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {project.description[language]}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {project.technologies.join(' · ')}
                        </p>

                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:hover:bg-[#3B82F6]"
                        >
                          <span>{t.projects.viewDetails}</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              }

              return (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 dark:border-slate-800 dark:bg-[#0A101D] dark:hover:border-slate-700"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`${project.title[language]} — ${t.projects.viewDetails}`}
                    className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-200 text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2563EB] dark:border-slate-800"
                  >
                    <ProjectVisual project={project} language={language} />
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                        <span>{t.projects.categories[project.category]}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>

                      <h3 className="font-display mt-2.5 text-lg font-bold leading-snug text-slate-950 dark:text-white">
                        {project.title[language]}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {project.summary[language]}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {project.technologies.join(' · ')}
                      </p>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="mt-4 inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[#2563EB] whitespace-nowrap transition-colors hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:text-[#60A5FA] dark:hover:text-[#93C5FD]"
                      >
                        <span>{t.projects.viewDetails}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 p-12 text-center dark:border-slate-700">
            <p className="text-sm text-slate-600 dark:text-slate-400">{t.projects.emptyState}</p>
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className="mt-4 min-h-10 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
            >
              {t.projects.resetFilter}
            </button>
          </div>
        )}
      </div>

      {/* Project Details Lightbox / Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0D1526]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-[#070B14]">
              <ProjectVisual project={selectedProject} language={language} />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={t.projects.modal.close}
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-black/75 text-white backdrop-blur-md transition-colors hover:bg-black focus-visible:outline-2 focus-visible:outline-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                <span>{t.projects.categories[selectedProject.category]}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{selectedProject.year}</span>
              </div>

              <h3
                id="project-modal-title"
                className="font-display mt-2 text-2xl font-bold text-slate-950 dark:text-white"
              >
                {selectedProject.title[language]}
              </h3>

              <div className="mt-6 space-y-5">
                <div>
                  <h4 className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                    {t.projects.modal.overview}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {selectedProject.description[language]}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 border-t border-slate-200 pt-5 sm:grid-cols-2 dark:border-slate-800">
                  <div>
                    <h4 className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                      {t.projects.modal.challenge}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {selectedProject.challenge[language]}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                      {t.projects.modal.solution}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {selectedProject.solution[language]}
                    </p>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-5 dark:border-slate-800">
                  <h4 className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                    {t.projects.modal.technologies}
                  </h4>
                  <p className="mt-1.5 text-xs font-medium text-slate-600 dark:text-slate-400">
                    {selectedProject.technologies.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-6 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="min-h-10 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  {t.projects.modal.close}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedProject.title[language];
                    setSelectedProject(null);
                    onDiscussProject(title);
                  }}
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:hover:bg-[#3B82F6]"
                >
                  <span>{t.projects.modal.discussSimilar}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
