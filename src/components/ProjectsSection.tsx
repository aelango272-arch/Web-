import { useEffect, useState } from 'react';
import { ArrowUpRight, Layers, X } from 'lucide-react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { filterProjects } from '../utils/portfolio';

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Layout Systems',
  'Web Apps',
  'UI Engineering',
];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects = filterProjects(PROJECTS, selectedCategory);

  useEffect(() => {
    if (!activeProject) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 md:py-24"
    >
      <div className="portfolio-container">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
              04. Projects
            </p>
            <h2
              id="projects-heading"
              className="font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
            >
              Selected responsive builds &amp; case studies.
            </h2>
          </div>

          {/* Interactive Category Filter Bar */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white p-1 self-start md:self-auto"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isActive}
                  className={`rounded-md px-3.5 py-2 min-h-[40px] text-xs font-semibold whitespace-nowrap shrink-0 interactive-transition ${
                    isActive
                      ? 'bg-[#0F172A] text-white'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Bento / CSS Grid */}
        <div
          data-testid="projects-grid"
          className="projects-bento-grid"
        >
          {visibleProjects.map((project, index) => {
            const isHeroSpan =
              selectedCategory === 'All' && index === 0;
            const spanClass = isHeroSpan
              ? 'md:col-span-2 lg:col-span-7'
              : selectedCategory === 'All' && index === 1
                ? 'lg:col-span-5'
                : 'lg:col-span-6';

            return (
              <article
                key={project.id}
                className={`flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white ${spanClass}`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#F1F5F9]">
                  {!failedImages[project.id] ? (
                    <img
                      src={project.imagePath}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(project.id)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                      <Layers
                        className="h-8 w-8 text-[#2563EB]"
                        aria-hidden="true"
                      />
                      <span className="font-display text-base font-semibold text-[#0F172A]">
                        {project.title}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between gap-6 p-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                      <span className="font-medium text-[#2563EB]">
                        {project.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{project.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.role}</span>
                    </div>

                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#0F172A]">
                      {project.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#475569]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-4 border-t border-[#E2E8F0] pt-4">
                    <p className="text-xs text-[#64748B]">
                      {project.stack.join(' · ')}
                    </p>

                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-medium text-[#334155]">
                        {project.outcome}
                      </span>

                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        aria-label={`View case study for ${project.title}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 min-h-[40px] text-xs font-semibold text-[#0F172A] hover:border-[#2563EB] hover:text-[#2563EB] whitespace-nowrap shrink-0 interactive-transition"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Accessible Project Detail Modal / Lightbox */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/70 p-4 backdrop-blur-xs"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white p-6 md:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
              <div className="space-y-1">
                <p className="text-xs text-[#64748B]">
                  <span className="font-medium text-[#2563EB]">
                    {activeProject.category}
                  </span>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span className="font-mono-tabular">{activeProject.year}</span>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span>{activeProject.role}</span>
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-bold tracking-tight text-[#0F172A]"
                >
                  {activeProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project case study"
                className="inline-flex items-center justify-center rounded-lg border border-[#E2E8F0] bg-white min-w-[40px] min-h-[40px] text-[#0F172A] hover:bg-[#F1F5F9] interactive-transition"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F1F5F9] aspect-[4/3]">
                {!failedImages[activeProject.id] ? (
                  <img
                    src={activeProject.imagePath}
                    alt={activeProject.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed(activeProject.id)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center p-8 text-sm text-[#475569]">
                    {activeProject.title}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-1.5">
                  <h4 className="font-display text-sm font-bold text-[#0F172A]">
                    Layout &amp; Engineering Challenge
                  </h4>
                  <p className="text-sm leading-relaxed text-[#475569]">
                    {activeProject.challenge}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h4 className="font-display text-sm font-bold text-[#0F172A]">
                    CSS3 &amp; HTML5 Solution
                  </h4>
                  <p className="text-sm leading-relaxed text-[#475569]">
                    {activeProject.solution}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-[#E2E8F0] pt-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#0F172A]">
                    Measured Outcome
                  </p>
                  <p className="text-sm text-[#334155]">
                    {activeProject.outcome}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="inline-flex items-center justify-center rounded-lg bg-[#0F172A] px-5 py-2.5 min-h-[40px] text-xs font-semibold text-white hover:bg-[#1E293B] whitespace-nowrap shrink-0 interactive-transition"
                >
                  Close Case Study
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
