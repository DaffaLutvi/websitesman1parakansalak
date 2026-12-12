import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SearchModal from './components/SearchModal';
import Lightbox, { type LightboxSlide } from './components/Lightbox';
import PlaceholderLinkModal, { type PlaceholderTarget } from './components/PlaceholderLinkModal';
import HomePage from './pages/HomePage';
import {
  ExtracurricularDetailPage,
  ExtracurricularListPage,
  FacilitiesListPage,
  FacilityDetailPage,
  GalleryPage,
  NewsDetailPage,
  NewsListPage,
  ProfilePage,
  StaffDirectoryPage
} from './pages/TemplatePages';

const STORAGE_KEY = 'sman1_parakansalak_custom_links_v1';

function parseHashRoute(): string {
  if (typeof window === 'undefined') return '/';
  const raw = window.location.hash.replace(/^#/, '').trim();
  if (!raw || raw === '/') return '/';
  return raw.startsWith('/') ? raw : `/${raw}`;
}

function loadStoredLinks(): Record<string, string> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export default function App() {
  const [route, setRoute] = useState<string>(parseHashRoute);
  const [searchOpen, setSearchOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [lightboxSlides, setLightboxSlides] = useState<LightboxSlide[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [placeholderUrls, setPlaceholderUrls] = useState<Record<string, string>>(loadStoredLinks);
  const [activePlaceholder, setActivePlaceholder] = useState<PlaceholderTarget | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigate = useCallback((nextRoute: string) => {
    const normalized = nextRoute.startsWith('/') ? nextRoute : `/${nextRoute}`;
    setRoute(normalized);
    if (typeof window !== 'undefined') {
      const targetHash = `#${normalized}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const openLightbox = useCallback((slides: LightboxSlide[], startIndex: number) => {
    setLightboxSlides(slides);
    setLightboxIndex(startIndex);
  }, []);

  const savePlaceholderUrl = useCallback((key: string, url: string) => {
    setPlaceholderUrls((prev) => {
      const next = { ...prev };
      if (url) {
        next[key] = url;
      } else {
        delete next[key];
      }
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors in restricted environments
      }
      return next;
    });
  }, []);

  const renderPage = () => {
    if (route === '/' || route === '') {
      return (
        <HomePage
          onNavigate={navigate}
          onOpenLightbox={openLightbox}
          placeholderUrls={placeholderUrls}
          onOpenPlaceholder={setActivePlaceholder}
        />
      );
    }
    if (route === '/profil') return <ProfilePage section="profil" onNavigate={navigate} />;
    if (route === '/visi-misi') return <ProfilePage section="visi-misi" onNavigate={navigate} />;
    if (route === '/sejarah') return <ProfilePage section="sejarah" onNavigate={navigate} />;
    if (route === '/profil-guru') return <StaffDirectoryPage mode="guru" onNavigate={navigate} />;
    if (route === '/profil-tata-usaha') return <StaffDirectoryPage mode="tu" onNavigate={navigate} />;
    if (route === '/fasilitas') return <FacilitiesListPage onNavigate={navigate} />;
    if (route.startsWith('/fasilitas/')) {
      const slug = route.replace('/fasilitas/', '');
      return (
        <FacilityDetailPage
          slug={slug}
          onNavigate={navigate}
          onOpenLightbox={openLightbox}
        />
      );
    }
    if (route === '/ekstrakurikuler') return <ExtracurricularListPage onNavigate={navigate} />;
    if (route.startsWith('/ekstrakurikuler/')) {
      const slug = route.replace('/ekstrakurikuler/', '');
      return (
        <ExtracurricularDetailPage
          slug={slug}
          onNavigate={navigate}
          onOpenLightbox={openLightbox}
        />
      );
    }
    if (route === '/berita') return <NewsListPage onNavigate={navigate} />;
    if (route.startsWith('/berita/')) {
      const slug = route.replace('/berita/', '');
      return <NewsDetailPage slug={slug} onNavigate={navigate} />;
    }
    if (route === '/galeri') {
      return <GalleryPage onNavigate={navigate} onOpenLightbox={openLightbox} />;
    }

    return (
      <HomePage
        onNavigate={navigate}
        onOpenLightbox={openLightbox}
        placeholderUrls={placeholderUrls}
        onOpenPlaceholder={setActivePlaceholder}
      />
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1C1917]">
      <Navbar
        currentRoute={route}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main id="konten-utama" className="flex-1">
        {renderPage()}
      </main>

      <Footer
        onNavigate={navigate}
        placeholderUrls={placeholderUrls}
        onOpenPlaceholder={setActivePlaceholder}
      />

      {/* Floating Back to Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Kembali ke atas halaman"
          className="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F2B705] text-[#1C1917] shadow-[0_8px_24px_rgba(28,25,23,0.28)] transition-all hover:bg-[#D9A100] active:scale-95"
        >
          <ArrowUp aria-hidden="true" className="h-5 w-5" />
        </button>
      )}

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />

      <Lightbox
        slides={lightboxSlides}
        activeIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />

      <PlaceholderLinkModal
        target={activePlaceholder}
        currentUrl={activePlaceholder ? placeholderUrls[activePlaceholder.key] || '' : ''}
        onSave={savePlaceholderUrl}
        onClose={() => setActivePlaceholder(null)}
      />
    </div>
  );
}
