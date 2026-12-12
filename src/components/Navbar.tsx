import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ExternalLink, Menu, Search, X } from 'lucide-react';
import { NAV_ITEMS, SCHOOL_INFO, type NavItem } from '../data/schoolData';
import { SchoolLogo } from './OrganicMotif';

interface NavbarProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  onOpenSearch: () => void;
}

export default function Navbar({ currentRoute, onNavigate, onOpenSearch }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isActive = (item: NavItem) => {
    if (item.route === '/') return currentRoute === '/';
    if (currentRoute === item.route) return true;
    if (item.children) {
      return item.children.some((c) => currentRoute === c.route || currentRoute.startsWith(`${c.route}/`));
    }
    return currentRoute.startsWith(`${item.route}/`);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: string) => {
    e.preventDefault();
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(route);
  };

  const isHomeTop = currentRoute === '/' && !scrolled;

  return (
    <>
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#F2B705] focus:px-4 focus:py-2.5 focus:font-bold focus:text-[#1C1917] focus:shadow-lg"
      >
        Lewati ke konten utama
      </a>
      <header
        ref={navRef}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || currentRoute !== '/'
            ? 'border-b border-[#EBE2C8] bg-white/98 text-[#1C1917] shadow-[0_6px_24px_rgba(28,25,23,0.08)]'
            : 'bg-[#1E1B13]/88 text-white backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          {/* Brand Left */}
          <a
            href="#/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="flex min-w-0 items-center gap-3 rounded-xl py-0.5 transition-opacity hover:opacity-90"
            aria-label="SMA Negeri 1 Parakansalak, kembali ke Beranda"
          >
            <SchoolLogo inverted={isHomeTop} />
            <div className="min-w-0">
              <p
                className={`truncate font-display text-sm font-extrabold leading-tight tracking-tight sm:text-base ${
                  isHomeTop ? 'text-white' : 'text-[#1C1917]'
                }`}
              >
                SMA NEGERI 1 PARAKANSALAK
              </p>
              <p
                className={`truncate text-xs font-medium ${
                  isHomeTop ? 'text-[#FDE68A]' : 'text-[#8A5A00]'
                }`}
              >
                {SCHOOL_INFO.motto}
              </p>
            </div>
          </a>

          {/* Desktop Menu */}
          <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isOpen = openDropdown === item.id;

              if (!hasChildren) {
                return (
                  <a
                    key={item.id}
                    href={`#${item.route}`}
                    onClick={(e) => handleLinkClick(e, item.route)}
                    aria-current={active ? 'page' : undefined}
                    className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                      active
                        ? isHomeTop
                          ? 'bg-[#F2B705]/20 text-[#F2B705]'
                          : 'bg-[#FEF3C7] text-[#784D00]'
                        : isHomeTop
                          ? 'text-white/95 hover:bg-white/10 hover:text-white'
                          : 'text-[#1C1917] hover:bg-[#FEF6DB] hover:text-[#784D00]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.id)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`menu-${item.id}`}
                    onClick={() => setOpenDropdown(isOpen ? null : item.id)}
                    className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                      active || isOpen
                        ? isHomeTop
                          ? 'bg-[#F2B705]/20 text-[#F2B705]'
                          : 'bg-[#FEF3C7] text-[#784D00]'
                        : isHomeTop
                          ? 'text-white/95 hover:bg-white/10 hover:text-white'
                          : 'text-[#1C1917] hover:bg-[#FEF6DB] hover:text-[#784D00]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {isOpen && item.children && (
                    <div
                      id={`menu-${item.id}`}
                      className="absolute left-0 top-full w-64 pt-2"
                    >
                      <div className="overflow-hidden rounded-2xl border border-[#EBE2C8] bg-white p-2 text-[#1C1917] shadow-[0_16px_40px_rgba(28,25,23,0.14)]">
                        <ul className="space-y-0.5">
                          {item.children.map((child) => {
                            const childActive = currentRoute === child.route;
                            return (
                              <li key={child.route}>
                                <a
                                  href={`#${child.route}`}
                                  onClick={(e) => handleLinkClick(e, child.route)}
                                  aria-current={childActive ? 'page' : undefined}
                                  className={`block rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                                    childActive
                                      ? 'bg-[#FEF3C7] font-semibold text-[#784D00]'
                                      : 'font-medium text-[#1C1917] hover:bg-[#FFFBF0] hover:text-[#784D00]'
                                  }`}
                                >
                                  <div>{child.label}</div>
                                  {child.description && (
                                    <p className="mt-0.5 text-xs font-normal text-[#57534E]">
                                      {child.description}
                                    </p>
                                  )}
                                </a>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Buka pencarian konten sekolah"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                isHomeTop
                  ? 'bg-white/10 text-white hover:bg-white/20'
                  : 'bg-[#FEF6DB] text-[#784D00] hover:bg-[#FEF3C7]'
              }`}
            >
              <Search aria-hidden="true" className="h-5 w-5" />
            </button>

            <a
              href={SCHOOL_INFO.spmbUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-11 items-center gap-1.5 rounded-xl bg-[#F2B705] px-4 text-sm font-bold text-[#1C1917] shadow-sm transition-all hover:bg-[#D9A100] active:scale-[0.98] sm:inline-flex"
            >
              <span>SPMB</span>
              <ExternalLink aria-hidden="true" className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Buka menu navigasi"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition-colors lg:hidden ${
                isHomeTop
                  ? 'bg-white/10 text-white hover:bg-white/20'
                  : 'bg-[#FEF6DB] text-[#784D00] hover:bg-[#FEF3C7]'
              }`}
            >
              <Menu aria-hidden="true" className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu Navigasi Mobile">
          <button
            type="button"
            aria-label="Tutup menu navigasi"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-[#15120C]/65 backdrop-blur-[2px]"
          />
          <div
            id="mobile-nav-drawer"
            className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#EBE2C8] px-5 py-4">
              <div className="flex items-center gap-3">
                <SchoolLogo />
                <div>
                  <p className="font-display text-sm font-extrabold text-[#1C1917]">
                    SMAN 1 PARAKANSALAK
                  </p>
                  <p className="text-xs font-medium text-[#8A5A00]">{SCHOOL_INFO.motto}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Tutup drawer menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FEF6DB] text-[#784D00] hover:bg-[#FEF3C7]"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4">
              <ul className="space-y-1.5">
                {NAV_ITEMS.map((item) => {
                  const hasChildren = Boolean(item.children && item.children.length > 0);
                  const isAccOpen = mobileAccordion === item.id;
                  const active = isActive(item);

                  if (!hasChildren) {
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.route}`}
                          onClick={(e) => handleLinkClick(e, item.route)}
                          aria-current={active ? 'page' : undefined}
                          className={`flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-base font-semibold transition-colors ${
                            active
                              ? 'bg-[#FEF3C7] text-[#784D00]'
                              : 'text-[#1C1917] hover:bg-[#FFFBF0]'
                          }`}
                        >
                          {item.label}
                        </a>
                      </li>
                    );
                  }

                  return (
                    <li key={item.id} className="rounded-xl border border-[#EBE2C8]">
                      <button
                        type="button"
                        aria-expanded={isAccOpen}
                        onClick={() => setMobileAccordion(isAccOpen ? null : item.id)}
                        className={`flex min-h-[46px] w-full items-center justify-between rounded-xl px-4 py-2.5 text-left text-base font-semibold transition-colors ${
                          active ? 'bg-[#FEF6DB] text-[#784D00]' : 'text-[#1C1917] hover:bg-[#FFFBF0]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-5 w-5 text-[#8A5A00] transition-transform duration-200 ${
                            isAccOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isAccOpen && item.children && (
                        <ul className="space-y-1 border-t border-[#EBE2C8] bg-[#FFFDF7] px-3 py-2">
                          {item.children.map((child) => {
                            const childActive = currentRoute === child.route;
                            return (
                              <li key={child.route}>
                                <a
                                  href={`#${child.route}`}
                                  onClick={(e) => handleLinkClick(e, child.route)}
                                  aria-current={childActive ? 'page' : undefined}
                                  className={`flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm transition-colors ${
                                    childActive
                                      ? 'bg-[#FEF3C7] font-semibold text-[#784D00]'
                                      : 'font-medium text-[#44403C] hover:bg-[#FEF6DB] hover:text-[#784D00]'
                                  }`}
                                >
                                  {child.label}
                                </a>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="space-y-2.5 border-t border-[#EBE2C8] p-4">
              <a
                href={SCHOOL_INFO.spmbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#F2B705] px-5 py-3 text-base font-bold text-[#1C1917] shadow-sm hover:bg-[#D9A100]"
              >
                <span>Daftar & Info SPMB</span>
                <ExternalLink aria-hidden="true" className="h-4 w-4" />
              </a>
              <a
                href={SCHOOL_INFO.elearningUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#1B5E3B] px-5 py-2.5 text-sm font-semibold text-[#1B5E3B] hover:bg-[#E8F5EC]"
              >
                <span>Portal E-Learning</span>
                <ExternalLink aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
