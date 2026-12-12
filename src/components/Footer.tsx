import { Download, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { DOWNLOAD_ITEMS, SCHOOL_INFO } from '../data/schoolData';
import { OrganicLeafMotif, SchoolLogo } from './OrganicMotif';
import type { PlaceholderTarget } from './PlaceholderLinkModal';

interface FooterProps {
  onNavigate: (route: string) => void;
  placeholderUrls: Record<string, string>;
  onOpenPlaceholder: (target: PlaceholderTarget) => void;
}

export default function Footer({ onNavigate, placeholderUrls, onOpenPlaceholder }: FooterProps) {
  const handleInternal = (e: React.MouseEvent<HTMLAnchorElement>, route: string) => {
    e.preventDefault();
    onNavigate(route);
  };

  const handlePlaceholderAction = (key: string, title: string, description: string) => {
    const saved = placeholderUrls[key];
    if (saved) {
      window.open(saved, '_blank', 'noopener,noreferrer');
      return;
    }
    onOpenPlaceholder({ key, title, description });
  };

  return (
    <footer className="relative overflow-hidden border-t-4 border-[#F2B705] bg-[#1E1B13] text-[#F5EFE0]">
      <OrganicLeafMotif className="pointer-events-none absolute -right-16 -top-16 h-80 w-80 text-[#F2B705]/[0.06]" />

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        {/* 4 Columns */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Identity */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <SchoolLogo inverted size="lg" />
              <div>
                <p className="font-display text-base font-extrabold text-white">
                  {SCHOOL_INFO.name}
                </p>
                <p className="text-sm font-medium text-[#F2B705]">{SCHOOL_INFO.motto}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#DDD5C2]">
              Sekolah menengah atas negeri di Kabupaten Sukabumi yang menumbuhkan prestasi, karakter,
              kemandirian, serta budaya peduli lingkungan dalam kehidupan sehari-hari.
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={SCHOOL_INFO.officialHomeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram resmi SMA Negeri 1 Parakansalak (buka website resmi)"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white transition-colors hover:bg-[#F2B705] hover:text-[#1C1917]"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={SCHOOL_INFO.officialHomeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook resmi SMA Negeri 1 Parakansalak (buka website resmi)"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white transition-colors hover:bg-[#F2B705] hover:text-[#1C1917]"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href={SCHOOL_INFO.officialHomeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube resmi SMA Negeri 1 Parakansalak (buka website resmi)"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white transition-colors hover:bg-[#F2B705] hover:text-[#1C1917]"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Hubungi Kami */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-base font-bold text-white">Hubungi Kami</h2>
            <ul className="mt-4 space-y-3.5 text-sm text-[#DDD5C2]">
              <li>
                <a
                  href={SCHOOL_INFO.emailHref}
                  className="inline-flex items-start gap-2.5 transition-colors hover:text-[#F2B705]"
                >
                  <Mail aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B705]" />
                  <span className="break-all">{SCHOOL_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SCHOOL_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#F2B705]"
                >
                  <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-[#F2B705]" />
                  <span>{SCHOOL_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B705]" />
                <span>{SCHOOL_INFO.address}</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Peta Situs */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-base font-bold text-white">Peta Situs</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={SCHOOL_INFO.elearningUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#DDD5C2] transition-colors hover:text-[#F2B705]"
                >
                  <span>E-Learning</span>
                  <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={SCHOOL_INFO.spmbUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#DDD5C2] transition-colors hover:text-[#F2B705]"
                >
                  <span>SPMB</span>
                  <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    handlePlaceholderAction(
                      'osis-mpk',
                      'Tautan OSIS & MPK',
                      'Tautan ini merupakan placeholder yang dapat diganti ke portal resmi OSIS & MPK SMA Negeri 1 Parakansalak.'
                    )
                  }
                  className="text-left text-[#DDD5C2] transition-colors hover:text-[#F2B705]"
                >
                  OSIS &amp; MPK
                </button>
              </li>
              <li>
                <a
                  href="#/fasilitas/perpustakaan"
                  onClick={(e) => handleInternal(e, '/fasilitas/perpustakaan')}
                  className="text-[#DDD5C2] transition-colors hover:text-[#F2B705]"
                >
                  Perpustakaan
                </a>
              </li>
              <li>
                <a
                  href="#/visi-misi"
                  onClick={(e) => handleInternal(e, '/visi-misi')}
                  className="text-[#DDD5C2] transition-colors hover:text-[#F2B705]"
                >
                  Visi &amp; Misi
                </a>
              </li>
              <li>
                <a
                  href="#/berita"
                  onClick={(e) => handleInternal(e, '/berita')}
                  className="text-[#DDD5C2] transition-colors hover:text-[#F2B705]"
                >
                  Berita Sekolah
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Download */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-base font-bold text-white">Download</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {DOWNLOAD_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() =>
                      handlePlaceholderAction(item.placeholderKey, item.title, item.description)
                    }
                    className="inline-flex items-center gap-2 text-left text-[#DDD5C2] transition-colors hover:text-[#F2B705]"
                  >
                    <Download aria-hidden="true" className="h-4 w-4 shrink-0 text-[#F2B705]" />
                    <span>{item.title}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-xl border border-[#F2B705]/25 bg-[#15120C]/80 p-3.5">
              <p className="text-xs font-semibold text-[#F2B705]">Laman Resmi Referensi</p>
              <a
                href={SCHOOL_INFO.officialHomeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[#F2B705]"
              >
                <span>sman1parakansalak.sch.id</span>
                <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Google Maps Placeholder Panel */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-white/15 bg-[#15120C]">
          <div className="grid grid-cols-1 items-center gap-6 p-5 sm:p-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F2B705]">
                Lokasi Kampus (Placeholder Peta Google Maps)
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-white">
                Kunjungi SMA Negeri 1 Parakansalak
              </h3>
              <p className="mt-2 text-sm text-[#DDD5C2]">{SCHOOL_INFO.address}</p>
              <a
                href={SCHOOL_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#F2B705] px-4 py-2.5 text-sm font-bold text-[#1C1917] transition-colors hover:bg-[#D9A100]"
              >
                <MapPin aria-hidden="true" className="h-4 w-4" />
                <span>Buka Petunjuk Arah di Google Maps</span>
              </a>
            </div>
            <div className="lg:col-span-7">
              <div className="relative flex min-h-[190px] flex-col items-center justify-center overflow-hidden rounded-xl border border-[#F2B705]/20 bg-[#262117] p-6 text-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at 30% 40%, #F2B705 0, transparent 35%), radial-gradient(circle at 75% 65%, #1B5E3B 0, transparent 40%)'
                  }}
                />
                <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F2B705] text-[#1C1917] shadow-md">
                  <MapPin aria-hidden="true" className="h-6 w-6" />
                </span>
                <p className="relative mt-3 font-display text-sm font-bold text-white">
                  Area Embed Peta Google Maps SMA Negeri 1 Parakansalak
                </p>
                <p className="relative mt-1 max-w-md text-xs text-[#DDD5C2]">
                  Placeholder ringan agar hemat kuota mobile. Ganti dengan iframe embed Google Maps
                  resmi sekolah saat publikasi produksi.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-[#CFC6B0] sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {SCHOOL_INFO.name}. Hak cipta dilindungi.
          </p>
          <p>Desa Lebaksari, Kecamatan Parakansalak, Kabupaten Sukabumi, Jawa Barat</p>
        </div>
      </div>
    </footer>
  );
}
