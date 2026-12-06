import { useEffect, useMemo, useState } from 'react';
import AboutSection from './components/AboutSection';
import CaseStudyView from './components/CaseStudyView';
import ContactSection from './components/ContactSection';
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

function parseRouteFromHash() {
  const hash = window.location.hash || '';
  if (hash.startsWith('#case-study/')) {
    const slug = hash.replace('#case-study/', '');
    if (PROJECTS.some((item) => item.slug === slug)) {
      return { page: 'case-study', slug };
    }
  }
  if (hash === '#about') return { page: 'about', slug: null };
  if (hash === '#contact') return { page: 'contact', slug: null };
  return { page: 'home', slug: null };
}

export default function App() {
  const [route, setRoute] = useState(parseRouteFromHash);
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
  const [cookieDialogOpen, setCookieDialogOpen] = useState(
    () => !readStoredValue('cookieConsent', null),
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Storage unavailable in restricted browser contexts.
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem('savedProjects', JSON.stringify(savedSlugs));
    } catch {
      // Ignore storage write errors.
    }
  }, [savedSlugs]);

  useEffect(() => {
    function handleHashChange() {
      setRoute(parseRouteFromHash());
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const activeProjectIndex = useMemo(() => {
    if (route.page !== 'case-study') return -1;
    return PROJECTS.findIndex((item) => item.slug === route.slug);
  }, [route]);

  const activeProject =
    activeProjectIndex >= 0 ? PROJECTS[activeProjectIndex] : null;
  const nextProject =
    activeProjectIndex >= 0 && activeProjectIndex + 1 < PROJECTS.length
      ? PROJECTS[activeProjectIndex + 1]
      : null;

  useEffect(() => {
    if (route.page === 'about') {
      document.title = 'About | Evan Exanes';
    } else if (route.page === 'contact') {
      document.title = 'Contact | Evan Exanes';
    } else if (route.page === 'case-study' && activeProject) {
      document.title = `${activeProject.title} | Evan Exanes`;
    } else {
      document.title = 'Evan Exanes | Web Developer & SEO Specialist';
    }
  }, [route.page, activeProject]);

  const filteredProjects = useMemo(() => {
    const needle = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      if (showSavedOnly && !savedSlugs.includes(project.slug)) return false;
      if (
        !showSavedOnly &&
        activeCategory !== 'All' &&
        project.category !== activeCategory
      ) {
        return false;
      }
      if (!needle) return true;
      const haystack = [
        project.title,
        project.summary,
        project.category,
        ...project.tags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [activeCategory, searchQuery, showSavedOnly, savedSlugs]);

  function handleNavigate(page, targetHash) {
    if (page === 'about') {
      window.location.hash = '#about';
      setRoute({ page: 'about', slug: null });
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    if (page === 'contact') {
      window.location.hash = '#contact';
      setRoute({ page: 'contact', slug: null });
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const nextHash = targetHash === '#work' ? '#work' : '#home';
    window.location.hash = nextHash;
    setRoute({ page: 'home', slug: null });
    if (nextHash === '#work') {
      window.requestAnimationFrame(() => {
        document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  function handleSelectProject(slug) {
    window.location.hash = `#case-study/${slug}`;
    setRoute({ page: 'case-study', slug });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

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

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:border-2 focus:border-denim-brand focus:bg-card focus:px-4 focus:py-2 focus:font-medium focus:text-ink"
      >
        Skip to main content
      </a>

      <Navbar
        activePage={route.page}
        onNavigate={handleNavigate}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        savedCount={savedSlugs.length}
      />

      <main id="main" className="flex-1">
        {route.page === 'home' && (
          <>
            <Hero onSeeWork={() => handleNavigate('home', '#work')} />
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
              onSelectProject={handleSelectProject}
              onResetFilters={handleResetFilters}
            />
            <TestimonialsCarousel />
            <HandoverSection onNavigate={handleNavigate} />
            <CtaBand />
          </>
        )}

        {route.page === 'case-study' && activeProject && (
          <CaseStudyView
            project={activeProject}
            nextProject={nextProject}
            isSaved={savedSlugs.includes(activeProject.slug)}
            onToggleSave={handleToggleSave}
            onBack={() => handleNavigate('home', '#work')}
            onSelectProject={handleSelectProject}
            onNavigate={handleNavigate}
          />
        )}

        {route.page === 'about' && <AboutSection onNavigate={handleNavigate} />}

        {route.page === 'contact' && (
          <ContactSection embedsAllowed={consent === 'allowed'} />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onSelectProject={handleSelectProject}
        onOpenCookieSettings={() => setCookieDialogOpen(true)}
      />

      <CookieBanner
        isOpen={cookieDialogOpen}
        onAllow={handleAllowConsent}
        onDecline={handleDeclineConsent}
        onClose={() => setCookieDialogOpen(false)}
      />
    </div>
  );
}
