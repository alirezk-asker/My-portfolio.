import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DitherWaveDivider } from './components/DitherWaveDivider';
import { DarkStudioSection } from './components/DarkStudioSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { PricingFaqSection } from './components/PricingFaqSection';
import { Footer } from './components/Footer';
import { SubPages } from './components/SubPages';
import { WorkCatalogPage } from './components/WorkCatalogPage';
import { StudioRoute } from './data/studioData';

function routeToHash(route: StudioRoute): string {
  switch (route.page) {
    case 'work':
      return '#/work';
    case 'ux-design':
      return '#/ux-design';
    case 'development':
      return '#/development';
    case 'security':
      return '#/security';
    case 'about':
      return '#/about';
    case 'case-study':
      return `#/work/${route.projectId}`;
    default:
      return route.section ? `#${route.section}` : '#studio';
  }
}

function hashToRoute(hash: string): StudioRoute {
  if (hash === '#/work') return { page: 'work' };
  if (hash === '#/ux-design') return { page: 'ux-design' };
  if (hash === '#/development') return { page: 'development' };
  if (hash === '#/security') return { page: 'security' };
  if (hash === '#/about') return { page: 'about' };
  if (hash.startsWith('#/work/')) {
    return { page: 'case-study', projectId: hash.replace('#/work/', '') };
  }
  const cleanSection = hash.replace('#', '');
  if (cleanSection) return { page: 'home', section: cleanSection };
  return { page: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<StudioRoute>(() =>
    hashToRoute(window.location.hash)
  );
  const [preselectedTier, setPreselectedTier] = useState<string | undefined>(undefined);
  const [activeSection, setActiveSection] = useState('studio');

  // Sync browser Back/Forward navigation
  useEffect(() => {
    const onHashChange = () => {
      setRoute(hashToRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Track visible section on home page
  useEffect(() => {
    if (route.page !== 'home') return;
    const ids = ['studio', 'about', 'how-it-works', 'work', 'pricing', 'faq', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px' }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [route.page]);

  const navigate = (nextRoute: StudioRoute) => {
    const targetHash = routeToHash(nextRoute);
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }

    if (nextRoute.page === 'home') {
      const wasSubPage = route.page !== 'home';
      setRoute({ page: 'home' });
      const sectionId = nextRoute.section || 'studio';
      setTimeout(
        () => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        },
        wasSubPage ? 40 : 0
      );
    } else {
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  };

  const handleStartProject = (preset?: string) => {
    if (preset) setPreselectedTier(preset);
    navigate({ page: 'home', section: 'contact' });
  };

  return (
    <div className="min-h-screen bg-[#F4F4F5] text-[#0D0D0F] overflow-x-clip">
      <Navbar
        currentRoute={route}
        activeSection={activeSection}
        onNavigate={navigate}
      />

      {route.page === 'home' ? (
        <main>
          <HeroSection
            onOpenContact={() => handleStartProject()}
            onSeeWork={() => navigate({ page: 'work' })}
          />

          <DitherWaveDivider direction="light-to-dark" />

          <DarkStudioSection onNavigate={navigate} />

          <HowItWorksSection onNavigate={navigate} />

          <DitherWaveDivider direction="dark-to-light" />

          <SelectedWorkSection
            onSelectProject={(proj) =>
              navigate({ page: 'case-study', projectId: proj.id })
            }
            onStartProject={() => handleStartProject()}
            onSeeAllWork={() => navigate({ page: 'work' })}
          />

          <PricingFaqSection
            selectedSize={preselectedTier}
            onSelectSize={(size) => setPreselectedTier(size)}
          />
        </main>
      ) : route.page === 'work' ? (
        <main>
          <WorkCatalogPage
            onNavigate={navigate}
            onStartProject={handleStartProject}
          />
        </main>
      ) : (
        <main>
          <SubPages
            route={route}
            onNavigate={navigate}
            onStartProject={handleStartProject}
          />
        </main>
      )}

      <Footer onNavigate={navigate} />
    </div>
  );
}
