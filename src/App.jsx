import { useEffect, useMemo, useState } from 'react';
import CookieBanner from './components/CookieBanner';
import CtaBand from './components/CtaBand';
import Footer from './components/Footer';
import HandoverSection from './components/HandoverSection';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import TestimonialsCarousel from './components/TestimonialsCarousel';
import WorkSection from './components/WorkSection';
import { PROJECTS } from './data/projects';

function readStoredValue(key, fallback) {
  try {
    const val = localStorage.getItem(key);
    return val !== null ? val : fallback;
  } catch {
    return fallback;
  }
}

function readStoredArray(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'dark' || attr === 'light') return attr;
    const saved = readStoredValue('theme', 'light');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [savedSlugs, setSavedSlugs] = useState(() => readStoredArray('savedProjects'));

  const [consent, setConsent] = useState(() => readStoredValue('cookieConsent', null));
  const [cookieDialogOpen, setCookieDialogOpen] = useState(() => !readStoredValue('cookieConsent', null));

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Storage may be blocked in strict privacy contexts.
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem('savedProjects', JSON.stringify(savedSlugs));
    } catch {
      // Ignore storage write failure.
    }
  }, [savedSlugs]);

  const filteredProjects = useMemo(() => {
    const needle = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      if (showSavedOnly && !savedSlugs.includes(project.slug)) return false;
      if (!showSavedOnly && activeCategory !== 'All' && project.category !== activeCategory) {
        return false;
      }
      if (!needle) return true;
      const haystack = [project.title, project.summary, project.category, ...project.tags]
        .join(' ')
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [activeCategory, searchQuery, showSavedOnly, savedSlugs]);

  function handleToggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }

  function handleToggleSave(slug) {
    setSavedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug],
    );
  }

  function handleResetFilters() {
    setActiveCategory('All');
    setSearchQuery('');
    setShowSavedOnly(false);
  }

  function handleAllowConsent() {
    setConsent('allowed');
    setCookieDialogOpen(false);
    try {
      localStorage.setItem('cookieConsent', 'allowed');
    } catch {
      // Ignore storage error.
    }
  }

  function handleDeclineConsent() {
    setConsent('declined');
    setCookieDialogOpen(false);
    try {
      localStorage.setItem('cookieConsent', 'declined');
    } catch {
      // Ignore storage error.
    }
  }

  function handleScrollToWork() {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:border-2 focus:border-denim-brand focus:bg-card focus:px-4 focus:py-2 focus:font-medium focus:text-ink"
      >
        Skip to main content
      </a>

      <Navbar
        activePage="home"
        onNavigate={(_page, hash) => {
          if (hash === '#work') handleScrollToWork();
          else window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        savedCount={savedSlugs.length}
      />

      <main id="main" className="flex-1">
        <Hero onSeeWork={handleScrollToWork} />
        <WorkSection
          projects={filteredProjects}
          totalCount={PROJECTS.length}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          showSavedOnly={showSavedOnly}
          onToggleSavedOnly={setShowSavedOnly}
          savedSlugs={savedSlugs}
          onToggleSave={handleToggleSave}
          onSelectProject={() => {}}
          onResetFilters={handleResetFilters}
        />
        <TestimonialsCarousel />
        <HandoverSection onNavigate={() => {}} />
        <CtaBand />
      </main>

      <Footer
        onNavigate={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onSelectProject={() => {}}
        onOpenCookieSettings={() => setCookieDialogOpen(true)}
      />

      <CookieBanner
        isOpen={cookieDialogOpen}
        embedsAllowed={consent === 'allowed'}
        onAllow={handleAllowConsent}
        onDecline={handleDeclineConsent}
        onClose={() => setCookieDialogOpen(false)}
      />
    </div>
  );
}
