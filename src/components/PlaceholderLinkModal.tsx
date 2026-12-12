import { useEffect, useState } from 'react';
import { Check, ExternalLink, Link2, X } from 'lucide-react';

export interface PlaceholderTarget {
  key: string;
  title: string;
  description: string;
}

interface PlaceholderLinkModalProps {
  target: PlaceholderTarget | null;
  currentUrl: string;
  onSave: (key: string, url: string) => void;
  onClose: () => void;
}

export default function PlaceholderLinkModal({
  target,
  currentUrl,
  onSave,
  onClose
}: PlaceholderLinkModalProps) {
  const [urlInput, setUrlInput] = useState(currentUrl);
  const [error, setError] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setUrlInput(currentUrl);
    setError('');
    setSavedNotice(false);
  }, [target, currentUrl]);

  useEffect(() => {
    if (!target) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [target, onClose]);

  if (!target) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = urlInput.trim();
    if (trimmed && !/^https?:\/\/.+/i.test(trimmed)) {
      setError('Masukkan URL lengkap diawali https:// atau http:// (atau kosongkan untuk menghapus tautan).');
      return;
    }
    setError('');
    onSave(target.key, trimmed);
    setSavedNotice(true);
  };

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center bg-[#15120C]/70 px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="placeholder-modal-title"
    >
      <button
        type="button"
        aria-label="Tutup jendela tautan"
        onClick={onClose}
        className="fixed inset-0 cursor-default"
      />
      <div className="relative z-10 w-full max-w-lg rounded-2xl border border-[#EBE2C8] bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#8A5A00]">
              <Link2 aria-hidden="true" className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-bold text-[#8A5A00]">Tautan Placeholder Dapat Diganti</p>
              <h2 id="placeholder-modal-title" className="font-display text-lg font-bold text-[#1C1917]">
                {target.title}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF6DB] text-[#784D00] hover:bg-[#FEF3C7]"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#57534E]">{target.description}</p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="custom-placeholder-url" className="block text-sm font-semibold text-[#1C1917]">
              Alamat URL Tujuan Resmi
            </label>
            <input
              id="custom-placeholder-url"
              type="url"
              value={urlInput}
              onChange={(e) => {
                setUrlInput(e.target.value);
                setSavedNotice(false);
              }}
              placeholder="https://sman1parakansalak.sch.id/..."
              className="mt-1.5 h-12 w-full rounded-xl border border-[#E5D7AE] bg-[#FFFDF7] px-3.5 text-base text-[#1C1917] placeholder:text-[#78716C] focus:border-[#8A5A00] focus:bg-white"
            />
            {error && (
              <p role="alert" className="mt-1.5 text-sm font-medium text-red-700">
                {error}
              </p>
            )}
            {savedNotice && (
              <p role="status" className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-[#1B5E3B]">
                <Check aria-hidden="true" className="h-4 w-4" />
                <span>Tautan berhasil disimpan di browser Anda.</span>
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
            {currentUrl && (
              <a
                href={currentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#1C1917] px-4 py-2 text-sm font-semibold text-[#1C1917] hover:bg-[#FEF6DB]"
              >
                <span>Buka Tautan</span>
                <ExternalLink aria-hidden="true" className="h-4 w-4" />
              </a>
            )}
            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center rounded-xl bg-[#F2B705] px-5 py-2 text-sm font-bold text-[#1C1917] hover:bg-[#D9A100]"
            >
              Simpan Tautan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
