import { PROJECTS } from '../data/projects';
import { PROFILE_META, SOCIAL_LINKS } from '../data/siteData';
import { assetUrl } from '../utils/assetUrl';
import {
  BrandLogo,
  CalendarIcon,
  ClockIcon,
  FacebookIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from './Icons';

const SOCIAL_ICONS = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  facebook: FacebookIcon,
};

export default function Footer({
  onNavigate,
  onSelectProject,
  onOpenCookieSettings,
}) {
  return (
    <footer className="footer-gradient pt-16 pb-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="mb-3 flex items-center gap-2.5">
              <BrandLogo className="h-7 w-7 shrink-0" inverse />
              <span className="font-display text-lg font-semibold text-white">
                {PROFILE_META.name}
              </span>
            </div>
            <p className="mb-5 max-w-xs text-sm leading-relaxed text-white/80">
              Web developer and SEO specialist in Metro Manila. I build business websites
              that stay fast and get found.
            </p>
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
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
                  >
                    <IconComponent className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-4 font-display text-base font-semibold text-white">Pages</h3>
            <ul className="space-y-0.5 text-[0.9375rem]">
              <li>
                <a
                  href="#work"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', '#work');
                  }}
                  className="inline-flex min-h-11 min-w-11 items-center text-white/80 hover:text-white"
                >
                  Work
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about');
                  }}
                  className="inline-flex min-h-11 min-w-11 items-center text-white/80 hover:text-white"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="inline-flex min-h-11 min-w-11 items-center text-white/80 hover:text-white"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href={assetUrl(PROFILE_META.cvPath)}
                  download
                  className="inline-flex min-h-11 min-w-11 items-center text-white/80 hover:text-white"
                >
                  Download CV (PDF)
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-4 font-display text-base font-semibold text-white">Work</h3>
            <ul className="space-y-0.5 text-[0.9375rem]">
              {PROJECTS.map((project) => (
                <li key={project.slug}>
                  <a
                    href={`#case-study/${project.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectProject(project.slug);
                    }}
                    className="inline-flex min-h-11 items-center text-white/80 hover:text-white"
                  >
                    {project.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-4 font-display text-base font-semibold text-white">
              Contact
            </h3>
            <ul className="space-y-1 text-[0.9375rem]">
              <li>
                <a
                  href={`mailto:${PROFILE_META.email}`}
                  className="inline-flex min-h-11 items-center gap-2 break-all text-white/80 hover:text-white"
                >
                  <MailIcon className="h-4 w-4 shrink-0" />
                  <span>{PROFILE_META.email}</span>
                </a>
              </li>
              <li className="flex min-h-11 items-center gap-2 text-white/80">
                <MapPinIcon className="h-4 w-4 shrink-0" />
                <span>{PROFILE_META.location}</span>
              </li>
              <li className="flex min-h-11 items-center gap-2 text-white/80">
                <ClockIcon className="h-4 w-4 shrink-0" />
                <span>{PROFILE_META.replyWindow}</span>
              </li>
              <li>
                <a
                  href={PROFILE_META.calUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 text-white/80 hover:text-white"
                >
                  <CalendarIcon className="h-4 w-4 shrink-0" />
                  <span>Schedule a call</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-6 text-sm text-white/80">
          <div>&copy; 2026 {PROFILE_META.fullName}</div>
          <button
            type="button"
            onClick={onOpenCookieSettings}
            className="inline-flex min-h-11 items-center text-sm text-white underline underline-offset-4 hover:text-white/90"
          >
            Cookie settings
          </button>
        </div>
      </div>
    </footer>
  );
}
