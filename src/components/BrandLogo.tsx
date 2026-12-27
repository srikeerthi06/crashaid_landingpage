interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export function BrandLogo({ size = 'md', showTagline = false }: BrandLogoProps) {
  const iconSize = size === 'sm' ? 30 : size === 'lg' ? 42 : 36;
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-[0_0_12px_rgba(0,212,255,0.28)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ca-shield-bg" x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0F2948" />
            <stop offset="100%" stopColor="#07111F" />
          </linearGradient>
          <linearGradient id="ca-shield-stroke" x1="14" y1="10" x2="50" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00D4FF" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
        </defs>
        <path
          d="M32 6L12 14.5V30.5C12 43.4 20.4 53.8 32 58C43.6 53.8 52 43.4 52 30.5V14.5L32 6Z"
          fill="url(#ca-shield-bg)"
          stroke="url(#ca-shield-stroke)"
          strokeWidth="3"
        />
        <path
          d="M32 19C26.75 19 22.5 23.25 22.5 28.5C22.5 35.4 32 45 32 45C32 45 41.5 35.4 41.5 28.5C41.5 23.25 37.25 19 32 19Z"
          fill="#FF3B4D"
          fillOpacity="0.18"
          stroke="#FF3B4D"
          strokeWidth="2.6"
        />
        <circle cx="32" cy="28.5" r="3.6" fill="#FFFFFF" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={`${textSize} font-bold tracking-tight text-white font-display`}>
          Crash<span className="text-[#00D4FF]">Aid</span>
        </span>
        {showTagline && (
          <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.22em] text-slate-400">
            Prevent · Detect · Respond
          </span>
        )}
      </span>
    </span>
  );
}
