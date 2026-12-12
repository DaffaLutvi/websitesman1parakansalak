interface LeafMotifProps {
  className?: string;
}

export function OrganicLeafMotif({ className = '' }: LeafMotifProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M32 328C68 232 146 134 316 42"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M316 42C206 54 112 108 66 202C130 220 228 192 292 108C304 92 312 66 316 42Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M126 202C152 178 188 158 230 144"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M168 158C182 132 204 108 232 90"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M96 254C128 248 164 236 196 216"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M120 308C152 276 206 254 274 248C260 288 214 322 156 322C142 322 130 316 120 308Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface SchoolLogoProps {
  inverted?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function SchoolLogo({ inverted = false, size = 'md' }: SchoolLogoProps) {
  const sizeClasses =
    size === 'lg' ? 'h-14 w-14' : size === 'sm' ? 'h-10 w-10' : 'h-11 w-11 sm:h-12 sm:w-12';

  return (
    <img
      src="/images/logo-sman1-parakansalak.webp"
      alt="Logo resmi SMA Negeri 1 Parakansalak"
      width={810}
      height={805}
      className={`shrink-0 object-contain ${sizeClasses} ${
        inverted ? 'drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]' : ''
      }`}
    />
  );
}
