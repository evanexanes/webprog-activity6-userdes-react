import { assetUrl } from '../utils/assetUrl';
import CtaBand from './CtaBand';
import {
  BookmarkIcon,
  ChevronRightIcon,
  ExternalLinkIcon,
  GitHubIcon,
  GridIcon,
  InfoIcon,
  LayersIcon,
  PersonIcon,
} from './Icons';

const FACT_ICONS = {
  person: PersonIcon,
  grid: GridIcon,
  stack: LayersIcon,
};

export default function CaseStudyView({
  project,
  nextProject,
  isSaved,
  onToggleSave,
  onBack,
  onSelectProject,
  onNavigate,
}) {
  return (
    <>
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="inline-flex min-h-11 items-center text-denim hover:underline"
                >
                  Home
                </a>
              </li>
              <li aria-hidden="true">&rsaquo;</li>
              <li>
                <a
                  href="#work"
                  onClick={(e) => {
                    e.preventDefault();
                    onBack();
                  }}
                  className="inline-flex min-h-11 items-center text-denim hover:underline"
                >
                  Work
                </a>
              </li>
              <li aria-hidden="true">&rsaquo;</li>
              <li aria-current="page" className="text-ink">
                Case study: {project.title}
              </li>
            </ol>
          </nav>

          <h1 className="mb-5 max-w-[14ch] font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-ink">
            {project.headline}
          </h1>
          <p className="mb-6 max-w-[38rem] text-[1.0625rem] leading-[1.65] text-slate">
            {project.lede}
          </p>

          <div className="mb-6 flex flex-wrap gap-3">
            {project.slug === 'seo' ? (
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="btn-brand-gradient inline-flex min-h-11 items-center justify-center rounded-lg px-5 py-2.5 text-[0.95rem] font-medium"
              >
                See the structured data on Home
              </button>
            ) : project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand-gradient inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-[0.95rem] font-medium"
              >
                <span>View live site</span>
                <ExternalLinkIcon className="h-4 w-4" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-[0.95rem] font-medium transition-colors ${
                project.liveUrl || project.slug === 'seo'
                  ? 'border-[1.5px] border-denim-brand text-denim hover:bg-denim-brand/10'
                  : 'btn-brand-gradient'
              }`}
            >
              <GitHubIcon className="h-4 w-4" />
              <span>View on GitHub</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>

            <button
              type="button"
              onClick={() => onToggleSave(project.slug)}
              aria-pressed={isSaved}
              className={`inline-flex min-h-11 items-center gap-2 rounded-lg border px-4 py-2.5 text-[0.95rem] font-medium transition-colors ${
                isSaved
                  ? 'border-denim-brand bg-tag-bg text-denim'
                  : 'border-rule bg-card text-ink hover:border-denim-brand'
              }`}
            >
              <BookmarkIcon className="h-4 w-4" filled={isSaved} />
              <span>{isSaved ? 'Saved' : 'Save case study'}</span>
            </button>
          </div>

          {project.practiceNote && (
            <div
              role="note"
              className="mb-6 flex max-w-[64ch] items-start gap-2.5 text-[0.9375rem] text-slate"
            >
              <InfoIcon className="mt-0.5 h-5 w-5 shrink-0 text-denim" />
              <div>
                <strong className="font-semibold text-ink">
                  {project.practiceNote.lead}
                </strong>{' '}
                {project.practiceNote.body}
              </div>
            </div>
          )}

          <div className="mb-10 rounded-xl border border-rule bg-card p-3 sm:p-4">
            <div className="grid grid-cols-1 divide-y divide-rule lg:grid-cols-3 lg:divide-x lg:divide-y-0">
              {project.facts.map((fact) => {
                const IconComponent = FACT_ICONS[fact.icon] || GridIcon;
                return (
                  <div
                    key={fact.id}
                    className="flex items-center gap-3.5 p-3 sm:p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-tag-border bg-tag-bg text-denim">
                      <IconComponent className="h-[18px] w-[18px]" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm text-slate">{fact.label}</div>
                      <div className="font-semibold text-ink">{fact.value}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mb-2 rounded-xl border border-rule bg-card p-6 sm:p-8">
            <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
              <div className="w-full max-w-[380px] flex-1">
                <div className="mb-3 text-sm font-semibold text-slate">
                  {project.diagram.leftHeading}
                </div>
                <div className="flex flex-col gap-2">
                  {project.diagram.leftItems.map((item) => (
                    <div
                      key={item}
                      className="rounded-lg border border-border-ui bg-card px-4 py-2.5 text-sm font-medium text-ink"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="my-2 flex flex-col items-center justify-center px-2 md:my-0">
                <span className="mb-1.5 whitespace-nowrap font-mono text-xs text-denim">
                  {project.diagram.arrowLabel}
                </span>
                <div className="flex flex-col items-center md:flex-row">
                  <div className="h-10 w-0 border-l-2 border-dashed border-denim-brand md:h-0 md:w-14 md:border-t-2 md:border-l-0" />
                  <ChevronRightIcon className="-mt-1 h-4 w-4 rotate-90 text-denim-brand md:mt-0 md:-ml-1 md:rotate-0" />
                </div>
              </div>

              <div className="w-full max-w-[440px] flex-1">
                <div className="rounded-xl border-2 border-denim-brand bg-card p-6">
                  <h2 className="mb-1 font-display text-lg font-semibold text-ink">
                    {project.diagram.rightTitle}
                  </h2>
                  <p className="mb-3 text-sm text-slate">
                    {project.diagram.rightSubtitle}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.diagram.rightChips.map((chip) => (
                      <span
                        key={chip}
                        className="inline-block rounded-md border border-border-ui bg-canvas px-2.5 py-1 text-[13px] text-ink"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="mb-12 text-sm text-slate">{project.diagram.caption}</p>

          <div className="max-w-[68ch] space-y-8">
            {project.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="mb-3 font-display text-xl font-semibold text-ink">
                  {section.heading}
                </h2>
                {section.paragraphs &&
                  section.paragraphs.map((paragraph, idx) => (
                    <p key={idx} className="mb-3 leading-[1.68] text-slate last:mb-0">
                      {paragraph}
                    </p>
                  ))}
                {section.bullets && (
                  <ul className="list-disc space-y-2.5 pl-5 text-slate">
                    {section.bullets.map((bullet) => (
                      <li key={bullet.lead}>
                        <strong className="font-semibold text-ink">
                          {bullet.lead}
                        </strong>{' '}
                        {bullet.text}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 mb-6 border-t border-rule" />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex min-h-11 items-center rounded-lg border-[1.5px] border-denim-brand px-4 py-2 text-sm font-medium text-denim transition-colors hover:bg-denim-brand/10"
            >
              &larr; All work
            </button>
            {nextProject ? (
              <button
                type="button"
                onClick={() => onSelectProject(nextProject.slug)}
                className="inline-flex min-h-11 items-center rounded-lg border-[1.5px] border-denim-brand px-4 py-2 text-sm font-medium text-denim transition-colors hover:bg-denim-brand/10"
              >
                Next: {nextProject.title} &rarr;
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex min-h-11 items-center rounded-lg border-[1.5px] border-denim-brand px-4 py-2 text-sm font-medium text-denim transition-colors hover:bg-denim-brand/10"
              >
                Next: About me &rarr;
              </button>
            )}
          </div>
        </div>
      </section>

      <CtaBand heading={project.ctaHeading} />
    </>
  );
}
