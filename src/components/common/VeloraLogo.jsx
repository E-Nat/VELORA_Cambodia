export default function VeloraLogo({ dark = false, showSubtext = false, subtext = '' }) {
  return (
    <div className="inline-flex items-center gap-3">
      {/* Geometric V Monogram (Clean placeholder until final brand mark is supplied) */}
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
          dark
            ? 'border-white/20 bg-white text-obsidian'
            : 'border-line bg-btn-primary text-btn-primary-ink'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M5 6L12 19L19 6H15.8L12 13.4L8.2 6H5Z"
            fill="currentColor"
          />
        </svg>
      </span>
      <div className="flex flex-col">
        <span
          className={`text-lg font-semibold tracking-[0.2em] ${
            dark ? 'text-white' : 'text-ink'
          }`}
        >
          VELORA
        </span>
        {showSubtext && subtext && (
          <span
            className={`hidden text-[10px] tracking-[0.16em] uppercase sm:block ${
              dark ? 'text-silver' : 'text-ink-muted'
            }`}
          >
            {subtext}
          </span>
        )}
      </div>
    </div>
  );
}
