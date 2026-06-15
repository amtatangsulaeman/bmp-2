// Brand logogram for PT Bintang Meranti Persada.
// Rounded square split blue (#215eb8) / red (#ed3237) with a white swoosh mark.
export function Logogram({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role="img"
      aria-label="PT Bintang Meranti Persada"
    >
      <defs>
        <clipPath id="bmp-rounded">
          <rect x="0" y="0" width="48" height="48" rx="12" />
        </clipPath>
      </defs>
      <g clipPath="url(#bmp-rounded)">
        {/* blue base */}
        <rect x="0" y="0" width="48" height="48" fill="#215eb8" />
        {/* red top-right corner */}
        <path d="M22 0 H48 V26 Z" fill="#ed3237" />
        {/* white swoosh / stylized B */}
        <path
          d="M11 17c7-2 16-2 23 1-6-1-12-1-17 1 5 0 10 1 14 3-7 1-14 1-20 4 5-3 11-4 17-4-6-2-13-3-20-2 1-3 8-6 13-8-3 0-7 0-10 0z"
          fill="#ffffff"
        />
      </g>
    </svg>
  );
}

// Full lockup: logogram + wordmark.
export function LogoLockup({
  className = "",
  textClassName = "",
}: {
  className?: string;
  textClassName?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Logogram className="h-9 w-9 shrink-0" />
      <span className={`flex flex-col leading-none ${textClassName}`}>
        <span className="font-display text-base font-bold tracking-tight">
          BINTANG MERANTI
        </span>
        <span className="text-[0.6rem] font-semibold tracking-[0.42em]">
          PERSADA
        </span>
      </span>
    </span>
  );
}
