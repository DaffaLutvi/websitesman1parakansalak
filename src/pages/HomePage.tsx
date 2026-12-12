import { useEffect, useRef, useState } from 'react';
import {
  Award,
  BookMarked,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  Droplets,
  ExternalLink,
  FileCheck,
  Flag,
  GraduationCap,
  HeartPulse,
  Laptop,
  Leaf,
  Palette,
  Pause,
  Play,
  Quote,
  Recycle,
  Settings2,
  Shield,
  Sprout,
  Trophy,
  UserPlus,
  Users
} from 'lucide-react';
import {
  ANNOUNCEMENTS,
  DOWNLOAD_ITEMS,
  ECO_PROGRAMS,
  EXTRACURRICULARS,
  FACILITIES,
  GALLERY_ITEMS,
  MISSION_GROUPS,
  NEWS_ARTICLES,
  QUICK_ACCESS_ITEMS,
  SCHOOL_EVENTS_SUMMARY,
  SCHOOL_INFO,
  VISION_TEXT,
  type Extracurricular,
  type QuickAccessItem
} from '../data/schoolData';
import Reveal from '../components/Reveal';
import { OrganicLeafMotif } from '../components/OrganicMotif';
import type { LightboxSlide } from '../components/Lightbox';
import type { PlaceholderTarget } from '../components/PlaceholderLinkModal';

interface HomePageProps {
  onNavigate: (route: string) => void;
  onOpenLightbox: (slides: LightboxSlide[], startIndex: number) => void;
  placeholderUrls: Record<string, string>;
  onOpenPlaceholder: (target: PlaceholderTarget) => void;
}

function renderQuickIcon(name: QuickAccessItem['iconName']) {
  switch (name) {
    case 'laptop':
      return <Laptop aria-hidden="true" className="h-6 w-6" />;
    case 'user-plus':
      return <UserPlus aria-hidden="true" className="h-6 w-6" />;
    case 'users':
      return <Users aria-hidden="true" className="h-6 w-6" />;
    case 'book-open':
      return <BookOpen aria-hidden="true" className="h-6 w-6" />;
  }
}

function renderEkskulIcon(name: Extracurricular['iconName']) {
  switch (name) {
    case 'book-marked':
      return <BookMarked aria-hidden="true" className="h-5 w-5" />;
    case 'compass':
      return <Compass aria-hidden="true" className="h-5 w-5" />;
    case 'flag':
      return <Flag aria-hidden="true" className="h-5 w-5" />;
    case 'heart-pulse':
      return <HeartPulse aria-hidden="true" className="h-5 w-5" />;
    case 'shield':
      return <Shield aria-hidden="true" className="h-5 w-5" />;
    case 'award':
      return <Award aria-hidden="true" className="h-5 w-5" />;
    case 'palette':
      return <Palette aria-hidden="true" className="h-5 w-5" />;
    case 'trophy':
      return <Trophy aria-hidden="true" className="h-5 w-5" />;
  }
}

function renderEcoIcon(name: 'sprout' | 'recycle' | 'droplets' | 'sparkles') {
  switch (name) {
    case 'sprout':
      return <Sprout aria-hidden="true" className="h-5 w-5" />;
    case 'recycle':
      return <Recycle aria-hidden="true" className="h-5 w-5" />;
    case 'droplets':
      return <Droplets aria-hidden="true" className="h-5 w-5" />;
    case 'sparkles':
      return <Leaf aria-hidden="true" className="h-5 w-5" />;
  }
}

function renderDownloadIcon(name: 'file-check' | 'calendar' | 'graduation-cap') {
  switch (name) {
    case 'file-check':
      return <FileCheck aria-hidden="true" className="h-6 w-6" />;
    case 'calendar':
      return <Calendar aria-hidden="true" className="h-6 w-6" />;
    case 'graduation-cap':
      return <GraduationCap aria-hidden="true" className="h-6 w-6" />;
  }
}

