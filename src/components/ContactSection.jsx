import { useState } from 'react';
import { FAQ_ITEMS } from '../data/faqData';
import { PROFILE_META, SOCIAL_LINKS } from '../data/siteData';
import ContactForm from './ContactForm';
import {
  CalendarIcon,
  ClockIcon,
  FacebookIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MinusIcon,
  PlusIcon,
} from './Icons';

const SOCIAL_ICONS = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  facebook: FacebookIcon,
};

export default function ContactSection({ embedsAllowed }) {
  const [mapLoaded, setMapLoaded] = useState(false);
  const [openFaqId, setOpenFaqId] = useState('faq-1');

  const showMapIframe = embedsAllowed || mapLoaded;

  function handleToggleFaq(id) {
    setOpenFaqId((prev) => (prev === id ? null : id));
  }

  return (
    <>
      <section className="py-12 sm:py-[4.5rem]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-clay">
            CONTACT
          </p>
          <h1 className="mb-3 font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-ink">
            Every way to reach me, on one page.
          </h1>
          <p className="mb-10 max-w-[36rem] text-[1.0625rem] leading-[1.65] text-slate">
            Email is fastest. If you would rather not open a mail client, the form below
            validates and confirms your note right on the page.
          </p>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div id="message" className="lg:col-span-7">
              <ContactForm />
            </div>

            <div className="lg:col-span-5">
              <h2 className="mb-5 font-display text-[clamp(1.6rem,3vw,2rem)] font-semibold leading-[1.2] text-ink">
                Direct
              </h2>

              <div className="mb-6 divide-y divide-rule border-y border-rule">
                <div className="flex items-center gap-3.5 py-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-tag-border bg-tag-bg text-denim">
                    <MailIcon className="h-[18px] w-[18px]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm text-slate">Email</div>
                    <a
                      href={`mailto:${PROFILE_META.email}`}
                      className="inline-flex min-h-11 items-center break-all font-medium text-denim hover:underline"
                    >
                      {PROFILE_META.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 py-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-tag-border bg-tag-bg text-denim">
                    <ClockIcon className="h-[18px] w-[18px]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm text-slate">Working hours</div>
                    <div className="font-medium text-ink">{PROFILE_META.hours}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 py-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-tag-border bg-tag-bg text-denim">
                    <CalendarIcon className="h-[18px] w-[18px]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm text-slate">Schedule a call</div>
                    <a
                      href={PROFILE_META.calUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center font-medium text-denim hover:underline"
                    >
                      Pick a 30-min slot &rarr;
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <div className="mb-2 text-sm font-medium text-slate">Follow</div>
                <div className="flex gap-2">
                  {SOCIAL_LINKS.map((item) => {
                    const IconComponent = SOCIAL_ICONS[item.id] || GitHubIcon;
                    return (
                      <a
                        key={item.id}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.label}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-rule bg-card text-ink transition-colors hover:border-denim-brand hover:text-denim"
                      >
                        <IconComponent className="h-[18px] w-[18px]" />
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="mb-2 overflow-hidden rounded-xl border border-rule bg-card">
                <div className="aspect-[4/3] w-full">
                  {showMapIframe ? (
                    <iframe
                      src={PROFILE_META.mapEmbedUrl}
                      title="Map: Taguig City, Metro Manila"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-full w-full border-0"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-5 text-center sm:p-6">
                      <h3 className="mb-2 font-display text-lg font-semibold text-ink">
                        The map is switched off
                      </h3>
                      <p className="mb-4 max-w-[22rem] text-sm text-slate">
                        Google Maps is not loaded, so Google receives nothing from this
                        visit. Load it for this page, or use Open in Google Maps below.
                      </p>
                      <button
                        type="button"
                        onClick={() => setMapLoaded(true)}
                        className="inline-flex min-h-11 items-center rounded-lg border-[1.5px] border-denim-brand px-4 py-2 text-sm font-medium text-denim transition-colors hover:bg-denim-brand/10"
                      >
                        Load the map
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <p className="m-0 text-sm text-slate">
                Based in {PROFILE_META.location} &middot;{' '}
                <a
                  href={PROFILE_META.mapLinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-slate underline hover:text-ink"
                >
                  Open in Google Maps
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-rule py-14 sm:py-[4.5rem]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mb-3 font-display text-[clamp(1.6rem,3vw,2rem)] font-semibold leading-[1.2] text-ink">
            Questions that come up first
          </h2>
          <p className="mb-10 text-slate">
            The questions people ask before they send the first message. If yours is not
            here, the form above is the faster route.
          </p>

          <div className="max-w-[80ch] border-t border-rule">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="border-b border-rule">
                  <h3 className="m-0">
                    <button
                      type="button"
                      onClick={() => handleToggleFaq(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`${item.id}-panel`}
                      className="flex min-h-11 w-full items-start justify-between gap-5 py-4 text-left font-display text-[1.0625rem] font-semibold leading-[1.45] text-ink transition-colors hover:text-denim"
                    >
                      <span>{item.question}</span>
                      <span className="mt-1 shrink-0 text-clay">
                        {isOpen ? (
                          <MinusIcon className="h-4 w-4" />
                        ) : (
                          <PlusIcon className="h-4 w-4" />
                        )}
                      </span>
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={`${item.id}-panel`}
                      className="max-w-[64ch] space-y-3 pt-0.5 pb-6 text-slate"
                    >
                      {item.paragraphs.map((paragraph, idx) => (
                        <p key={idx} className="m-0 leading-relaxed">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
