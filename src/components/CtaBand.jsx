import { PROFILE_META } from '../data/siteData';
import { CalendarIcon } from './Icons';

export default function CtaBand({
  heading = 'Have a site that needs building or fixing?',
}) {
  return (
    <section className="py-14 sm:py-[4.5rem]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="cta-band-gradient rounded-[20px] px-5 py-10 text-center sm:px-12 sm:py-14">
          <div className="mx-auto max-w-[38rem]">
            <h2 className="mx-auto mb-3 max-w-[22ch] font-display text-[clamp(1.625rem,3.2vw,2.25rem)] font-semibold leading-[1.15] tracking-[-0.015em] text-white">
              {heading}
            </h2>
            <p className="mx-auto mb-6 max-w-[52ch] text-white/95">
              Book a 30-minute call. Tell me what the site needs, and I&apos;ll tell you
              honestly whether I&apos;m the right person for it.
            </p>
            <div className="mb-4 flex flex-wrap justify-center gap-3">
              <a
                href={PROFILE_META.calUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-[0.95rem] font-semibold text-[#253D64] transition-colors hover:bg-[#ECEFF4]"
              >
                <CalendarIcon className="h-4 w-4" />
                <span>Schedule a call</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href={`mailto:${PROFILE_META.email}`}
                className="inline-flex min-h-11 items-center justify-center rounded-lg border-[1.5px] border-white px-5 py-2.5 text-[0.95rem] font-medium text-white transition-colors hover:bg-white/15"
              >
                Email me
              </a>
            </div>
            <p className="m-0 text-sm text-white/90">
              Free, 30 minutes on Cal.com. Replies to email within one working day.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
