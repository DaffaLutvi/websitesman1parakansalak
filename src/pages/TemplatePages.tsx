import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
  Loader2,
  MapPin,
  Quote,
  RefreshCw,
  Search,
  UserCheck
} from 'lucide-react';
import {
  EXTRACURRICULARS,
  FACILITIES,
  GALLERY_ITEMS,
  MISSION_GROUPS,
  NEWS_ARTICLES,
  SCHOOL_EVENTS_SUMMARY,
  SCHOOL_HISTORY,
  SCHOOL_INFO,
  STAFF_PLACEHOLDERS,
  VISION_TEXT
} from '../data/schoolData';
import { OrganicLeafMotif } from '../components/OrganicMotif';
import type { LightboxSlide } from '../components/Lightbox';

interface BreadcrumbItem {
  label: string;
  route?: string;
}

interface PageBannerProps {
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
  officialUrl: string;
  onNavigate: (route: string) => void;
}

function PageBanner({ title, subtitle, breadcrumbs, officialUrl, onNavigate }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden border-b-4 border-[#F2B705] bg-[#1E1B13] pb-12 pt-28 text-white sm:pb-14 sm:pt-32">
      <OrganicLeafMotif className="pointer-events-none absolute -right-12 -top-12 h-72 w-72 text-[#F2B705]/[0.07]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#DDD5C2]">
            <li>
              <a
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/');
                }}
                className="font-medium hover:text-[#F2B705]"
              >
                Beranda
              </a>
            </li>
            {breadcrumbs.map((crumb, idx) => (
              <li key={idx} className="inline-flex items-center gap-1.5">
                <ChevronRight aria-hidden="true" className="h-4 w-4 text-[#B8AE99]" />
                {crumb.route ? (
                  <a
                    href={`#${crumb.route}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(crumb.route!);
                    }}
                    className="font-medium hover:text-[#F2B705]"
                  >
                    {crumb.label}
                  </a>
                ) : (
                  <span aria-current="page" className="font-semibold text-[#F2B705]">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              {title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#F5EFE0]">{subtitle}</p>
          </div>
          <a
            href={officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-xl bg-[#F2B705] px-4 py-2.5 text-sm font-bold text-[#1C1917] transition-colors hover:bg-[#D9A100] lg:self-auto"
          >
            <span>Buka Halaman Resmi</span>
            <ExternalLink aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
 * 1. HALAMAN PROFIL (Profil Sekolah, Visi & Misi, Sejarah)
 * ========================================================================= */
interface ProfilePageProps {
  section: 'profil' | 'visi-misi' | 'sejarah';
  onNavigate: (route: string) => void;
}

export function ProfilePage({ section, onNavigate }: ProfilePageProps) {
  const config = {
    profil: {
      title: 'Profil SMA Negeri 1 Parakansalak',
      subtitle: `Identitas, motto ${SCHOOL_INFO.motto}, serta komitmen pendidikan di Kabupaten Sukabumi.`,
      officialUrl: 'https://sman1parakansalak.sch.id/profile/',
      crumb: 'Profil Sekolah'
    },
    'visi-misi': {
      title: 'Visi & Misi Sekolah',
      subtitle: 'Arah pembinaan akademik, karakter, minat bakat, dan budaya lingkungan warga sekolah.',
      officialUrl: 'https://sman1parakansalak.sch.id/visi-misi/',
      crumb: 'Visi & Misi'
    },
    sejarah: {
      title: SCHOOL_HISTORY.title,
      subtitle: 'Perjalanan pengabdian pendidikan SMA Negeri 1 Parakansalak bagi masyarakat Sukabumi.',
      officialUrl: SCHOOL_HISTORY.officialUrl,
      crumb: 'Sejarah'
    }
  }[section];

  const tabs = [
    { id: 'profil', label: 'Profil Sekolah', route: '/profil' },
    { id: 'visi-misi', label: 'Visi & Misi', route: '/visi-misi' },
    { id: 'sejarah', label: 'Sejarah', route: '/sejarah' },
    { id: 'guru', label: 'Profil Guru', route: '/profil-guru' },
    { id: 'tu', label: 'Staff Tata Usaha', route: '/profil-tata-usaha' }
  ];

  return (
    <div>
      <PageBanner
        title={config.title}
        subtitle={config.subtitle}
        breadcrumbs={[{ label: 'Profil', route: '/profil' }, { label: config.crumb }]}
        officialUrl={config.officialUrl}
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-10 flex flex-wrap gap-2 border-b border-[#EBE2C8] pb-5">
          {tabs.map((tab) => {
            const active = tab.id === section;
            return (
              <a
                key={tab.id}
                href={`#${tab.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(tab.route);
                }}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex min-h-[44px] items-center rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-[#F2B705] font-bold text-[#1C1917]'
                    : 'border border-[#EBE2C8] bg-white text-[#1C1917] hover:border-[#D9A100] hover:bg-[#FEF6DB]'
                }`}
              >
                {tab.label}
              </a>
            );
          })}
        </div>

        {section === 'profil' && (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <div className="overflow-hidden rounded-2xl border border-[#DCE8E0]">
                <img
                  src="/images/hero-school.jpg"
                  alt="Lingkungan kampus SMA Negeri 1 Parakansalak"
                  width={1440}
                  height={810}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
              <div className="space-y-4 text-base leading-relaxed text-[#374151]">
                <h2 className="font-display text-2xl font-extrabold text-[#1F2937]">
                  Tentang {SCHOOL_INFO.shortName}
                </h2>
                <p>
                  {SCHOOL_INFO.name} berlokasi di {SCHOOL_INFO.address}. Dengan berpegang pada motto{' '}
                  <strong>&ldquo;{SCHOOL_INFO.motto}&rdquo;</strong>, sekolah kami terus mengembangkan
                  layanan pendidikan menengah atas yang berorientasi pada prestasi akademik, penguatan
                  karakter, serta kemandirian peserta didik.
                </p>
                <p>
                  Keunikan utama SMA Negeri 1 Parakansalak adalah budaya peduli lingkungan yang hidup
                  dalam kegiatan harian siswa, seperti budidaya Hidroponik Smanpark, pembuatan kompos
                  daun, lubang resapan biopori, hingga inovasi karbol pembersih lantai alami dari sereh.
                </p>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="rounded-2xl border border-[#EBE2C8] bg-[#FFFDF7] p-6">
                <h3 className="font-display text-lg font-bold text-[#8A5A00]">Identitas Singkat</h3>
                <dl className="mt-4 space-y-3.5 text-sm">
                  <div>
                    <dt className="font-semibold text-[#57534E]">Nama Satuan Pendidikan</dt>
                    <dd className="mt-0.5 font-bold text-[#1C1917]">{SCHOOL_INFO.name}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#57534E]">Motto Sekolah</dt>
                    <dd className="mt-0.5 font-bold text-[#8A5A00]">{SCHOOL_INFO.motto}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#57534E]">Kepala Sekolah</dt>
                    <dd className="mt-0.5 font-bold text-[#1C1917]">{SCHOOL_INFO.principal.name}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#57534E]">Alamat</dt>
                    <dd className="mt-0.5 text-[#1C1917]">{SCHOOL_INFO.address}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#57534E]">Kontak Resmi</dt>
                    <dd className="mt-0.5 space-y-1 text-[#1C1917]">
                      <div>
                        <a href={SCHOOL_INFO.phoneHref} className="font-semibold text-[#8A5A00] underline">
                          {SCHOOL_INFO.phoneDisplay}
                        </a>
                      </div>
                      <div>
                        <a
                          href={SCHOOL_INFO.emailHref}
                          className="break-all font-semibold text-[#8A5A00] underline"
                        >
                          {SCHOOL_INFO.email}
                        </a>
                      </div>
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        )}

        {section === 'visi-misi' && (
          <div className="space-y-10">
            <div className="rounded-2xl bg-[#F2B705] p-8 text-[#1C1917] sm:p-10">
              <div className="inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-[#1C1917]">
                <Quote aria-hidden="true" className="h-5 w-5" />
                <span>Visi SMA Negeri 1 Parakansalak</span>
              </div>
              <blockquote className="mt-3 font-display text-2xl font-extrabold leading-snug sm:text-3xl">
                &ldquo;{VISION_TEXT}&rdquo;
              </blockquote>
            </div>

            <div className="space-y-8">
              <h2 className="font-display text-2xl font-extrabold text-[#1C1917]">
                10 Poin Misi Sekolah Berdasarkan Pilar Pembinaan
              </h2>
              {MISSION_GROUPS.map((group) => (
                <div key={group.id} className="rounded-2xl border border-[#EBE2C8] bg-white p-6 sm:p-8">
                  <h3 className="font-display text-xl font-bold text-[#8A5A00]">{group.title}</h3>
                  <p className="mt-1 text-sm text-[#57534E]">{group.summary}</p>
                  <ol className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                    {group.points.map((pt) => (
                      <li
                        key={pt.number}
                        className="flex items-start gap-3.5 rounded-xl bg-[#FFFDF7] p-4"
                      >
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FEF3C7] font-display text-sm font-extrabold text-[#784D00]">
                          {String(pt.number).padStart(2, '0')}
                        </span>
                        <p className="text-base leading-relaxed text-[#1C1917]">{pt.text}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === 'sejarah' && (
          <div className="max-w-4xl space-y-6">
            <div className="overflow-hidden rounded-2xl border border-[#DCE8E0]">
              <img
                src="/images/hero-school.jpg"
                alt="Kampus SMA Negeri 1 Parakansalak di Desa Lebaksari"
                width={1440}
                height={810}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
            <div className="space-y-4 text-base leading-relaxed text-[#374151]">
              {SCHOOL_HISTORY.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <div className="rounded-2xl border border-[#E8D8A6] bg-[#FEF6DB] p-5 text-sm text-[#1C1917]">
              <p className="font-bold text-[#784D00]">Catatan Pengisian Konten Arsip</p>
              <p className="mt-1">{SCHOOL_HISTORY.note}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
 * 2. PROFIL GURU & STAFF TATA USAHA (dengan filter & state lengkap R-27)
 * ========================================================================= */
interface StaffDirectoryPageProps {
  mode: 'guru' | 'tu';
  onNavigate: (route: string) => void;
}

export function StaffDirectoryPage({ mode, onNavigate }: StaffDirectoryPageProps) {
  const [selectedFilter, setSelectedFilter] = useState('Semua');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [simulatedError, setSimulatedError] = useState(false);

  useEffect(() => {
    setSelectedFilter('Semua');
    setSearchTerm('');
    setSimulatedError(false);
  }, [mode]);

  const baseList = useMemo(() => STAFF_PLACEHOLDERS.filter((s) => s.type === mode), [mode]);
  const categories = useMemo(
    () => ['Semua', ...Array.from(new Set(baseList.map((s) => s.subjectOrUnit)))],
    [baseList]
  );

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return baseList.filter((item) => {
      const matchesCat = selectedFilter === 'Semua' || item.subjectOrUnit === selectedFilter;
      const matchesSearch =
        !q ||
        item.namePlaceholder.toLowerCase().includes(q) ||
        item.role.toLowerCase().includes(q) ||
        item.subjectOrUnit.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [baseList, selectedFilter, searchTerm]);

  const triggerReload = () => {
    setSimulatedError(false);
    setLoading(true);
    window.setTimeout(() => setLoading(false), 320);
  };

  const isGuru = mode === 'guru';

  return (
    <div>
      <PageBanner
        title={isGuru ? 'Profil Guru & Pengajar' : 'Profil Staff Tata Usaha'}
        subtitle={
          isGuru
            ? 'Direktori pendidik SMA Negeri 1 Parakansalak dengan filter berdasarkan mata pelajaran.'
            : 'Direktori tenaga kependidikan dan layanan administrasi SMA Negeri 1 Parakansalak.'
        }
        breadcrumbs={[
          { label: 'Profil', route: '/profil' },
          { label: isGuru ? 'Profil Guru' : 'Profil Staff Tata Usaha' }
        ]}
        officialUrl={
          isGuru
            ? 'https://sman1parakansalak.sch.id/profile-pengajar/'
            : 'https://sman1parakansalak.sch.id/profil-tata-usaha/'
        }
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-[#E8D8A6] bg-[#FEF6DB] p-5 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-sm font-bold text-[#784D00]">
              Transparansi Data Direktori (Template Placeholder)
            </p>
            <p className="mt-1 text-sm text-[#1C1917]">
              Selain Kepala Sekolah Didin Jamaludin, S.Pd, M.Pd, kartu di bawah ini menggunakan entri
              placeholder jujur agar tidak memalsukan nama atau foto individu. Ganti dengan daftar
              resmi dari pengelola sekolah.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate(isGuru ? '/profil-tata-usaha' : '/profil-guru')}
              className="min-h-[44px] rounded-xl bg-[#F2B705] px-4 py-2 text-sm font-bold text-[#1C1917] hover:bg-[#D9A100]"
            >
              {isGuru ? 'Lihat Staff Tata Usaha' : 'Lihat Profil Guru'}
            </button>
          </div>
        </div>

        {/* Controls: Search + Filter Pills */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-md">
            <label htmlFor="staff-search" className="sr-only">
              Cari nama atau bidang
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#4B5563]"
            />
            <input
              id="staff-search"
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={isGuru ? 'Cari mata pelajaran atau jabatan...' : 'Cari unit administrasi...'}
              className="h-12 w-full rounded-xl border border-[#E5D7AE] bg-white pl-11 pr-4 text-base text-[#1C1917] placeholder:text-[#78716C] focus:border-[#8A5A00]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={triggerReload}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#EBE2C8] bg-white px-3.5 py-2 text-xs font-semibold text-[#784D00] hover:bg-[#FEF6DB]"
            >
              <RefreshCw aria-hidden="true" className="h-4 w-4" />
              <span>Muat Ulang Data</span>
            </button>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter mata pelajaran atau unit">
          {categories.map((cat) => {
            const active = selectedFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedFilter(cat)}
                className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-[#F2B705] font-bold text-[#1C1917]'
                    : 'border border-[#EBE2C8] bg-white text-[#1C1917] hover:border-[#D9A100] hover:bg-[#FEF6DB]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* States: Loading / Error / Empty / Data */}
        <div className="mt-8">
          {loading ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-[#EBE2C8] bg-[#FFFDF7] py-16 text-center">
              <Loader2 aria-hidden="true" className="h-8 w-8 animate-spin text-[#8A5A00]" />
              <p className="mt-3 text-base font-semibold text-[#1C1917]">
                Memuat direktori {isGuru ? 'pengajar' : 'staf tata usaha'}...
              </p>
            </div>
          ) : simulatedError ? (
            <div
              role="alert"
              className="flex flex-col items-center justify-center rounded-2xl border border-red-200 bg-red-50 px-6 py-14 text-center"
            >
              <AlertCircle aria-hidden="true" className="h-8 w-8 text-red-700" />
              <p className="mt-3 font-display text-lg font-bold text-red-900">
                Gagal memuat data direktori
              </p>
              <p className="mt-1 text-sm text-red-800">
                Terjadi gangguan sementara saat mengambil data. Silakan coba muat ulang.
              </p>
              <button
                type="button"
                onClick={triggerReload}
                className="mt-4 min-h-[44px] rounded-xl bg-red-700 px-5 py-2 text-sm font-semibold text-white hover:bg-red-800"
              >
                Coba Lagi
              </button>
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#E5D7AE] bg-[#FFFDF7] px-6 py-14 text-center">
              <p className="font-display text-lg font-bold text-[#1C1917]">
                Data tidak ditemukan
              </p>
              <p className="mt-1.5 text-sm text-[#57534E]">
                Tidak ada entri yang cocok dengan filter atau kata kunci Anda.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedFilter('Semua');
                  setSearchTerm('');
                }}
                className="mt-4 min-h-[44px] rounded-xl bg-[#F2B705] px-5 py-2 text-sm font-bold text-[#1C1917] hover:bg-[#D9A100]"
              >
                Tampilkan Semua
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((person) => {
                const isPrincipal = person.id === 'guru-1';
                return (
                  <article
                    key={person.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#EBE2C8] bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-start gap-4">
                      {isPrincipal ? (
                        <img
                          src={SCHOOL_INFO.principal.image}
                          alt={SCHOOL_INFO.principal.imageAlt}
                          width={960}
                          height={1280}
                          className="h-16 w-16 shrink-0 rounded-xl object-cover object-top"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] font-display text-lg font-extrabold text-[#784D00]"
                        >
                          {person.initials}
                        </span>
                      )}
                      <div className="min-w-0">
                        <span className="inline-block rounded-md bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-bold text-[#784D00]">
                          {person.subjectOrUnit}
                        </span>
                        <h2 className="mt-1.5 font-display text-base font-bold text-[#1C1917]">
                          {person.namePlaceholder}
                        </h2>
                        <p className="text-sm text-[#57534E]">{person.role}</p>
                      </div>
                    </div>
                    <p className="mt-4 border-t border-[#EBE2C8] pt-3 text-xs text-[#57534E]">
                      {person.statusNote}
                    </p>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
 * 3. FASILITAS LIST & DETAIL
 * ========================================================================= */
export function FacilitiesListPage({ onNavigate }: { onNavigate: (route: string) => void }) {
  return (
    <div>
      <PageBanner
        title="Sarana & Prasarana Sekolah"
        subtitle="Fasilitas laboratorium, perpustakaan, dan sarana olahraga untuk mendukung pembelajaran aktif siswa."
        breadcrumbs={[{ label: 'Fasilitas' }]}
        officialUrl="https://sman1parakansalak.sch.id/portofolio/"
        onNavigate={onNavigate}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map((fac) => (
            <article
              key={fac.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#EBE2C8] bg-white shadow-sm transition-colors hover:border-[#D9A100]"
            >
              <div className="overflow-hidden">
                <img
                  src={fac.image}
                  alt={fac.imageAlt}
                  width={fac.width}
                  height={fac.height}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#1F2937]">{fac.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{fac.shortDesc}</p>
                </div>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <a
                    href={`#/fasilitas/${fac.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/fasilitas/${fac.slug}`);
                    }}
                    className="inline-flex min-h-[44px] items-center rounded-xl bg-[#F2B705] px-4 py-2 text-sm font-bold text-[#1C1917] hover:bg-[#D9A100]"
                  >
                    Lihat Detail
                  </a>
                  <a
                    href={fac.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-[#8A5A00] hover:underline"
                  >
                    <span>URL Resmi</span>
                    <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FacilityDetailPage({
  slug,
  onNavigate,
  onOpenLightbox
}: {
  slug: string;
  onNavigate: (route: string) => void;
  onOpenLightbox: (slides: LightboxSlide[], startIndex: number) => void;
}) {
  const facility = FACILITIES.find((f) => f.slug === slug) ?? FACILITIES[0];
  const others = FACILITIES.filter((f) => f.slug !== facility.slug);
  const slides: LightboxSlide[] = facility.gallery.map((g, i) => ({
    src: g.src,
    alt: g.alt,
    title: `${facility.name} (${i + 1})`,
    caption: g.alt,
    category: 'Fasilitas',
    width: g.width,
    height: g.height
  }));

  return (
    <div>
      <PageBanner
        title={facility.name}
        subtitle={facility.shortDesc}
        breadcrumbs={[
          { label: 'Fasilitas', route: '/fasilitas' },
          { label: facility.name }
        ]}
        officialUrl={facility.officialUrl}
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-[#DCE8E0]">
              <img
                src={facility.image}
                alt={facility.imageAlt}
                width={facility.width}
                height={facility.height}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="space-y-4 text-base leading-relaxed text-[#374151]">
              <h2 className="font-display text-2xl font-extrabold text-[#1F2937]">
                Deskripsi Fasilitas
              </h2>
              {facility.fullDesc.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="rounded-2xl border border-[#EBE2C8] bg-[#FFFDF7] p-6">
              <h3 className="font-display text-lg font-bold text-[#8A5A00]">Fungsi &amp; Kelengkapan</h3>
              <ul className="mt-4 space-y-2.5">
                {facility.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[#1C1917]">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#8A5A00]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xl font-bold text-[#1F2937]">Galeri Foto Fasilitas</h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {facility.gallery.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => onOpenLightbox(slides, i)}
                    aria-label={`Perbesar foto ${img.alt}`}
                    className="group overflow-hidden rounded-xl border border-[#DCE8E0]"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-[#EBE2C8] bg-white p-6 shadow-sm">
              <h3 className="font-display text-lg font-bold text-[#8A5A00]">
                Informasi Pengelola &amp; Jadwal
              </h3>
              <ul className="mt-4 space-y-4 text-sm text-[#1C1917]">
                <li className="flex items-start gap-3">
                  <UserCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#8A5A00]" />
                  <div>
                    <p className="font-semibold text-[#57534E]">Pengelola / Koordinator</p>
                    <p className="font-medium">{facility.coordinator}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#8A5A00]" />
                  <div>
                    <p className="font-semibold text-[#57534E]">Jadwal Penggunaan</p>
                    <p className="font-medium">{facility.schedule}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#8A5A00]" />
                  <div>
                    <p className="font-semibold text-[#57534E]">Lokasi</p>
                    <p className="font-medium">{facility.location}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[#EBE2C8] bg-[#FFFDF7] p-6">
              <h3 className="font-display text-base font-bold text-[#1C1917]">Fasilitas Lainnya</h3>
              <ul className="mt-3 space-y-1.5">
                {others.map((o) => (
                  <li key={o.slug}>
                    <a
                      href={`#/fasilitas/${o.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/fasilitas/${o.slug}`);
                      }}
                      className="flex min-h-[40px] items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-[#1C1917] hover:bg-[#FEF6DB] hover:text-[#784D00]"
                    >
                      <span>{o.name}</span>
                      <ChevronRight aria-hidden="true" className="h-4 w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
 * 4. EKSTRAKURIKULER LIST & DETAIL
 * ========================================================================= */
export function ExtracurricularListPage({ onNavigate }: { onNavigate: (route: string) => void }) {
  return (
    <div>
      <PageBanner
        title="Kegiatan Siswa & Ekstrakurikuler"
        subtitle="Delapan unit ekstrakurikuler pembinaan minat bakat serta kegiatan tahunan Pensi, PHBI, PHBN, Classmeeting, dan SPMB."
        breadcrumbs={[{ label: 'Ekstrakurikuler' }]}
        officialUrl="https://sman1parakansalak.sch.id/project-details/"
        onNavigate={onNavigate}
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {EXTRACURRICULARS.map((ex) => (
            <article
              key={ex.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#EBE2C8] bg-white shadow-sm transition-colors hover:border-[#D9A100]"
            >
              <div className="overflow-hidden">
                <img
                  src={ex.image}
                  alt={ex.imageAlt}
                  width={ex.width}
                  height={ex.height}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-xs font-bold text-[#8A5A00]">{ex.category}</p>
                  <h2 className="mt-1 font-display text-xl font-bold text-[#1C1917]">{ex.name}</h2>
                  <p className="mt-2 text-sm text-[#57534E]">{ex.shortDesc}</p>
                </div>
                <div className="mt-5">
                  <a
                    href={`#/ekstrakurikuler/${ex.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/ekstrakurikuler/${ex.slug}`);
                    }}
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#F2B705] px-4 py-2 text-sm font-bold text-[#1C1917] hover:bg-[#D9A100]"
                  >
                    Profil {ex.name}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-[#E8D8A6] bg-[#FEF6DB] p-6 sm:p-8">
          <h2 className="font-display text-2xl font-extrabold text-[#1C1917]">
            Agenda Tahunan Kesiswaan
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SCHOOL_EVENTS_SUMMARY.map((ev) => (
              <div key={ev.name} className="rounded-xl bg-white p-4 shadow-sm">
                <p className="font-display text-base font-extrabold text-[#8A5A00]">{ev.name}</p>
                <p className="mt-1 text-sm text-[#57534E]">{ev.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ExtracurricularDetailPage({
  slug,
  onNavigate,
  onOpenLightbox
}: {
  slug: string;
  onNavigate: (route: string) => void;
  onOpenLightbox: (slides: LightboxSlide[], startIndex: number) => void;
}) {
  const ekskul = EXTRACURRICULARS.find((e) => e.slug === slug) ?? EXTRACURRICULARS[0];
  const others = EXTRACURRICULARS.filter((e) => e.slug !== ekskul.slug);
  const slides: LightboxSlide[] = ekskul.gallery.map((g, i) => ({
    src: g.src,
    alt: g.alt,
    title: `${ekskul.name} (${i + 1})`,
    caption: g.alt,
    category: 'Ekstrakurikuler',
    width: g.width,
    height: g.height
  }));

  return (
    <div>
      <PageBanner
        title={`Ekstrakurikuler ${ekskul.name}`}
        subtitle={`${ekskul.category}. ${ekskul.shortDesc}`}
        breadcrumbs={[
          { label: 'Ekstrakurikuler', route: '/ekstrakurikuler' },
          { label: ekskul.name }
        ]}
        officialUrl={ekskul.officialUrl}
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-[#DCE8E0]">
              <img
                src={ekskul.image}
                alt={ekskul.imageAlt}
                width={ekskul.width}
                height={ekskul.height}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="space-y-4 text-base leading-relaxed text-[#374151]">
              <h2 className="font-display text-2xl font-extrabold text-[#1F2937]">
                Tentang {ekskul.name}
              </h2>
              {ekskul.fullDesc.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="rounded-2xl border border-[#EBE2C8] bg-[#FFFDF7] p-6">
              <h3 className="font-display text-lg font-bold text-[#8A5A00]">Program &amp; Kegiatan Utama</h3>
              <ul className="mt-4 space-y-2.5">
                {ekskul.activities.map((a, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[#1C1917]">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#8A5A00]" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-xl font-bold text-[#1F2937]">Dokumentasi Kegiatan</h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {ekskul.gallery.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => onOpenLightbox(slides, i)}
                    aria-label={`Perbesar foto ${img.alt}`}
                    className="group overflow-hidden rounded-xl border border-[#DCE8E0]"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-[#EBE2C8] bg-white p-6 shadow-sm">
              <h3 className="font-display text-lg font-bold text-[#8A5A00]">
                Info Pembina &amp; Jadwal Latihan
              </h3>
              <ul className="mt-4 space-y-4 text-sm text-[#1C1917]">
                <li className="flex items-start gap-3">
                  <UserCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#8A5A00]" />
                  <div>
                    <p className="font-semibold text-[#57534E]">Pembina</p>
                    <p className="font-medium">{ekskul.advisor}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#8A5A00]" />
                  <div>
                    <p className="font-semibold text-[#57534E]">Jadwal Latihan</p>
                    <p className="font-medium">{ekskul.schedule}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#8A5A00]" />
                  <div>
                    <p className="font-semibold text-[#57534E]">Tempat Latihan</p>
                    <p className="font-medium">{ekskul.venue}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[#EBE2C8] bg-[#FFFDF7] p-6">
              <h3 className="font-display text-base font-bold text-[#1C1917]">Ekstrakurikuler Lainnya</h3>
              <ul className="mt-3 space-y-1.5">
                {others.map((o) => (
                  <li key={o.slug}>
                    <a
                      href={`#/ekstrakurikuler/${o.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/ekstrakurikuler/${o.slug}`);
                      }}
                      className="flex min-h-[40px] items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-[#1C1917] hover:bg-[#FEF6DB] hover:text-[#784D00]"
                    >
                      <span>{o.name}</span>
                      <ChevronRight aria-hidden="true" className="h-4 w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
 * 5. DAFTAR BERITA & DETAIL ARTIKEL (dengan kategori, pencarian, pagination)
 * ========================================================================= */
export function NewsListPage({ onNavigate }: { onNavigate: (route: string) => void }) {
  const [category, setCategory] = useState<string>('Semua');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const perPage = 4;

  const categories = ['Semua', 'SPMB', 'Lingkungan', 'Akademik', 'Kegiatan Sekolah'];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return NEWS_ARTICLES.filter((item) => {
      const matchCat = category === 'Semua' || item.category === category;
      const matchQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [category, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = Math.min(page, totalPages);
  const visibleItems = filtered.slice((safePage - 1) * perPage, safePage * perPage);

  return (
    <div>
      <PageBanner
        title="Berita & Artikel Sekolah"
        subtitle="Informasi SPMB, inovasi Sekolah Berbudaya Lingkungan, seminar pendidikan, dan dokumentasi kegiatan."
        breadcrumbs={[{ label: 'Berita' }]}
        officialUrl="https://sman1parakansalak.sch.id/spmb-2025/"
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori berita">
            {categories.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setCategory(cat);
                    setPage(1);
                  }}
                  className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                    active
                    ? 'bg-[#F2B705] font-bold text-[#1C1917]'
                    : 'border border-[#EBE2C8] bg-white text-[#1C1917] hover:border-[#D9A100] hover:bg-[#FEF6DB]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full max-w-sm">
            <label htmlFor="news-search" className="sr-only">
              Cari berita sekolah
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#4B5563]"
            />
            <input
              id="news-search"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Cari judul artikel..."
              className="h-12 w-full rounded-xl border border-[#E5D7AE] bg-white pl-11 pr-4 text-base text-[#1C1917] placeholder:text-[#78716C] focus:border-[#8A5A00]"
            />
          </div>
        </div>

        {visibleItems.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-[#E5D7AE] bg-[#FFFDF7] px-6 py-14 text-center">
            <p className="font-display text-lg font-bold text-[#1C1917]">
              Belum ada berita yang cocok
            </p>
            <p className="mt-1.5 text-sm text-[#57534E]">
              Ubah kategori atau hapus kata kunci pencarian untuk melihat seluruh artikel sekolah.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('Semua');
                setQuery('');
                setPage(1);
              }}
              className="mt-4 min-h-[44px] rounded-xl bg-[#F2B705] px-5 py-2 text-sm font-bold text-[#1C1917] hover:bg-[#D9A100]"
            >
              Tampilkan Semua Berita
            </button>
          </div>
        ) : (
          <>
            <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2">
              {visibleItems.map((article) => (
                <article
                  key={article.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#EBE2C8] bg-white shadow-sm transition-colors hover:border-[#D9A100]"
                >
                  <div className="overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      width={article.width}
                      height={article.height}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-3 text-xs">
                        <span className="rounded bg-[#FEF3C7] px-2.5 py-0.5 font-bold text-[#784D00]">
                          {article.category}
                        </span>
                        <time className="font-medium text-[#57534E]">{article.date}</time>
                      </div>
                      <h2 className="mt-2.5 font-display text-xl font-bold text-[#1C1917] group-hover:text-[#8A5A00]">
                        <a
                          href={`#/berita/${article.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`/berita/${article.slug}`);
                          }}
                        >
                          {article.title}
                        </a>
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{article.excerpt}</p>
                    </div>
                    <div className="mt-5 flex items-center justify-between gap-3">
                      <a
                        href={`#/berita/${article.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/berita/${article.slug}`);
                        }}
                        className="inline-flex min-h-[44px] items-center rounded-xl bg-[#F2B705] px-4 py-2 text-sm font-bold text-[#1C1917] hover:bg-[#D9A100]"
                      >
                        Baca Selengkapnya
                      </a>
                      <a
                        href={article.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-[#8A5A00] hover:underline"
                      >
                        <span>Sumber Asli</span>
                        <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <nav aria-label="Navigasi halaman berita" className="mt-10 flex items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="min-h-[44px] rounded-xl border border-[#EBE2C8] bg-white px-4 py-2 text-sm font-semibold text-[#1C1917] hover:bg-[#FEF6DB] disabled:opacity-45"
                >
                  Sebelumnya
                </button>
                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((num) => (
                  <button
                    key={num}
                    type="button"
                    aria-current={num === safePage ? 'page' : undefined}
                    onClick={() => setPage(num)}
                    className={`h-11 w-11 rounded-xl text-sm font-bold ${
                      num === safePage
                        ? 'bg-[#F2B705] text-[#1C1917]'
                        : 'border border-[#EBE2C8] bg-white text-[#1C1917] hover:bg-[#FEF6DB]'
                    }`}
                  >
                    {num}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={safePage === totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="min-h-[44px] rounded-xl border border-[#EBE2C8] bg-white px-4 py-2 text-sm font-semibold text-[#1C1917] hover:bg-[#FEF6DB] disabled:opacity-45"
                >
                  Berikutnya
                </button>
              </nav>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export function NewsDetailPage({
  slug,
  onNavigate
}: {
  slug: string;
  onNavigate: (route: string) => void;
}) {
  const article = NEWS_ARTICLES.find((a) => a.slug === slug) ?? NEWS_ARTICLES[0];
  const related = NEWS_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 4);

  return (
    <div>
      <PageBanner
        title={article.title}
        subtitle={`${article.category} · Dipublikasikan ${article.date} oleh ${article.author}`}
        breadcrumbs={[
          { label: 'Berita', route: '/berita' },
          { label: article.title }
        ]}
        officialUrl={article.officialUrl}
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <article className="space-y-6 lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-[#DCE8E0]">
              <img
                src={article.image}
                alt={article.imageAlt}
                width={article.width}
                height={article.height}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm text-[#57534E]">
              <span className="rounded-md bg-[#FEF3C7] px-3 py-1 text-xs font-bold text-[#784D00]">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar aria-hidden="true" className="h-4 w-4 text-[#8A5A00]" />
                <time>{article.date}</time>
              </span>
              <span>· {article.author}</span>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-[#374151]">
              {article.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#EBE2C8] pt-6">
              <a
                href="#/berita"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/berita');
                }}
                className="inline-flex min-h-[44px] items-center rounded-xl border border-[#1C1917] px-5 py-2.5 text-sm font-semibold text-[#1C1917] hover:bg-[#FEF6DB]"
              >
                Kembali ke Daftar Berita
              </a>
              <a
                href={article.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#F2B705] px-5 py-2.5 text-sm font-bold text-[#1C1917] hover:bg-[#D9A100]"
              >
                <span>Buka Artikel di Website Resmi</span>
                <ExternalLink aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </article>

          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-[#EBE2C8] bg-[#FFFDF7] p-6">
              <h2 className="font-display text-lg font-bold text-[#8A5A00]">Berita Terkait</h2>
              <ul className="mt-4 space-y-4">
                {related.map((rel) => (
                  <li key={rel.slug} className="border-b border-[#EBE2C8] pb-4 last:border-b-0 last:pb-0">
                    <a
                      href={`#/berita/${rel.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/berita/${rel.slug}`);
                      }}
                      className="group flex gap-3"
                    >
                      <img
                        src={rel.image}
                        alt={rel.imageAlt}
                        width={rel.width}
                        height={rel.height}
                        loading="lazy"
                        className="h-16 w-20 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#8A5A00]">{rel.date}</p>
                        <p className="mt-0.5 line-clamp-2 font-display text-sm font-bold text-[#1C1917] group-hover:text-[#8A5A00]">
                          {rel.title}
                        </p>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
 * 6. GALERI (Filter Kategori: Akademik, Ekskul, Lingkungan, Acara Sekolah)
 * ========================================================================= */
export function GalleryPage({
  onNavigate,
  onOpenLightbox
}: {
  onNavigate: (route: string) => void;
  onOpenLightbox: (slides: LightboxSlide[], startIndex: number) => void;
}) {
  const [category, setCategory] = useState<string>('Semua');
  const categories = ['Semua', 'Akademik', 'Ekskul', 'Lingkungan', 'Acara Sekolah'];

  const filtered = useMemo(
    () =>
      category === 'Semua'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === category),
    [category]
  );

  const slides: LightboxSlide[] = filtered.map((item) => ({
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
      <PageBanner
        title="Galeri Foto Kegiatan"
        subtitle="Dokumentasi aktivitas akademik, ekstrakurikuler, program berbudaya lingkungan, dan acara sekolah."
        breadcrumbs={[{ label: 'Galeri' }]}
        officialUrl="https://sman1parakansalak.sch.id/blog/"
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori galeri">
          {categories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(cat)}
                className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-[#F2B705] font-bold text-[#1C1917]'
                    : 'border border-[#EBE2C8] bg-white text-[#1C1917] hover:border-[#D9A100] hover:bg-[#FEF6DB]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-[#C9DDD0] bg-[#F9FCFA] px-6 py-14 text-center">
            <p className="font-display text-lg font-bold text-[#1F2937]">
              Belum ada foto pada kategori ini
            </p>
            <button
              type="button"
              onClick={() => setCategory('Semua')}
              className="mt-4 min-h-[44px] rounded-xl bg-[#F2B705] px-5 py-2 text-sm font-bold text-[#1C1917] hover:bg-[#D9A100]"
            >
              Tampilkan Semua Foto
            </button>
          </div>
        ) : (
          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenLightbox(slides, idx)}
                aria-label={`Perbesar foto ${item.title}`}
                className="group relative block w-full overflow-hidden rounded-2xl bg-[#1E1B13] text-left shadow-sm"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#15120C]/90 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <span className="inline-block rounded bg-[#F2B705] px-2 py-0.5 text-xs font-extrabold text-[#1C1917]">
                    {item.category}
                  </span>
                  <p className="mt-1.5 font-display text-base font-bold text-white">{item.title}</p>
                  <p className="mt-0.5 text-xs text-[#F5EFE0]">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
