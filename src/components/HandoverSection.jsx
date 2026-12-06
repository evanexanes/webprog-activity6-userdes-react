import { useState } from 'react';

const TERM_DEFINITIONS = {
  AEO: 'Answer Engine Optimization: structuring content and schema so direct-answer engines quote facts accurately.',
  GEO: 'Generative Engine Optimization: making pages machine-readable for AI assistants synthesizing sources.',
};

export default function HandoverSection({ onNavigate }) {
  const [selectedTerm, setSelectedTerm] = useState(null);

  function handleToggleTerm(term) {
    setSelectedTerm((prev) => (prev === term ? null : term));
  }

  return (
    <section className="border-t border-rule py-14 sm:py-[4.5rem]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="mb-4 font-display text-[clamp(1.6rem,3vw,2rem)] font-semibold leading-[1.2] text-ink">
          Built to be handed over
        </h2>
        <div className="max-w-3xl space-y-4 text-slate">
          <p>
            A site I finish is a site someone else can run. That means named custom fields
            instead of hard-coded text, a template for anything that repeats, and a short
            written handover so the next person is not reverse-engineering my work.
          </p>
          <p>
            It also means the site is legible to machines. Structured data describes what
            a page <em>is</em> rather than leaving a crawler to guess from the layout,
            slugs stay stable so links do not rot, and redirects resolve in one hop instead
            of a chain. That work is invisible on the page and decides whether the page is
            quoted at all. That is what{' '}
            <button
              type="button"
              onClick={() => handleToggleTerm('AEO')}
              aria-expanded={selectedTerm === 'AEO'}
              className="inline-flex min-h-11 items-center rounded px-1.5 font-semibold text-denim underline decoration-dotted underline-offset-4 hover:bg-denim-brand/10"
            >
              AEO
            </button>{' '}
            and{' '}
            <button
              type="button"
              onClick={() => handleToggleTerm('GEO')}
              aria-expanded={selectedTerm === 'GEO'}
              className="inline-flex min-h-11 items-center rounded px-1.5 font-semibold text-denim underline decoration-dotted underline-offset-4 hover:bg-denim-brand/10"
            >
              GEO
            </button>{' '}
            actually mean: being readable to the assistant answering the question, not only
            to the search index.
          </p>

          {selectedTerm && (
            <div
              role="note"
              className="rounded-lg border border-tag-border bg-tag-bg px-4 py-3 text-sm text-tag-text"
            >
              <strong className="font-semibold">{selectedTerm}:</strong>{' '}
              {TERM_DEFINITIONS[selectedTerm].replace(`${selectedTerm}: `, '')}
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="btn-brand-gradient inline-flex min-h-11 items-center justify-center rounded-lg px-5 py-2.5 text-[0.95rem] font-medium"
            >
              Get in touch
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex min-h-11 items-center justify-center rounded-lg border-[1.5px] border-denim-brand px-5 py-2.5 text-[0.95rem] font-medium text-denim transition-colors hover:bg-denim-brand/10"
            >
              More about me
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
