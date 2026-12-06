import { useState } from 'react';
import { HERO_SCHEMA_JSON, HERO_STATS, PROFILE_META } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';
import { CodeIcon, GraduationCapIcon, MapPinIcon, SearchIcon } from './Icons';

const STAT_ICONS = {
  map: MapPinIcon,
  code: CodeIcon,
  search: SearchIcon,
  grad: GraduationCapIcon,
};

export default function Hero({ onSeeWork }) {
  const [copied, setCopied] = useState(false);

  async function handleCopySchema() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(HERO_SCHEMA_JSON);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="home" className="py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-6">
            <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-clay">
              WEB DEVELOPER &amp; SEO SPECIALIST
            </p>
            <h1 className="max-w-[14ch] font-display text-[clamp(2.1rem,4vw,3.15rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
              I build business websites that stay fast and get found.
            </h1>
            <p className="mt-5 max-w-[36rem] text-[1.0625rem] leading-[1.65] text-slate">
              Information technology coursework alongside hands-on production work on
              corporate sites, blogs and online stores. I use WordPress and Elementor for
              content teams, and hand-written HTML, CSS, and React where a page has to be
              exact. The other half of the job is the technical SEO that decides whether a
              search engine, or an AI assistant, can read the result at all: structured
              data, clean slugs, redirects that do not chain.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={assetUrl(PROFILE_META.cvPath)}
                download
                className="btn-brand-gradient inline-flex min-h-11 items-center justify-center rounded-lg px-5 py-2.5 text-[0.95rem] font-medium transition-opacity"
              >
                Download CV (PDF)
              </a>
              <button
                type="button"
                onClick={onSeeWork}
                className="inline-flex min-h-11 items-center justify-center rounded-lg border-[1.5px] border-denim-brand px-5 py-2.5 text-[0.95rem] font-medium text-denim transition-colors hover:bg-denim-brand/10"
              >
                See the work
              </button>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="rounded-lg border border-denim-brand bg-[#13161C] p-5 font-mono text-[13px] leading-[1.6] text-[#E8E5DC]">
              <div className="mb-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-[11px] w-[11px] rounded-full bg-[#FF5F56]" />
                  <span className="h-[11px] w-[11px] rounded-full bg-[#FFBD2E]" />
                  <span className="h-[11px] w-[11px] rounded-full bg-[#27C93F]" />
                </div>
                <button
                  type="button"
                  onClick={handleCopySchema}
                  className="inline-flex min-h-11 items-center rounded-md border border-[#3E4656] px-3 py-1.5 text-xs font-medium text-[#E8E5DC] transition-colors hover:border-[#8FABD4] hover:bg-white/10"
                >
                  {copied ? 'Copied JSON-LD' : 'Copy JSON-LD'}
                </button>
              </div>
              <pre className="m-0 overflow-x-auto">
                <code>
                  <span className="text-[#A9AFBB]">
                    {'// What a search engine reads on this page'}
                  </span>
                  {'\n{\n  '}
                  <span className="text-[#8FABD4]">"@type"</span>
                  {': '}
                  <span className="text-[#E8E5DC]">"Person"</span>
                  {',\n  '}
                  <span className="text-[#8FABD4]">"name"</span>
                  {': '}
                  <span className="text-[#E8E5DC]">"Evan Prens P. Exanes"</span>
                  {',\n  '}
                  <span className="text-[#8FABD4]">"jobTitle"</span>
                  {': '}
                  <span className="text-[#E8E5DC]">"Web Developer & SEO Specialist"</span>
                  {',\n  '}
                  <span className="text-[#8FABD4]">"knowsAbout"</span>
                  {': [\n    '}
                  <span className="text-[#E8E5DC]">"Technical SEO"</span>
                  {',\n    '}
                  <span className="text-[#E8E5DC]">"JSON-LD structured data"</span>
                  {',\n    '}
                  <span className="text-[#E8E5DC]">"Generative Engine Optimization"</span>
                  {'\n  ]\n}'}
                </code>
              </pre>
            </div>
            <p className="mt-2.5 text-sm text-slate">
              An excerpt of the structured data this page carries. The layout is for people;
              this is for search engines and AI assistants.
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-xl border border-rule bg-card">
          <div className="grid grid-cols-1 divide-y divide-rule sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {HERO_STATS.map((stat, index) => {
              const IconComponent = STAT_ICONS[stat.icon] || CodeIcon;
              const smBorder =
                index < 2 ? 'sm:border-b sm:border-rule lg:border-b-0' : '';
              const smColBorder =
                index % 2 === 0 ? 'sm:border-r sm:border-rule lg:border-r-0' : '';
              return (
                <div
                  key={stat.id}
                  className={`flex items-center gap-3.5 p-5 ${smBorder} ${smColBorder}`}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-tag-border bg-tag-bg text-denim">
                    <IconComponent className="h-[18px] w-[18px]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm text-slate">{stat.label}</div>
                    <div className="font-semibold leading-snug text-ink">{stat.value}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