export default function HomePage({
  onNavigate,
  onOpenLightbox,
  placeholderUrls,
  onOpenPlaceholder
}: HomePageProps) {
  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const [announcementPaused, setAnnouncementPaused] = useState(false);
  const [activeMissionTab, setActiveMissionTab] = useState<'akademik' | 'bakat' | 'lingkungan'>('akademik');
  const ekskulTrackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (announcementPaused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const id = window.setInterval(() => {
      setAnnouncementIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [announcementPaused]);

  const currentAnnouncement = ANNOUNCEMENTS[announcementIndex];
  const activeMission = MISSION_GROUPS.find((g) => g.id === activeMissionTab) ?? MISSION_GROUPS[0];
  const featuredNews = NEWS_ARTICLES[0];
  const secondaryNews = NEWS_ARTICLES.slice(1, 4);
  const remainingNews = NEWS_ARTICLES.slice(4);

  const scrollEkskul = (direction: 'prev' | 'next') => {
    const track = ekskulTrackRef.current;
    if (!track) return;
    const step = Math.min(track.clientWidth * 0.85, 340);
    track.scrollBy({ left: direction === 'next' ? step : -step, behavior: 'smooth' });
  };

  const handleInternalLink = (e: React.MouseEvent<HTMLAnchorElement>, route: string) => {
    e.preventDefault();
    onNavigate(route);
  };

  const handlePlaceholderClick = (key: string, title: string, description: string) => {
    const saved = placeholderUrls[key];
    if (saved) {
      window.open(saved, '_blank', 'noopener,noreferrer');
      return;
    }
    onOpenPlaceholder({ key, title, description });
  };

  const gallerySlides: LightboxSlide[] = GALLERY_ITEMS.map((item) => ({
    src: item.image,
    alt: item.alt,
    title: item.title,
    caption: item.caption,
    category: item.category,
    width: item.width,
    height: item.height
  }));

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#1E1B13] pb-28 pt-28 text-white sm:pb-32 sm:pt-36 lg:pb-36 lg:pt-40">
        <img
          src="/images/hero-school.jpg"
          alt="Gedung dan halaman rindang SMA Negeri 1 Parakansalak di Kabupaten Sukabumi"
          width={1440}
          height={810}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#17140E]/92 via-[#241E12]/82 to-[#2F2510]/62"
        />
        <OrganicLeafMotif className="pointer-events-none absolute -bottom-16 right-0 hidden h-[420px] w-[420px] text-[#F2B705]/[0.08] lg:block" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 border-l-4 border-[#F2B705] pl-3 text-sm font-semibold tracking-wide text-[#F2B705] sm:text-base">
              <span>{SCHOOL_INFO.name}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#F5EFE0]">Kabupaten Sukabumi</span>
            </p>

            <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
              Mewujudkan Insan Berprestasi, Berkarakter, dan Mandiri
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F5EFE0] sm:text-lg">
              Berlandaskan motto{' '}
              <strong className="font-semibold text-white">
                &ldquo;{SCHOOL_INFO.motto}&rdquo;
              </strong>
              , SMA Negeri 1 Parakansalak menghadirkan pendidikan menengah atas yang hangat, unggul,
              serta peduli dan berbudaya lingkungan di Desa Lebaksari, Parakansalak.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={SCHOOL_INFO.spmbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#F2B705] px-6 py-3 text-base font-bold text-[#1C1917] shadow-[0_8px_24px_rgba(242,183,5,0.32)] transition-all hover:bg-[#D9A100] active:scale-[0.98]"
              >
                <span>Info SPMB</span>
                <ExternalLink aria-hidden="true" className="h-4 w-4" />
              </a>
              <a
                href="#/profil"
                onClick={(e) => handleInternalLink(e, '/profil')}
                className="inline-flex min-h-[48px] items-center rounded-xl border-2 border-white/80 bg-white/10 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-white hover:text-[#1C1917]"
              >
                Kenali Kami
              </a>
            </div>
          </div>

          {/* Announcement Carousel inside lower hero */}
          <div
            aria-label="Pengumuman terbaru sekolah"
            className="mt-10 rounded-2xl border border-[#F2B705]/30 bg-[#15120C]/85 p-3.5 sm:mt-12 sm:px-5 sm:py-4"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 flex-1 items-start gap-3 sm:items-center">
                <span className="shrink-0 rounded-lg bg-[#F2B705] px-2.5 py-1 text-xs font-extrabold uppercase tracking-wide text-[#1C1917]">
                  {currentAnnouncement.label}
                </span>
                <p className="min-w-0 text-sm font-medium text-white sm:text-base" aria-live="polite">
                  {currentAnnouncement.text}{' '}
                  {currentAnnouncement.externalUrl ? (
                    <a
                      href={currentAnnouncement.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#F2B705] underline underline-offset-4 hover:text-white"
                    >
                      Buka tautan
                    </a>
                  ) : currentAnnouncement.route ? (
                    <a
                      href={`#${currentAnnouncement.route}`}
                      onClick={(e) => handleInternalLink(e, currentAnnouncement.route!)}
                      className="font-bold text-[#F2B705] underline underline-offset-4 hover:text-white"
                    >
                      Lihat detail
                    </a>
                  ) : null}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 self-end sm:self-center">
                <button
                  type="button"
                  onClick={() => setAnnouncementPaused((p) => !p)}
                  aria-label={announcementPaused ? 'Lanjutkan putar pengumuman' : 'Jeda pengumuman'}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white hover:bg-white/15"
                >
                  {announcementPaused ? (
                    <Play aria-hidden="true" className="h-4 w-4" />
                  ) : (
                    <Pause aria-hidden="true" className="h-4 w-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setAnnouncementIndex((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length)
                  }
                  aria-label="Pengumuman sebelumnya"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white hover:bg-white/15"
                >
                  <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setAnnouncementIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length)}
                  aria-label="Pengumuman berikutnya"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white hover:bg-white/15"
                >
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUICK ACCESS CARDS (overlapping hero bottom) */}
      <section aria-label="Akses cepat layanan sekolah" className="relative z-10 -mt-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {QUICK_ACCESS_ITEMS.map((item) => {
              const customUrl = item.placeholderKey ? placeholderUrls[item.placeholderKey] : '';
              const isHighlight = item.id === 'spmb';

              if (item.externalUrl) {
                return (
                  <a
                    key={item.id}
                    href={item.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex flex-col justify-between rounded-2xl border p-5 shadow-[0_12px_30px_rgba(28,25,23,0.09)] transition-all duration-200 hover:-translate-y-1 ${
                      isHighlight
                        ? 'border-[#D9A100] bg-[#F2B705] text-[#1C1917] hover:bg-[#E5AB00] hover:shadow-[0_16px_36px_rgba(242,183,5,0.28)]'
                        : 'border-[#EBE2C8] bg-white hover:border-[#D9A100]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${
                          isHighlight
                            ? 'bg-[#1C1917] text-[#F2B705]'
                            : 'bg-[#FEF3C7] text-[#8A5A00] group-hover:bg-[#F2B705] group-hover:text-[#1C1917]'
                        } transition-colors`}
                      >
                        {renderQuickIcon(item.iconName)}
                      </span>
                      <ExternalLink
                        aria-hidden="true"
                        className={`h-4 w-4 transition-colors ${
                          isHighlight ? 'text-[#1C1917]' : 'text-[#57534E] group-hover:text-[#8A5A00]'
                        }`}
                      />
                    </div>
                    <div className="mt-4">
                      <h2 className="font-display text-lg font-bold text-[#1C1917]">{item.title}</h2>
                      <p
                        className={`mt-1 text-sm ${
                          isHighlight ? 'font-medium text-[#292524]' : 'text-[#57534E]'
                        }`}
                      >
                        {item.subtitle}
                      </p>
                    </div>
                  </a>
                );
              }

              return (
                <div
                  key={item.id}
                  className="group flex flex-col justify-between rounded-2xl border border-[#EBE2C8] bg-white p-5 shadow-[0_12px_30px_rgba(28,25,23,0.09)] transition-all duration-200 hover:-translate-y-1 hover:border-[#D9A100]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#8A5A00] transition-colors group-hover:bg-[#F2B705] group-hover:text-[#1C1917]">
                      {renderQuickIcon(item.iconName)}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenPlaceholder({
                          key: item.placeholderKey!,
                          title: item.title,
                          description: `${item.subtitle}. Anda dapat mengisi atau memperbarui URL tujuan langsung dari dialog ini.`
                        })
                      }
                      aria-label={`Ubah tautan ${item.title}`}
                      className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#EBE2C8] px-2.5 text-xs font-semibold text-[#784D00] hover:bg-[#FEF6DB]"
                    >
                      <Settings2 aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>{customUrl ? 'Ubah URL' : 'Atur URL'}</span>
                    </button>
                  </div>
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() =>
                        handlePlaceholderClick(item.placeholderKey!, item.title, item.subtitle)
                      }
                      className="w-full text-left"
                    >
                      <h2 className="font-display text-lg font-bold text-[#1C1917] group-hover:text-[#8A5A00]">
                        {item.title}
                      </h2>
                      <p className="mt-1 text-sm text-[#57534E]">
                        {customUrl ? 'Tautan aktif tersimpan. Klik untuk membuka.' : item.subtitle}
                      </p>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SAMBUTAN KEPALA SEKOLAH */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <div className="relative mx-auto max-w-sm lg:max-w-none">
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-4 -left-4 h-full w-full rounded-2xl bg-[#FEF3C7]"
                  />
                  <div className="relative overflow-hidden rounded-2xl border border-[#EBE2C8] bg-white shadow-sm">
                    <img
                      src={SCHOOL_INFO.principal.image}
                      alt={SCHOOL_INFO.principal.imageAlt}
                      width={SCHOOL_INFO.principal.width}
                      height={SCHOOL_INFO.principal.height}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover object-top"
                    />
                    <div className="border-t border-[#EBE2C8] bg-white px-5 py-4">
                      <p className="font-display text-lg font-bold text-[#1C1917]">
                        {SCHOOL_INFO.principal.name}
                      </p>
                      <p className="text-sm font-semibold text-[#8A5A00]">
                        {SCHOOL_INFO.principal.role} · {SCHOOL_INFO.shortName}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-sm font-bold uppercase tracking-wider text-[#8A5A00]">
                  Sambutan Kepala Sekolah
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold leading-tight text-[#1C1917] sm:text-4xl">
                  Membangun Generasi Unggul dengan Hati dan Kepedulian Lingkungan
                </h2>

                <div className="mt-6 space-y-4 text-base leading-relaxed text-[#44403C]">
                  {SCHOOL_INFO.principal.greeting.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#EBE2C8] pt-6">
                  <a
                    href="#/profil"
                    onClick={(e) => handleInternalLink(e, '/profil')}
                    className="inline-flex min-h-[44px] items-center rounded-xl bg-[#F2B705] px-5 py-2.5 text-sm font-bold text-[#1C1917] transition-colors hover:bg-[#D9A100]"
                  >
                    Baca Profil Sekolah
                  </a>
                  <a
                    href="#/sejarah"
                    onClick={(e) => handleInternalLink(e, '/sejarah')}
                    className="inline-flex min-h-[44px] items-center rounded-xl border border-[#1C1917] px-5 py-2.5 text-sm font-semibold text-[#1C1917] transition-colors hover:bg-[#FEF6DB]"
                  >
                    Lihat Sejarah Sekolah
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. VISI & MISI */}
      <section className="border-y border-[#EBE2C8] bg-[#FFFDF7] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-[#8A5A00]">
                  Arah Pendidikan Sekolah
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-[#1C1917] sm:text-4xl">
                  Visi &amp; Misi SMA Negeri 1 Parakansalak
                </h2>
              </div>
              <a
                href="#/visi-misi"
                onClick={(e) => handleInternalLink(e, '/visi-misi')}
                className="inline-flex min-h-[44px] items-center self-start rounded-xl border border-[#1C1917] bg-white px-5 py-2.5 text-sm font-semibold text-[#1C1917] transition-colors hover:bg-[#F2B705] hover:border-[#F2B705] sm:self-auto"
              >
                Selengkapnya
              </a>
            </div>

            {/* Visi Quote Monolith */}
            <div className="relative mt-8 overflow-hidden rounded-2xl bg-[#F2B705] p-8 text-[#1C1917] shadow-sm sm:p-10 lg:p-12">
              <OrganicLeafMotif className="pointer-events-none absolute -right-10 -top-12 h-64 w-64 text-[#1C1917]/[0.08]" />
              <div className="relative max-w-4xl">
                <div className="inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[#1C1917]">
                  <Quote aria-hidden="true" className="h-5 w-5" />
                  <span>Visi Sekolah</span>
                </div>
                <blockquote className="mt-4 font-display text-2xl font-extrabold leading-snug text-[#1C1917] sm:text-3xl lg:text-[2.1rem]">
                  &ldquo;{VISION_TEXT}&rdquo;
                </blockquote>
              </div>
            </div>

            {/* Grouped 10-Point Misi with Category Tabs */}
            <div className="mt-10">
              <div
                role="tablist"
                aria-label="Pengelompokan 10 poin misi sekolah"
                className="flex flex-wrap gap-2.5"
              >
                {MISSION_GROUPS.map((group) => {
                  const selected = group.id === activeMissionTab;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls={`mission-panel-${group.id}`}
                      onClick={() => setActiveMissionTab(group.id)}
                      className={`min-h-[44px] rounded-xl px-5 py-2.5 text-sm font-bold transition-all ${
                        selected
                          ? 'bg-[#F2B705] text-[#1C1917] shadow-sm'
                          : 'border border-[#E5D7AE] bg-white text-[#1C1917] hover:border-[#D9A100] hover:bg-[#FEF6DB]'
                      }`}
                    >
                      {group.title} ({group.points.length} Poin)
                    </button>
                  );
                })}
              </div>

              <div
                id={`mission-panel-${activeMission.id}`}
                role="tabpanel"
                className="mt-6 rounded-2xl border border-[#EBE2C8] bg-white p-6 sm:p-8"
              >
                <div className="max-w-3xl border-b border-[#EBE2C8] pb-5">
                  <h3 className="font-display text-xl font-bold text-[#8A5A00]">
                    Kelompok Misi: {activeMission.title}
                  </h3>
                  <p className="mt-1.5 text-base text-[#57534E]">{activeMission.summary}</p>
                </div>

                <ol className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {activeMission.points.map((point) => (
                    <li
                      key={point.number}
                      className="flex items-start gap-4 rounded-xl border border-[#EFE6CD] bg-[#FFFDF7] p-4 sm:p-5"
                    >
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FEF3C7] font-display text-sm font-extrabold text-[#784D00]">
                        {String(point.number).padStart(2, '0')}
                      </span>
                      <p className="text-base leading-relaxed text-[#1C1917]">{point.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. SEKOLAH BERBUDAYA LINGKUNGAN (green highlight section) */}
      <section className="relative overflow-hidden bg-[#E8F5EC] py-20 sm:py-24">
        <OrganicLeafMotif className="pointer-events-none absolute -left-16 bottom-0 h-80 w-80 text-[#1B5E3B]/[0.07]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#1B5E3B]">
                <Leaf aria-hidden="true" className="h-4 w-4" />
                <span>Identitas Hijau Sekolah</span>
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#1F2937] sm:text-4xl">
                Sekolah Berbudaya Lingkungan
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#374151]">
                Kepedulian terhadap bumi bukan sekadar slogan. Seluruh warga SMA Negeri 1 Parakansalak
                mempraktikkan empat program ramah lingkungan yang terintegrasi dengan kegiatan belajar
                dan kehidupan kampus.
              </p>
            </div>

            {/* Asymmetric layout: 1 large featured eco-card + 3 stacked cards */}
            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Featured Eco Spotlight: Hidroponik Smanpark */}
              <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#C7DFCE] bg-white shadow-sm lg:col-span-6">
                <div className="relative overflow-hidden">
                  <img
                    src={ECO_PROGRAMS[0].image}
                    alt={ECO_PROGRAMS[0].imageAlt}
                    width={ECO_PROGRAMS[0].width}
                    height={ECO_PROGRAMS[0].height}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-lg bg-[#1B5E3B] px-3 py-1.5 text-xs font-bold text-white">
                    {renderEcoIcon(ECO_PROGRAMS[0].iconName)}
                    <span>{ECO_PROGRAMS[0].subtitle}</span>
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="font-display text-2xl font-extrabold text-[#1F2937]">
                      {ECO_PROGRAMS[0].title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
                      {ECO_PROGRAMS[0].description}
                    </p>
                  </div>
                  <div className="mt-6">
                    <a
                      href={`#/berita/${ECO_PROGRAMS[0].newsSlug}`}
                      onClick={(e) => handleInternalLink(e, `/berita/${ECO_PROGRAMS[0].newsSlug}`)}
                      className="inline-flex min-h-[44px] items-center rounded-xl bg-[#1B5E3B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#13442A]"
                    >
                      Baca Artikel Hidroponik Smanpark
                    </a>
                  </div>
                </div>
              </article>

              {/* 3 Complementary Eco Programs */}
              <div className="flex flex-col gap-5 lg:col-span-6">
                {ECO_PROGRAMS.slice(1).map((prog) => (
                  <article
                    key={prog.id}
                    className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-[#C7DFCE] bg-white shadow-sm transition-colors hover:border-[#1B5E3B] sm:grid-cols-12"
                  >
                    <div className="overflow-hidden sm:col-span-5">
                      <img
                        src={prog.image}
                        alt={prog.imageAlt}
                        width={prog.width}
                        height={prog.height}
                        loading="lazy"
                        className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-full"
                      />
                    </div>
                    <div className="flex flex-col justify-between p-5 sm:col-span-7">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-bold text-[#1B5E3B]">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#E8F5EC]">
                            {renderEcoIcon(prog.iconName)}
                          </span>
                          <span>{prog.subtitle}</span>
                        </div>
                        <h3 className="mt-2.5 font-display text-lg font-bold text-[#1F2937]">
                          {prog.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                          {prog.description}
                        </p>
                      </div>
                      <div className="mt-4">
                        <a
                          href={`#/berita/${prog.newsSlug}`}
                          onClick={(e) => handleInternalLink(e, `/berita/${prog.newsSlug}`)}
                          className="inline-flex items-center text-sm font-bold text-[#1B5E3B] underline decoration-[#F2B705] decoration-2 underline-offset-4 hover:text-[#13442A]"
                        >
                          Baca artikel terkait
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. SARANA & PRASARANA */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-sm font-bold uppercase tracking-wider text-[#8A5A00]">
                  Fasilitas Pembelajaran
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-[#1C1917] sm:text-4xl">
                  Sarana &amp; Prasarana Sekolah
                </h2>
                <p className="mt-2 text-base text-[#57534E]">
                  Ruang praktik sains, teknologi, literasi, dan lapangan olahraga terbuka untuk
                  mendukung proses belajar yang utuh.
                </p>
              </div>
              <a
                href="#/fasilitas"
                onClick={(e) => handleInternalLink(e, '/fasilitas')}
                className="inline-flex min-h-[44px] items-center self-start rounded-xl bg-[#F2B705] px-5 py-2.5 text-sm font-bold text-[#1C1917] transition-colors hover:bg-[#D9A100] sm:self-auto"
              >
                Lihat Semua Fasilitas
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FACILITIES.map((fac) => (
                <a
                  key={fac.slug}
                  href={`#/fasilitas/${fac.slug}`}
                  onClick={(e) => handleInternalLink(e, `/fasilitas/${fac.slug}`)}
                  className="group relative overflow-hidden rounded-2xl bg-[#1E1B13] shadow-sm ring-1 ring-[#EBE2C8] transition-all hover:ring-2 hover:ring-[#F2B705]"
                >
                  <img
                    src={fac.image}
                    alt={fac.imageAlt}
                    width={fac.width}
                    height={fac.height}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#15120C]/92 via-[#15120C]/35 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <h3 className="font-display text-xl font-bold text-white group-hover:text-[#F2B705] transition-colors">
                      {fac.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm text-[#F5EFE0]">{fac.shortDesc}</p>
                  </div>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. KEGIATAN SISWA & EKSTRAKURIKULER */}
      <section className="border-y border-[#EBE2C8] bg-[#FFFDF7] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-sm font-bold uppercase tracking-wider text-[#8A5A00]">
                  Pengembangan Minat &amp; Bakat
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-[#1C1917] sm:text-4xl">
                  Kegiatan Siswa &amp; Ekstrakurikuler
                </h2>
                <p className="mt-2 text-base text-[#57534E]">
                  Delapan unit ekstrakurikuler aktif tempat peserta didik mengasah kepemimpinan,
                  kreativitas, kedisiplinan, bela diri, dan sportivitas.
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => scrollEkskul('prev')}
                  aria-label="Geser daftar ekstrakurikuler ke kiri"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5D7AE] bg-white text-[#784D00] hover:bg-[#FEF6DB]"
                >
                  <ChevronLeft aria-hidden="true" className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollEkskul('next')}
                  aria-label="Geser daftar ekstrakurikuler ke kanan"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5D7AE] bg-white text-[#784D00] hover:bg-[#FEF6DB]"
                >
                  <ChevronRight aria-hidden="true" className="h-5 w-5" />
                </button>
                <a
                  href="#/ekstrakurikuler"
                  onClick={(e) => handleInternalLink(e, '/ekstrakurikuler')}
                  className="inline-flex min-h-[44px] items-center rounded-xl bg-[#F2B705] px-5 py-2.5 text-sm font-bold text-[#1C1917] transition-colors hover:bg-[#D9A100]"
                >
                  Lihat Semua
                </a>
              </div>
            </div>

            {/* Horizontal Carousel */}
            <div
              ref={ekskulTrackRef}
              className="no-scrollbar mt-9 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
            >
              {EXTRACURRICULARS.map((ex) => (
                <a
                  key={ex.slug}
                  href={`#/ekstrakurikuler/${ex.slug}`}
                  onClick={(e) => handleInternalLink(e, `/ekstrakurikuler/${ex.slug}`)}
                  className="group w-[278px] shrink-0 snap-start overflow-hidden rounded-2xl border border-[#EBE2C8] bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#D9A100] sm:w-[300px]"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={ex.image}
                      alt={ex.imageAlt}
                      width={ex.width}
                      height={ex.height}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 left-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2B705] text-[#1C1917] shadow-md">
                      {renderEkskulIcon(ex.iconName)}
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-bold text-[#8A5A00]">{ex.category}</p>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#1C1917] group-hover:text-[#8A5A00]">
                      {ex.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#57534E]">
                      {ex.shortDesc}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Supporting Annual School Events Band */}
            <div className="mt-8 rounded-2xl border border-[#EBE2C8] bg-white p-6 sm:p-7">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-md">
                  <p className="font-display text-lg font-bold text-[#8A5A00]">
                    Agenda Tahunan &amp; Kebersamaan Siswa
                  </p>
                  <p className="mt-1 text-sm text-[#57534E]">
                    Selain pembinaan rutin ekstrakurikuler, seluruh siswa terlibat dalam tradisi kegiatan
                    tahunan sekolah.
                  </p>
                </div>
                <ul className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  {SCHOOL_EVENTS_SUMMARY.map((ev) => (
                    <li key={ev.name} className="rounded-xl bg-[#FEF6DB] px-3.5 py-3">
                      <p className="font-display text-sm font-extrabold text-[#784D00]">{ev.name}</p>
                      <p className="mt-0.5 text-xs leading-snug text-[#44403C]">{ev.desc}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. BERITA TERBARU */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-[#8A5A00]">
                  Kabar &amp; Dokumentasi
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-[#1C1917] sm:text-4xl">
                  Berita Terbaru
                </h2>
              </div>
              <a
                href="#/berita"
                onClick={(e) => handleInternalLink(e, '/berita')}
                className="inline-flex min-h-[44px] items-center self-start rounded-xl border border-[#1C1917] px-5 py-2.5 text-sm font-semibold text-[#1C1917] transition-colors hover:border-[#F2B705] hover:bg-[#F2B705] sm:self-auto"
              >
                Lihat Semua Berita ({NEWS_ARTICLES.length})
              </a>
            </div>

            {/* 1 Featured + 3 Compact */}
            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Featured Large News */}
              <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#EBE2C8] bg-white shadow-sm lg:col-span-7">
                <div className="overflow-hidden">
                  <img
                    src={featuredNews.image}
                    alt={featuredNews.imageAlt}
                    width={featuredNews.width}
                    height={featuredNews.height}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-sm">
                      <span className="rounded-md bg-[#F2B705] px-2.5 py-0.5 text-xs font-extrabold text-[#1C1917]">
                        {featuredNews.category}
                      </span>
                      <time className="font-medium text-[#57534E]">{featuredNews.date}</time>
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-extrabold leading-snug text-[#1C1917] sm:text-3xl">
                      <a
                        href={`#/berita/${featuredNews.slug}`}
                        onClick={(e) => handleInternalLink(e, `/berita/${featuredNews.slug}`)}
                        className="hover:text-[#8A5A00]"
                      >
                        {featuredNews.title}
                      </a>
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#57534E]">
                      {featuredNews.excerpt}
                    </p>
                  </div>
                  <div className="mt-6">
                    <a
                      href={`#/berita/${featuredNews.slug}`}
                      onClick={(e) => handleInternalLink(e, `/berita/${featuredNews.slug}`)}
                      className="inline-flex min-h-[44px] items-center rounded-xl bg-[#F2B705] px-5 py-2.5 text-sm font-bold text-[#1C1917] transition-colors hover:bg-[#D9A100]"
                    >
                      Baca Selengkapnya
                    </a>
                  </div>
                </div>
              </article>

              {/* 3 Compact Stories */}
              <div className="flex flex-col gap-5 lg:col-span-5">
                {secondaryNews.map((article) => (
                  <article
                    key={article.slug}
                    className="group grid grid-cols-12 gap-4 rounded-2xl border border-[#EBE2C8] bg-white p-4 shadow-sm transition-colors hover:border-[#D9A100]"
                  >
                    <div className="col-span-4 overflow-hidden rounded-xl">
                      <img
                        src={article.image}
                        alt={article.imageAlt}
                        width={article.width}
                        height={article.height}
                        loading="lazy"
                        className="h-full min-h-[104px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="col-span-8 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="rounded bg-[#FEF3C7] px-2 py-0.5 font-bold text-[#784D00]">
                            {article.category}
                          </span>
                          <time className="text-[#57534E]">{article.date}</time>
                        </div>
                        <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-[#1C1917]">
                          <a
                            href={`#/berita/${article.slug}`}
                            onClick={(e) => handleInternalLink(e, `/berita/${article.slug}`)}
                            className="hover:text-[#8A5A00]"
                          >
                            {article.title}
                          </a>
                        </h3>
                      </div>
                      <div className="mt-2.5">
                        <a
                          href={`#/berita/${article.slug}`}
                          onClick={(e) => handleInternalLink(e, `/berita/${article.slug}`)}
                          className="text-sm font-bold text-[#8A5A00] underline decoration-[#F2B705] decoration-2 underline-offset-4 hover:text-[#1C1917]"
                        >
                          Baca Selengkapnya
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Quick Archive Strip for Remaining 4 Official Articles */}
            <div className="mt-8 rounded-2xl border border-[#EBE2C8] bg-[#FFFDF7] p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#8A5A00]">
                Arsip Artikel Terbaru Lainnya
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {remainingNews.map((article) => (
                  <a
                    key={article.slug}
                    href={`#/berita/${article.slug}`}
                    onClick={(e) => handleInternalLink(e, `/berita/${article.slug}`)}
                    className="group block rounded-xl border border-transparent bg-white p-4 shadow-[0_2px_10px_rgba(28,25,23,0.04)] transition-colors hover:border-[#D9A100]"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-[#57534E]">
                      <span className="font-bold text-[#8A5A00]">{article.category}</span>
                      <time>{article.date}</time>
                    </div>
                    <h3 className="mt-2 line-clamp-2 font-display text-sm font-bold text-[#1C1917] group-hover:text-[#8A5A00]">
                      {article.title}
                    </h3>
                    <span className="mt-2.5 inline-block text-xs font-bold text-[#8A5A00]">
                      Baca Selengkapnya
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. GALERI MASONRY */}
      <section className="border-t border-[#EBE2C8] bg-[#FFFDF7] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-[#8A5A00]">
                  Dokumentasi Visual
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-[#1C1917] sm:text-4xl">
                  Galeri Kegiatan Sekolah
                </h2>
              </div>
              <a
                href="#/galeri"
                onClick={(e) => handleInternalLink(e, '/galeri')}
                className="inline-flex min-h-[44px] items-center self-start rounded-xl bg-[#F2B705] px-5 py-2.5 text-sm font-bold text-[#1C1917] transition-colors hover:bg-[#D9A100] sm:self-auto"
              >
                Lihat Galeri
              </a>
            </div>

            {/* Balanced Masonry Grid (zero horizontal overflow) */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[0, 1, 2, 3].map((colIdx) => (
                <div key={colIdx} className="flex flex-col gap-4">
                  {GALLERY_ITEMS.map((item, idx) =>
                    idx % 4 === colIdx ? (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onOpenLightbox(gallerySlides, idx)}
                        className="group relative block w-full overflow-hidden rounded-2xl bg-[#1E1B13] text-left shadow-sm"
                        aria-label={`Perbesar foto galeri: ${item.title}`}
                      >
                        <img
                          src={item.image}
                          alt={item.alt}
                          width={item.width}
                          height={item.height}
                          loading="lazy"
                          className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${item.aspectClass}`}
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#15120C]/90 via-transparent to-transparent opacity-90 transition-opacity group-hover:opacity-100"
                        />
                        <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                          <span className="inline-block rounded bg-[#F2B705] px-2 py-0.5 text-[11px] font-extrabold text-[#1C1917]">
                            {item.category}
                          </span>
                          <p className="mt-1.5 font-display text-sm font-bold text-white">
                            {item.title}
                          </p>
                        </div>
                      </button>
                    ) : null
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. DOWNLOAD CENTER */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl border border-[#E8D8A6] bg-[#FEF6DB] p-6 sm:p-10">
              <div className="max-w-2xl">
                <p className="text-sm font-bold uppercase tracking-wider text-[#8A5A00]">
                  Dokumen &amp; Informasi Resmi
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-[#1C1917]">
                  Download Center
                </h2>
                <p className="mt-2 text-base text-[#44403C]">
                  Akses cepat dokumen penting sekolah. Setiap tombol di bawah ini menggunakan tautan
                  placeholder yang dapat langsung diisi atau diganti ke tautan dokumen resmi.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
                {DOWNLOAD_ITEMS.map((doc) => {
                  const savedUrl = placeholderUrls[doc.placeholderKey];
                  return (
                    <div
                      key={doc.id}
                      className="flex flex-col justify-between rounded-2xl border border-[#E8D8A6] bg-white p-6 shadow-sm"
                    >
                      <div>
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#8A5A00]">
                          {renderDownloadIcon(doc.iconName)}
                        </span>
                        <h3 className="mt-4 font-display text-lg font-bold text-[#1C1917]">
                          {doc.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
                          {doc.description}
                        </p>
                        <p className="mt-3 text-xs font-semibold text-[#8A5A00]">
                          {savedUrl ? 'Tautan aktif tersimpan' : doc.fileMeta}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            handlePlaceholderClick(doc.placeholderKey, doc.title, doc.description)
                          }
                          className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-[#F2B705] px-4 py-2 text-sm font-bold text-[#1C1917] transition-colors hover:bg-[#D9A100]"
                        >
                          {savedUrl ? 'Unduh Dokumen' : 'Atur / Unduh'}
                        </button>
                        {savedUrl && (
                          <button
                            type="button"
                            onClick={() =>
                              onOpenPlaceholder({
                                key: doc.placeholderKey,
                                title: doc.title,
                                description: doc.description
                              })
                            }
                            aria-label={`Ubah tautan ${doc.title}`}
                            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5D7AE] text-[#784D00] hover:bg-[#FEF6DB]"
                          >
                            <Settings2 aria-hidden="true" className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
