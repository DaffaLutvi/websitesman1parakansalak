import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface LightboxSlide {
  src: string;
  alt: string;
  title: string;
  caption?: string;
  category?: string;
  width: number;
  height: number;
}

interface LightboxProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export default function Lightbox({ slides, activeIndex, onChangeIndex, onClose }: LightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % slides.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, slides.length, onChangeIndex, onClose]);

  if (activeIndex === null || !slides[activeIndex]) return null;

  const current = slides[activeIndex];

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#15120C]/92 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Pratinjau foto: ${current.title}`}
    >
      <button
        type="button"
        aria-label="Tutup pratinjau galeri"
        onClick={onClose}
        className="fixed inset-0 cursor-default"
      />

      <div className="relative z-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-[#1E1B13] text-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
          <div className="min-w-0">
            {current.category && (
              <span className="mr-2 inline-block rounded-md bg-[#F2B705] px-2 py-0.5 text-xs font-bold text-[#1C1917]">
                {current.category}
              </span>
            )}
            <span className="font-display text-sm font-bold text-white sm:text-base">
              {current.title}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-[#E8F5EC]">
              {activeIndex + 1} / {slides.length}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup lightbox"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="relative flex items-center justify-center bg-black/40 p-3 sm:p-5">
          <img
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            className="h-auto max-h-[68vh] w-auto max-w-full rounded-xl object-contain"
          />

          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + slides.length) % slides.length)}
                aria-label="Foto sebelumnya"
                className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#1E1B13]/85 text-white shadow-md hover:bg-[#F2B705] hover:text-[#1C1917]"
              >
                <ChevronLeft aria-hidden="true" className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % slides.length)}
                aria-label="Foto berikutnya"
                className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#1E1B13]/85 text-white shadow-md hover:bg-[#F2B705] hover:text-[#1C1917]"
              >
                <ChevronRight aria-hidden="true" className="h-6 w-6" />
              </button>
            </>
          )}
        </div>

        {current.caption && (
          <p className="border-t border-white/10 px-5 py-3.5 text-sm text-[#F5EFE0]">
            {current.caption}
          </p>
        )}
      </div>
    </div>
  );
}
