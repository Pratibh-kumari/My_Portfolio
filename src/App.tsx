import { useCallback, useEffect, useState } from 'react';
import type { FeaturedProject } from './data/portfolio';
import type { PageRoute } from './types/nav';
import { Navbar } from './components/Navbar';
import { HomeView } from './components/HomeView';
import { AboutView } from './components/AboutView';
import { ProjectsView } from './components/ProjectsView';
import { VaultView } from './components/VaultView';
import { ContactView } from './components/ContactView';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CommandPalette } from './components/CommandPalette';
import { Footer } from './components/Footer';

function getInitialRoute(): PageRoute {
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  if (path === '/about') return 'about';
  if (path === '/projects') return 'projects';
  if (path === '/vault') return 'vault';
  if (path === '/contact') return 'contact';
  return 'home';
}

function getInitialTheme(): 'dark' | 'light' {
  try {
    const saved = localStorage.getItem('pratibha-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage access issues
  }
  return 'dark';
}

export function App() {
  const [activePage, setActivePage] = useState<PageRoute>(getInitialRoute);
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
    try {
      localStorage.setItem('pratibha-theme', theme);
    } catch {
      // ignore storage access issues
    }
  }, [theme]);

  useEffect(() => {
    const onPopState = () => setActivePage(getInitialRoute());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = useCallback((page: PageRoute) => {
    setActivePage(page);
    const nextPath = page === 'home' ? '/' : `/${page}`;
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        activePage={activePage}
        onNavigate={navigate}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCmd={() => setCmdOpen(true)}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomeView onNavigate={navigate} onSelectProject={setSelectedProject} />
        )}
        {activePage === 'about' && <AboutView />}
        {activePage === 'projects' && (
          <ProjectsView onSelectProject={setSelectedProject} />
        )}
        {activePage === 'vault' && <VaultView />}
        {activePage === 'contact' && <ContactView />}
      </main>

      <Footer />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onNavigate={navigate}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}

export default App;
