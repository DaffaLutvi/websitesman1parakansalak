import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, ArrowUpRight, FileText, Loader2, Search, X } from 'lucide-react';
import {
  DOWNLOAD_ITEMS,
  EXTRACURRICULARS,
  FACILITIES,
  NEWS_ARTICLES,
  SCHOOL_INFO
} from '../data/schoolData';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (route: string) => void;
}

interface SearchResultItem {
  id: string;
  title: string;
  category: string;
  snippet: string;
  route?: string;
  externalUrl?: string;
}

export default function SearchModal({ open, onClose, onNavigate }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    setErrorMsg(null);
    if (!query.trim()) {
      setLoading(false);
      return;
    }
    if (query.trim().length > 80) {
      setLoading(false);
      setErrorMsg('Kata kunci terlalu panjang. Gunakan maksimal 80 karakter untuk pencarian cepat.');
      return;
    }
    setLoading(true);
    const t = window.setTimeout(() => setLoading(false), 180);
    return () => window.clearTimeout(t);
  }, [query, open]);

  const allItems = useMemo<SearchResultItem[]>(() => {
    const basePages: SearchResultItem[] = [
      {
        id: 'page-profil',
        title: 'Profil Sekolah & Sambutan Kepala Sekolah',
        category: 'Profil',
        snippet: `${SCHOOL_INFO.name} (${SCHOOL_INFO.motto}), Kabupaten Sukabumi.`,
        route: '/profil'
      },
      {
        id: 'page-visi-misi',
        title: 'Visi & Misi SMA Negeri 1 Parakansalak',
        category: 'Profil',
        snippet: 'Mewujudkan insan berprestasi, berkarakter, mandiri, peduli dan berbudaya lingkungan.',
        route: '/visi-misi'
      },
      {
        id: 'page-sejarah',
        title: 'Sejarah SMA Negeri 1 Parakansalak',
        category: 'Profil',
        snippet: 'Perjalanan berdirinya SMA Negeri 1 Parakansalak di Desa Lebaksari.',
        route: '/sejarah'
      },
      {
        id: 'page-guru',
        title: 'Profil Guru & Pengajar',
        category: 'Profil',
        snippet: 'Direktori pendidik berdasarkan mata pelajaran.',
        route: '/profil-guru'
      },
      {
        id: 'page-tu',
        title: 'Profil Staff Tata Usaha',
        category: 'Profil',
        snippet: 'Layanan administrasi dan tenaga kependidikan sekolah.',
        route: '/profil-tata-usaha'
      },
      {
        id: 'ext-spmb',
        title: 'Portal SPMB / PPDB SMA Negeri 1 Parakansalak',
        category: 'Tautan Eksternal',
        snippet: 'Pendaftaran Peserta Didik Baru secara daring.',
        externalUrl: SCHOOL_INFO.spmbUrl
      },
      {
        id: 'ext-elearning',
        title: 'E-Learning & Penilaian Akhir Tahun',
        category: 'Tautan Eksternal',
        snippet: 'Portal pembelajaran daring SMA Negeri 1 Parakansalak.',
        externalUrl: SCHOOL_INFO.elearningUrl
      }
    ];

    const newsItems: SearchResultItem[] = NEWS_ARTICLES.map((a) => ({
      id: `news-${a.slug}`,
      title: a.title,
      category: `Berita (${a.category})`,
      snippet: `${a.date}. ${a.excerpt}`,
      route: `/berita/${a.slug}`
    }));

    const facilityItems: SearchResultItem[] = FACILITIES.map((f) => ({
      id: `fac-${f.slug}`,
      title: f.name,
      category: 'Fasilitas',
      snippet: f.shortDesc,
      route: `/fasilitas/${f.slug}`
    }));

    const ekskulItems: SearchResultItem[] = EXTRACURRICULARS.map((ex) => ({
      id: `ex-${ex.slug}`,
      title: `Ekstrakurikuler ${ex.name}`,
      category: 'Ekstrakurikuler',
      snippet: ex.shortDesc,
      route: `/ekstrakurikuler/${ex.slug}`
    }));

    const downloadItems: SearchResultItem[] = DOWNLOAD_ITEMS.map((d) => ({
      id: `dl-${d.id}`,
      title: d.title,
      category: 'Download Center',
      snippet: d.description,
      route: '/'
    }));

    return [...basePages, ...newsItems, ...facilityItems, ...ekskulItems, ...downloadItems];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 6);
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.snippet.toLowerCase().includes(q)
    );
  }, [query, allItems]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center bg-[#15120C]/70 px-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-modal-title"
    >
      <button
        type="button"
        aria-label="Tutup jendela pencarian"
        onClick={onClose}
        className="fixed inset-0 cursor-default"
      />
      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-[#EBE2C8] bg-white shadow-2xl">
        <div className="border-b border-[#EBE2C8] p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 pb-2">
            <label
              id="search-modal-title"
              htmlFor="global-school-search"
              className="font-display text-sm font-bold text-[#8A5A00]"
            >
              Cari Informasi SMA Negeri 1 Parakansalak
            </label>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pencarian"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF6DB] text-[#784D00] hover:bg-[#FEF3C7]"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#57534E]"
            />
            <input
              ref={inputRef}
              id="global-school-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ketik topik: SPMB, Hidroponik, Lab Kimia, Pramuka, Visi Misi..."
              className="h-12 w-full rounded-xl border border-[#E5D7AE] bg-[#FFFDF7] pl-11 pr-4 text-base text-[#1C1917] placeholder:text-[#78716C] focus:border-[#8A5A00] focus:bg-white"
            />
          </div>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-5">
          {errorMsg ? (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
            >
              <AlertCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-red-700" />
              <div>
                <p className="font-semibold">Pencarian tidak dapat diproses</p>
                <p className="mt-1">{errorMsg}</p>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="mt-2.5 rounded-lg bg-red-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-800"
                >
                  Atur ulang kata kunci
                </button>
              </div>
            </div>
          ) : loading ? (
            <div className="flex items-center justify-center gap-3 py-10 text-sm font-medium text-[#57534E]">
              <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin text-[#8A5A00]" />
              <span>Mencari informasi di laman sekolah...</span>
            </div>
          ) : results.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#E5D7AE] bg-[#FFFDF7] px-5 py-10 text-center">
              <p className="font-display text-base font-bold text-[#1C1917]">
                Tidak ada hasil untuk &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1.5 text-sm text-[#57534E]">
                Coba kata kunci lain seperti SPMB, Hidroponik, Kompos, Lab Komputer, atau Pramuka.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-[#F2B705] px-4 py-2 text-sm font-bold text-[#1C1917] hover:bg-[#D9A100]"
              >
                Tampilkan rekomendasi topik
              </button>
            </div>
          ) : (
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-[#57534E]">
                {query.trim() ? `Ditemukan ${results.length} hasil` : 'Akses Cepat & Topik Populer'}
              </p>
              <ul className="space-y-2">
                {results.map((item) => (
                  <li key={item.id}>
                    {item.externalUrl ? (
                      <a
                        href={item.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={onClose}
                        className="flex items-start justify-between gap-3 rounded-xl border border-[#EBE2C8] p-3.5 transition-colors hover:border-[#D9A100] hover:bg-[#FFFBF0]"
                      >
                        <div className="min-w-0">
                          <span className="inline-block rounded-md bg-[#FEF3C7] px-2 py-0.5 text-xs font-bold text-[#784D00]">
                            {item.category}
                          </span>
                          <p className="mt-1 font-display text-base font-bold text-[#1C1917]">
                            {item.title}
                          </p>
                          <p className="mt-0.5 line-clamp-2 text-sm text-[#57534E]">{item.snippet}</p>
                        </div>
                        <ArrowUpRight aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-[#8A5A00]" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          onNavigate(item.route || '/');
                          onClose();
                        }}
                        className="flex w-full items-start justify-between gap-3 rounded-xl border border-[#EBE2C8] p-3.5 text-left transition-colors hover:border-[#D9A100] hover:bg-[#FFFBF0]"
                      >
                        <div className="min-w-0">
                          <span className="inline-block rounded-md bg-[#FEF3C7] px-2 py-0.5 text-xs font-bold text-[#784D00]">
                            {item.category}
                          </span>
                          <p className="mt-1 font-display text-base font-bold text-[#1C1917]">
                            {item.title}
                          </p>
                          <p className="mt-0.5 line-clamp-2 text-sm text-[#57534E]">{item.snippet}</p>
                        </div>
                        <FileText aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-[#8A5A00]" />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
