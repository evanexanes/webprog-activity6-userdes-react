import { useState } from 'react';
import { TESTIMONIALS } from '../data/testimonials';
import { assetUrl } from '../utils/assetUrl';
import { ChevronLeftIcon, ChevronRightIcon } from './Icons';

export default function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const activeItem = TESTIMONIALS[currentIndex];
  const total = TESTIMONIALS.length;

  function handlePrev() {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }

  function handleNext() {
    setCurrentIndex((prev) => (prev + 1) % total);
  }

  return (
    <section className="border-t border-rule py-14 sm:py-[4.5rem]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="mb-3 font-display text-[clamp(1.6rem,3vw,2rem)] font-semibold leading-[1.2] text-ink">
          From people I have worked with
        </h2>
        <p className="mb-10 max-w-[42rem] text-slate">
          Short comments from classmates and collaborators on what working with me was
          like.
        </p>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Testimonials"
          className="grid grid-cols-1 items-center gap-y-6 md:grid-cols-[44px_minmax(0,1fr)_44px] md:gap-x-6"
        >
          <div className="order-1 min-w-0 md:order-2">
            <figure
              key={activeItem.id}
              className="m-0 grid grid-cols-1 items-center gap-5 py-2 md:grid-cols-[240px_minmax(0,1fr)] md:gap-x-14 md:gap-y-4"
            >
              <img
                src={assetUrl(activeItem.photo)}
                alt={activeItem.alt}
                width={240}
                height={240}
                loading="lazy"
                decoding="async"
                className="h-24 w-24 rounded-full object-cover object-[50%_35%] md:row-span-3 md:h-[240px] md:w-[240px]"
              />
              <span
                aria-hidden="true"
                className="hidden h-12 font-display text-[104px] font-semibold leading-[0.7] text-denim-brand md:block"
              >
                &ldquo;
              </span>
              <blockquote className="m-0 text-lg leading-[1.55] text-ink md:text-[1.375rem]">
                <p className="m-0">{activeItem.quote}</p>
              </blockquote>
              <figcaption className="flex flex-col gap-0.5">
                <span className="font-display text-[1.1875rem] font-semibold leading-tight text-ink">
                  {activeItem.name}
                </span>
                <span className="text-[0.9375rem] leading-snug text-slate">
                  {activeItem.role}
                </span>
              </figcaption>
            </figure>
          </div>

          <div className="order-2 flex items-center justify-between gap-3 md:contents">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-denim-brand text-white transition-opacity hover:opacity-90 md:order-1"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>

            <p
              aria-live="polite"
              className="m-0 font-mono text-[0.9375rem] tabular-nums text-slate md:order-4 md:col-start-2 md:justify-self-start"
            >
              {currentIndex + 1} / {total}
            </p>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-denim-brand text-white transition-opacity hover:opacity-90 md:order-3"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
