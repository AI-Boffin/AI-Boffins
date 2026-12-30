'use client';

export default function BoffinLogo({ compact = false, showSub = true }) {
  return (
    <div className="inline-flex items-center gap-3 group select-none">
      <div className="inline-flex items-baseline font-display font-bold tracking-[-0.04em] text-white leading-none">
        <span className={`${compact ? 'text-2xl' : 'text-[28px] sm:text-[32px]'} text-boffin-mint transition-colors group-hover:text-boffin-cyan`}>
          A
        </span>
        <span className={`${compact ? 'text-2xl' : 'text-[28px] sm:text-[32px]'} text-boffin-tangerine mr-1.5`}>
          I
        </span>
        <span className={`${compact ? 'text-2xl' : 'text-[28px] sm:text-[32px]'} text-white`}>
          b
        </span>

        {/* Iconic bubbling lab flask replacing the "o" (echoing IT Boffins) */}
        <span className={`relative inline-flex items-center justify-center mx-[1px] ${compact ? 'w-[22px] h-[26px] translate-y-[4px]' : 'w-[26px] h-[32px] translate-y-[5px]'}`}>
          <svg
            viewBox="0 0 36 44"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="w-full h-full overflow-visible"
          >
            {/* Outer subtle glow on hover */}
            <circle
              cx="18"
              cy="28"
              r="14"
              fill="#2be39b"
              className="opacity-15 group-hover:opacity-35 transition-opacity duration-300"
              filter="blur(5px)"
            />
            {/* Flask glass outline */}
            <path
              d="M13 6H23M15 6V15.5L7.6 27.6C5.6 31 8 36 12 36H24C28 36 30.4 31 28.4 27.6L21 15.5V6"
              stroke="#ffffff"
              strokeWidth="2.8"
              strokeLinecap="square"
              strokeLinejoin="round"
            />
            {/* Glowing cyber-mint liquid */}
            <path
              d="M10.4 26H25.6L27.1 28.6C28.4 31 26.7 34.4 23.9 34.4H12.1C9.3 34.4 7.6 31 8.9 28.6L10.4 26Z"
              fill="url(#boffinLiquid)"
            />
            {/* Bubbling neural particles */}
            <circle cx="15" cy="30.5" r="1.5" fill="#04151e" />
            <circle cx="21" cy="29.5" r="1.2" fill="#04151e" />
            <circle
              cx="18"
              cy="21"
              r="1.9"
              fill="#ff8449"
              className="animate-bubble"
            />
            <circle
              cx="20.5"
              cy="14"
              r="1.3"
              fill="#22d3ee"
              className="animate-bubble"
              style={{ animationDelay: '0.9s' }}
            />
            <circle
              cx="15.5"
              cy="11"
              r="1.1"
              fill="#2be39b"
              className="animate-bubble"
              style={{ animationDelay: '1.6s' }}
            />
            <defs>
              <linearGradient id="boffinLiquid" x1="8" y1="26" x2="28" y2="35" gradientUnits="userSpaceOnUse">
                <stop stopColor="#2be39b" />
                <stop offset="1" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
          </svg>
        </span>

        <span className={`${compact ? 'text-2xl' : 'text-[28px] sm:text-[32px]'} text-white`}>
          ffins
        </span>
      </div>

      {showSub && (
        <div className="hidden sm:flex flex-col border-l border-white/20 pl-3 leading-tight">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-boffin-mint">
            AI Division
          </span>
          <span className="font-mono text-[10px] text-boffin-muted/80">
            by IT Boffins
          </span>
        </div>
      )}
    </div>
  );
}
