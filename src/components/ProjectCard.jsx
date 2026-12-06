import { BookmarkIcon } from './Icons';

export default function ProjectCard({
  project,
  isSaved,
  onToggleSave,
  onSelectProject,
}) {
  return (
    <article className="border-t border-rule py-7">
      <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-[1.45rem] font-semibold text-ink">
          {project.title}
        </h3>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleSave(project.slug)}
            aria-pressed={isSaved}
            aria-label={
              isSaved
                ? `Remove ${project.title} from saved projects`
                : `Save ${project.title}`
            }
            className={`inline-flex min-h-11 items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
              isSaved
                ? 'border-denim-brand bg-tag-bg text-denim'
                : 'border-rule bg-card text-slate hover:border-denim-brand hover:text-ink'
            }`}
          >
            <BookmarkIcon className="h-4 w-4" filled={isSaved} />
            <span>{isSaved ? 'Saved' : 'Save'}</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(project.slug)}
            className="inline-flex min-h-11 items-center rounded-lg px-3 py-2 font-medium text-denim transition-colors hover:bg-denim-brand/10 hover:underline"
          >
            Read case study &rarr;
          </button>
        </div>
      </div>

      {project.eyebrow && (
        <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-clay">
          {project.eyebrow}
        </p>
      )}

      <p className="mb-3.5 max-w-[42rem] text-slate">{project.summary}</p>

      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="inline-block whitespace-nowrap rounded-md border border-tag-border bg-tag-bg px-2.5 py-1 font-mono text-xs font-medium text-tag-text"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
