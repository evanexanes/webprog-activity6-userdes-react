import { PROJECT_CATEGORIES, PROJECT_GROUPS } from '../data/projects';
import { BookmarkIcon, SearchIcon } from './Icons';
import ProjectCard from './ProjectCard';

export default function WorkSection({
  projects,
  totalCount,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  showSavedOnly,
  onToggleSavedOnly,
  savedSlugs,
  onToggleSave,
  onSelectProject,
  onResetFilters,
}) {
  const isDefaultGroupedView =
    activeCategory === 'All' && !searchQuery.trim() && !showSavedOnly;

  return (
    <section id="work" className="border-t border-rule py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 rounded-xl border border-rule bg-card p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 flex-1">
              <div className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] font-mono text-clay">
                Filter &amp; search portfolio
              </div>
              <div
                role="group"
                aria-label="Filter projects by category"
                className="flex flex-wrap gap-2"
              >
                {PROJECT_CATEGORIES.map((category) => {
                  const selected = !showSavedOnly && activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => {
                        if (showSavedOnly) onToggleSavedOnly(false);
                        onCategoryChange(category);
                      }}
                      aria-pressed={selected}
                      className={`inline-flex min-h-11 items-center rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors ${
                        selected
                          ? 'btn-brand-gradient border-transparent text-white'
                          : 'border-border-ui bg-canvas text-ink hover:border-denim-brand hover:text-denim'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => onToggleSavedOnly(!showSavedOnly)}
                  aria-pressed={showSavedOnly}
                  className={`inline-flex min-h-11 items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors ${
                    showSavedOnly
                      ? 'btn-brand-gradient border-transparent text-white'
                      : 'border-border-ui bg-canvas text-ink hover:border-denim-brand hover:text-denim'
                  }`}
                >
                  <BookmarkIcon className="h-4 w-4" filled={showSavedOnly} />
                  <span>Saved ({savedSlugs.length})</span>
                </button>
              </div>
            </div>

            <div className="w-full lg:max-w-xs">
              <label
                htmlFor="project-search"
                className="mb-1.5 block text-sm font-semibold text-ink"
              >
                Search projects
              </label>
              <div className="relative flex items-center">
                <SearchIcon className="pointer-events-none absolute left-3 h-4 w-4 text-slate" />
                <input
                  id="project-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="WordPress, Python, SEO..."
                  className="min-h-11 w-full rounded-lg border border-border-ui bg-canvas py-2 pr-3 pl-9 text-sm text-ink placeholder:text-slate focus:border-denim-brand"
                />
              </div>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-3 text-sm text-slate">
            <p aria-live="polite" className="m-0">
              Showing {projects.length} of {totalCount} projects
            </p>
            {!isDefaultGroupedView && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex min-h-11 items-center rounded-lg px-2.5 text-sm font-medium text-denim hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {projects.length === 0 ? (
          <div className="rounded-xl border border-rule bg-card p-8 text-center">
            <h2 className="font-display text-xl font-semibold text-ink">
              No projects match those filters
            </h2>
            <p className="mx-auto mt-2 max-w-md text-slate">
              {showSavedOnly && savedSlugs.length === 0
                ? 'You have not bookmarked any case studies yet. Use Save on a project card or reset filters to view all projects.'
                : 'No case studies match your active category or search text. Clear the filters to return to the full list.'}
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="btn-brand-gradient mt-5 inline-flex min-h-11 items-center rounded-lg px-5 py-2.5 text-sm font-medium"
            >
              Reset filters
            </button>
          </div>
        ) : isDefaultGroupedView ? (
          <div className="space-y-12">
            {PROJECT_GROUPS.map((group) => {
              const groupProjects = projects.filter((item) => item.group === group.id);
              return (
                <div key={group.id}>
                  <h2 className="mb-3 font-display text-[clamp(1.6rem,3vw,2rem)] font-semibold leading-[1.2] text-ink">
                    {group.heading}
                  </h2>
                  <p className="mb-8 max-w-[42rem] text-slate">{group.description}</p>
                  <div>
                    {groupProjects.map((project) => (
                      <ProjectCard
                        key={project.slug}
                        project={project}
                        isSaved={savedSlugs.includes(project.slug)}
                        onToggleSave={onToggleSave}
                        onSelectProject={onSelectProject}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div>
            <h2 className="mb-3 font-display text-[clamp(1.6rem,3vw,2rem)] font-semibold leading-[1.2] text-ink">
              {showSavedOnly
                ? 'Saved case studies'
                : activeCategory === 'All'
                  ? 'Matching projects'
                  : `${activeCategory} projects`}
            </h2>
            <div>
              {projects.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  isSaved={savedSlugs.includes(project.slug)}
                  onToggleSave={onToggleSave}
                  onSelectProject={onSelectProject}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
