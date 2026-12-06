import { useEffect, useRef, useState } from 'react';
import { NAV_LINKS, PROFILE_META } from '../data/siteData';
import { BrandLogo, CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';

export default function Navbar({
  activePage,
  onNavigate,
  theme,
  onToggleTheme,
  savedCount,
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const sentinelRef = useRef(null);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver((entries) => {
      const latest = entries[entries.length - 1];
      setIsScrolled(!latest.isIntersecting);
    });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  function handleNavClick(event, item) {
    event.preventDefault();
    setIsMenuOpen(false);
    onNavigate(item.page, item.hash);
  }

  function isLinkActive(item) {
    if (item.page === 'home') {
      return activePage === 'home' || activePage === 'case-study';
    }
    return activePage === item.page;
  }

  return (
    <>
      <div
        ref={sentinelRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-6 w-px"
      />
      <header
        className={`site-header sticky top-0 z-40 py-3 pointer-events-none ${
          isScrolled ? 'is-scrolled' : ''
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <nav
            aria-label="Main navigation"
            className="nav-pill-shell pointer-events-auto relative isolate rounded-[14px] border border-rule px-4 py-2 shadow-sm sm:px-5"
          >
            <div className="flex items-center justify-between gap-3">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  setIsMenuOpen(false);
                  onNavigate('home');
                }}
                className="inline-flex min-h-11 items-center gap-2.5 text-left no-underline"
              >
                <BrandLogo
                  className="h-[30px] w-[30px] shrink-0"
                  inverse={isScrolled}
                  theme={theme}
                />
                <span className="flex flex-col">
                  <span
                    className={`font-display text-[1.05rem] font-semibold leading-[1.15] underline underline-offset-3 decoration-1 ${
                      isScrolled ? 'text-white' : 'text-ink'
                    }`}
                  >
                    {PROFILE_META.name}
                  </span>
                  <span
                    className={`hidden text-xs leading-[1.15] sm:inline ${
                      isScrolled ? 'text-white/90' : 'text-slate'
                    }`}
                  >
                    {PROFILE_META.shortRole}
                  </span>
                </span>
              </a>

              <ul className="hidden items-center gap-1 lg:flex">
                {NAV_LINKS.map((item) => {
                  const active = isLinkActive(item);
                  return (
                    <li key={item.id}>
                      <a
                        href={item.hash}
                        aria-current={active ? 'page' : undefined}
                        onClick={(e) => handleNavClick(e, item)}
                        className={`inline-flex min-h-11 items-center gap-1.5 border-b-2 px-3.5 py-2 text-[0.95rem] font-medium transition-colors ${
                          isScrolled
                            ? active
                              ? 'border-white text-white'
                              : 'border-transparent text-white/90 hover:border-white/60 hover:text-white'
                            : active
                              ? 'border-denim text-ink'
                              : 'border-transparent text-ink hover:text-denim'
                        }`}
                      >
                        <span>{item.label}</span>
                        {item.id === 'work' && savedCount > 0 && (
                          <span
                            className={`inline-flex items-center justify-center rounded px-1.5 py-0.5 font-mono text-[11px] font-semibold leading-none ${
                              isScrolled
                                ? 'bg-white text-[#243B61]'
                                : 'border border-tag-border bg-tag-bg text-tag-text'
                            }`}
                            aria-label={`${savedCount} saved projects`}
                          >
                            {savedCount}
                          </span>
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-pressed={theme === 'dark'}
                  aria-label={
                    theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
                  }
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border transition-colors ${
                    isScrolled
                      ? 'border-white/70 text-white hover:border-white hover:bg-white/15'
                      : 'border-rule text-ink hover:bg-denim-brand/10 hover:text-denim'
                  }`}
                >
                  {theme === 'dark' ? (
                    <SunIcon className="h-[18px] w-[18px]" />
                  ) : (
                    <MoonIcon className="h-[18px] w-[18px]" />
                  )}
                </button>

                <a
                  href={PROFILE_META.calUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`hidden min-h-11 items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors lg:inline-flex ${
                    isScrolled
                      ? 'bg-white font-semibold text-[#243B61] hover:bg-[#ECEFF4]'
                      : 'btn-brand-gradient'
                  }`}
                >
                  Schedule a call
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>

                <button
                  ref={menuButtonRef}
                  type="button"
                  onClick={() => setIsMenuOpen((prev) => !prev)}
                  aria-expanded={isMenuOpen}
                  aria-controls="mobile-nav-panel"
                  aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                  className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-lg border px-2.5 text-sm font-medium transition-colors lg:hidden ${
                    isScrolled
                      ? 'border-white/70 text-white hover:border-white hover:bg-white/15'
                      : 'border-rule text-ink hover:bg-denim-brand/10 hover:text-denim'
                  }`}
                >
                  {isMenuOpen ? (
                    <CloseIcon className="h-5 w-5" />
                  ) : (
                    <MenuIcon className="h-5 w-5" />
                  )}
                  <span className="hidden min-[360px]:inline">Menu</span>
                </button>
              </div>
            </div>

            {isMenuOpen && (
              <div
                id="mobile-nav-panel"
                className={`mt-3 border-t pt-3 lg:hidden ${
                  isScrolled ? 'border-white/20' : 'border-rule'
                }`}
              >
                <ul className="flex flex-col gap-1">
                  {NAV_LINKS.map((item) => {
                    const active = isLinkActive(item);
                    return (
                      <li key={item.id}>
                        <a
                          href={item.hash}
                          aria-current={active ? 'page' : undefined}
                          onClick={(e) => handleNavClick(e, item)}
                          className={`flex min-h-11 items-center justify-between rounded-lg px-3 py-2 font-medium transition-colors ${
                            isScrolled
                              ? active
                                ? 'bg-white/15 text-white'
                                : 'text-white/90 hover:bg-white/10 hover:text-white'
                              : active
                                ? 'bg-tag-bg text-ink'
                                : 'text-ink hover:bg-denim-brand/10 hover:text-denim'
                          }`}
                        >
                          <span>{item.label}</span>
                          {item.id === 'work' && savedCount > 0 && (
                            <span className="rounded border border-tag-border bg-tag-bg px-2 py-0.5 font-mono text-xs text-tag-text">
                              {savedCount} saved
                            </span>
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-3">
                  <a
                    href={PROFILE_META.calUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex min-h-11 w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium ${
                      isScrolled
                        ? 'bg-white font-semibold text-[#243B61]'
                        : 'btn-brand-gradient'
                    }`}
                  >
                    Schedule a call
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              </div>
            )}
          </nav>
        </div>
      </header>
    </>
  );
}
