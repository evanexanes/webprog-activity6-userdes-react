import { useMemo, useState } from 'react';
import {
  ABOUT_STATS,
  CERTIFICATE_GROUPS,
  CERT_CATEGORIES,
  COURSEWORK_ASSESSMENTS,
  SKILL_GROUPS,
} from '../data/aboutData';
import { EDUCATION_ITEMS, PROFILE_META } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';
import CtaBand from './CtaBand';
import { CalendarIcon, MinusIcon, PlusIcon, SearchIcon } from './Icons';

export default function AboutSection({ onNavigate }) {
  const [showAllCerts, setShowAllCerts] = useState(false);
  const [certFilter, setCertFilter] = useState('');

  const filteredCertGroups = useMemo(() => {
    const query = certFilter.trim().toLowerCase();
    if (!query) return CERTIFICATE_GROUPS;

    return CERTIFICATE_GROUPS.map((group) => ({
      ...group,
      items: group.items.filter(
        (cert) =>
          cert.title.toLowerCase().includes(query) ||
          cert.issuer.toLowerCase().includes(query),
      ),
    })).filter((group) => group.items.length > 0);
  }, [certFilter]);

  const matchedCertCount = useMemo(
    () =>
      filteredCertGroups.reduce((total, group) => total + group.items.length, 0),
    [filteredCertGroups],
  );

  function handleStatAction(stat) {
    if (stat.actionType === 'scroll') {
      document
        .getElementById('certificatesSection')
        ?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (stat.actionType === 'navigate') {
      onNavigate(stat.target.page, stat.target.hash);
    }
  }

  return (
    <>
      <section className="py-12 sm:py-[4.5rem]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
            <div className="min-w-0 md:order-2 md:col-span-5">
              <div className="relative md:mb-10">
                <img
                  src={assetUrl('assets/evan-exanes-1200.webp')}
                  srcSet={`${assetUrl('assets/evan-exanes-480.webp')} 480w, ${assetUrl('assets/evan-exanes-800.webp')} 800w, ${assetUrl('assets/evan-exanes-1200.webp')} 1200w`}
                  sizes="(max-width: 767px) 100vw, 540px"
                  alt="Evan Exanes portrait"
                  width={1200}
                  height={1500}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/3] w-full rounded-xl object-cover object-[50%_20%] md:aspect-[4/5]"
                />
                <div className="mt-4 rounded-xl border border-rule bg-card p-5 md:absolute md:right-5 md:-bottom-6 md:left-5 md:mt-0">
                  <div className="font-display text-lg font-semibold text-ink">
                    {PROFILE_META.name}
                  </div>
                  <p className="mb-3 text-sm text-slate">
                    Web developer and SEO specialist
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={PROFILE_META.calUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-brand-gradient inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium"
                    >
                      <CalendarIcon className="h-4 w-4" />
                      <span>Schedule a call</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    <a
                      href={`mailto:${PROFILE_META.email}`}
                      className="inline-flex min-h-11 items-center rounded-lg border-[1.5px] border-denim-brand px-3.5 py-2 text-sm font-medium text-denim transition-colors hover:bg-denim-brand/10"
                    >
                      Email me
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="min-w-0 md:order-1 md:col-span-7">
              <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-clay">
                ABOUT
              </p>
              <h1 className="mb-5 font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-ink">
                Information technology student, web developer and SEO specialist.
              </h1>
              <p className="mb-6 max-w-[38rem] text-[1.0625rem] leading-[1.65] text-slate">
                I study Bachelor of Science in Information Technology at Asia Pacific
                College, graduating in 2029, and I spend my evenings building business
                websites and making them findable. Half the job is the build; the other
                half is the technical SEO that decides whether anyone reaches it at all.
                The coursework and the production work feed each other: database
                normalisation from coursework shows up in how I structure content, and
                production deadlines show up in how I plan a school project.
              </p>

              <div className="mb-8 flex flex-wrap gap-3">
                <a
                  href={assetUrl(PROFILE_META.cvPath)}
                  download
                  className="btn-brand-gradient inline-flex min-h-11 items-center rounded-lg px-5 py-2.5 text-[0.95rem] font-medium"
                >
                  Download CV (PDF)
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('home', '#work')}
                  className="inline-flex min-h-11 items-center rounded-lg border-[1.5px] border-denim-brand px-5 py-2.5 text-[0.95rem] font-medium text-denim transition-colors hover:bg-denim-brand/10"
                >
                  See the work
                </button>
              </div>

              <div className="rounded-xl border border-rule bg-card p-5">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-0 md:divide-x md:divide-rule">
                  {ABOUT_STATS.map((stat, idx) => (
                    <div
                      key={stat.id}
                      className={`${
                        idx > 0 ? 'border-t border-rule pt-4 md:border-t-0 md:pt-0 md:pl-5' : 'md:pr-5'
                      } ${idx === 1 ? 'md:pr-5' : ''}`}
                    >
                      <div className="mb-1 font-display text-[2.25rem] font-semibold leading-[1.1] text-ink">
                        {stat.number}
                      </div>
                      <div className="mb-1 font-semibold text-ink">{stat.label}</div>
                      {stat.actionType === 'external' ? (
                        <a
                          href={stat.target}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center text-sm font-medium text-denim hover:underline"
                        >
                          {stat.actionLabel}{' '}
                          <span aria-hidden="true">{'\u2197'}</span>
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleStatAction(stat)}
                          className="inline-flex min-h-11 items-center text-sm font-medium text-denim hover:underline"
                        >
                          {stat.actionLabel}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-rule py-14 sm:py-[4.5rem]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mb-3 font-display text-[clamp(1.6rem,3vw,2rem)] font-semibold leading-[1.2] text-ink">
            What I actually use
          </h2>
          <p className="mb-10 text-slate">
            Grouped by how confident I am, not by how impressive it looks. The last group
            is honest about where I am still learning.
          </p>

          <div>
            {SKILL_GROUPS.map((group) => (
              <div key={group.id} className="border-t border-rule py-7">
                <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
                  <div className="md:col-span-3">
                    <span className="font-semibold text-slate">{group.label}</span>
                  </div>
                  <div className="min-w-0 md:col-span-9">
                    <div
                      className={
                        group.isPrimary
                          ? 'flex flex-wrap items-baseline font-display text-[clamp(1.35rem,2.5vw,1.85rem)] font-semibold leading-[1.35] text-ink'
                          : 'flex flex-wrap items-baseline text-lg font-semibold leading-relaxed text-ink'
                      }
                    >
                      {group.items.map((item, idx) => (
                        <span key={item} className="inline-flex items-baseline">
                          <span>{item}</span>
                          {idx < group.items.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="px-2 font-normal text-denim-brand"
                            >
                              /
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                    {group.note && (
                      <p className="mt-2 mb-0 text-sm text-slate">{group.note}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-rule py-14 sm:py-[4.5rem]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mb-5 font-display text-[clamp(1.6rem,3vw,2rem)] font-semibold leading-[1.2] text-ink">
            How that shows up
          </h2>
          <div className="max-w-[68ch] space-y-4 leading-[1.68] text-slate">
            <p>
              Most of my work is the unglamorous half of a website: making a template that
              someone else can fill in, making a layout hold at 360 pixels, and making
              sure the text is still readable when an editor pastes in twice as much as
              expected.
            </p>
            <p>
              The other unglamorous half is search. Writing JSON-LD so a page declares
              what it is instead of hoping a crawler infers it, auditing slugs before a
              rename quietly breaks every inbound link, and collapsing redirect chains back
              to one hop. None of it is visible in a screenshot. All of it decides whether
              the page is found, and, increasingly, whether an AI assistant can quote it
              accurately or has to guess.
            </p>
            <p className="m-0">
              The coursework side gives me the vocabulary for it. Learning information
              architecture formally changed how I argue for a structure. I can now test a
              menu with real people and show why a label got removed, instead of saying it
              felt cleaner.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-rule py-14 sm:py-[4.5rem]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mb-6 font-display text-[clamp(1.6rem,3vw,2rem)] font-semibold leading-[1.2] text-ink">
            Education
          </h2>
          <ul className="border-t border-rule">
            {EDUCATION_ITEMS.map((edu) => (
              <li
                key={edu.id}
                className="grid grid-cols-[72px_minmax(0,1fr)] items-center gap-x-5 gap-y-2 border-b border-rule py-7 md:grid-cols-[200px_72px_minmax(0,1fr)] md:gap-7"
              >
                <span className="col-span-2 text-[0.9375rem] font-medium text-slate md:col-span-1">
                  {edu.period}
                </span>
                <span className="grid h-[72px] w-[72px] place-items-center overflow-hidden rounded-xl border border-rule bg-white shadow-sm">
                  <img
                    src={assetUrl(edu.logo)}
                    alt=""
                    width={256}
                    height={256}
                    loading="lazy"
                    decoding="async"
                    className="h-14 w-14 object-contain"
                  />
                </span>
                <div className="min-w-0">
                  <p className="m-0 font-display text-[clamp(1.35rem,1rem+1.4vw,2rem)] font-semibold leading-[1.15] text-ink">
                    <a
                      href={edu.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={edu.ariaLabel}
                      className="inline-flex min-h-11 items-center underline decoration-rule decoration-2 underline-offset-4 hover:decoration-current"
                    >
                      {edu.school}
                    </a>
                  </p>
                  <p className="mt-1 mb-0 text-slate">{edu.program}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="certificatesSection"
        className="border-t border-rule py-14 sm:py-[4.5rem]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="mb-3 font-display text-[clamp(1.6rem,3vw,2rem)] font-semibold leading-[1.2] text-ink">
                33 certificates, each with its proof
              </h2>
              <p className="m-0 text-slate">
                Short courses I finished alongside my degree, most of them on LinkedIn
                Learning and DataCamp. Every certificate opens as a PDF. Where the issuer
                keeps a public record, a Verify link opens it on their site.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-rule bg-card p-5">
                <div className="mb-2.5 flex items-start gap-3">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-clay">
                    PDF
                  </span>
                  <span className="text-sm text-slate">
                    The certificate file, hosted on this site. All 33.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="shrink-0 whitespace-nowrap text-sm font-semibold text-denim">
                    Verify <span aria-hidden="true">{'\u2197'}</span>
                  </span>
                  <span className="text-sm text-slate">
                    The issuer&apos;s own record, on Credly or LinkedIn. 13 of the 33.
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CERT_CATEGORIES.map((category) => (
              <div
                key={category.id}
                className="rounded-xl border border-rule bg-card p-6"
              >
                <div className="mb-2 font-display text-[2.25rem] font-semibold leading-[1.1] text-ink">
                  {category.count}
                </div>
                <h3 className="mb-2 font-display text-base font-semibold text-ink underline underline-offset-4">
                  {category.title}
                </h3>
                <p className="m-0 text-sm text-slate">{category.summary}</p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowAllCerts((prev) => !prev)}
            aria-expanded={showAllCerts}
            aria-controls="certificates-explorer"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border-[1.5px] border-denim-brand px-5 py-3 text-[0.95rem] font-medium text-denim transition-colors hover:bg-denim-brand/10"
          >
            {showAllCerts ? (
              <>
                <MinusIcon className="h-4 w-4" />
                <span>Hide the certificates</span>
              </>
            ) : (
              <>
                <PlusIcon className="h-4 w-4" />
                <span>Show all 33 certificates</span>
              </>
            )}
          </button>

          {showAllCerts && (
            <div id="certificates-explorer" className="mt-6 space-y-6">
              <div className="flex flex-col gap-3 rounded-xl border border-rule bg-card p-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="w-full sm:max-w-sm">
                  <label
                    htmlFor="cert-search"
                    className="mb-1.5 block text-sm font-semibold text-ink"
                  >
                    Filter certificates by title or issuer
                  </label>
                  <div className="relative flex items-center">
                    <SearchIcon className="pointer-events-none absolute left-3 h-4 w-4 text-slate" />
                    <input
                      id="cert-search"
                      type="search"
                      value={certFilter}
                      onChange={(e) => setCertFilter(e.target.value)}
                      placeholder="Python, DataCamp, Credly..."
                      className="min-h-11 w-full rounded-lg border border-border-ui bg-canvas py-2 pr-3 pl-9 text-sm text-ink placeholder:text-slate focus:border-denim-brand"
                    />
                  </div>
                </div>
                <p aria-live="polite" className="m-0 text-sm text-slate">
                  Showing {matchedCertCount} of 33 certificates
                </p>
              </div>

              {filteredCertGroups.length === 0 ? (
                <div className="rounded-xl border border-rule bg-card p-8 text-center">
                  <p className="mb-4 text-slate">
                    No certificates match &ldquo;{certFilter.trim()}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => setCertFilter('')}
                    className="inline-flex min-h-11 items-center rounded-lg border-[1.5px] border-denim-brand px-4 py-2 text-sm font-medium text-denim hover:bg-denim-brand/10"
                  >
                    Clear filter
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {filteredCertGroups.map((group) => (
                    <div
                      key={group.id}
                      className="flex flex-col rounded-xl border border-rule bg-card"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule px-5 py-3.5">
                        <h3 className="m-0 font-display text-base font-semibold text-ink">
                          {group.title}
                        </h3>
                        <span className="text-sm text-slate">{group.countLabel}</span>
                      </div>
                      <ul className="divide-y divide-rule">
                        {group.items.map((item) => (
                          <li
                            key={item.id}
                            className="flex flex-wrap items-center justify-between gap-2 px-5 py-2.5"
                          >
                            <span className="min-w-0 flex-1">
                              <span className="block font-medium text-ink">
                                {item.title}
                              </span>
                              <span className="text-sm text-slate">{item.issuer}</span>
                            </span>
                            <span className="flex items-center gap-1">
                              <a
                                href={assetUrl(item.pdf)}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${item.title} certificate (PDF, opens in a new tab)`}
                                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-2.5 text-sm font-semibold text-denim hover:bg-denim-brand/10 hover:underline"
                              >
                                PDF
                              </a>
                              {item.verifyUrl && (
                                <a
                                  href={item.verifyUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`Verify ${item.title} on issuer site (opens in a new tab)`}
                                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-2.5 text-sm font-semibold text-denim hover:bg-denim-brand/10 hover:underline"
                                >
                                  Verify <span aria-hidden="true">{'\u2197'}</span>
                                </a>
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="mt-12 border-t border-rule pt-8">
            <h3 className="mb-2 font-display text-xl font-semibold text-ink">
              Coursework assessments
            </h3>
            <p className="mb-5 text-slate">
              Final tests passed on OpenEDG as part of coursework. No certificate was
              issued, so these are not counted above.
            </p>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {COURSEWORK_ASSESSMENTS.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-rule bg-card p-4"
                >
                  <span className="font-semibold text-ink">{item.title}</span>
                  <span className="text-sm text-slate">{item.result}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand heading="Want to work together?" />
    </>
  );
}
