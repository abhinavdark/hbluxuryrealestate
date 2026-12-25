interface BrandMarkProps {
  tone?: "light" | "dark";
  compact?: boolean;
  className?: string;
}

/**
 * Crisp geometric vector emblem honoring HB Luxury Real Estate's
 * authentic fluted architectural spire and classical serif HB monogram.
 */
export function BrandMark({ tone = "dark", compact = false, className = "" }: BrandMarkProps) {
  const strokeColor = tone === "light" ? "#FAF9F6" : "#11100E";
  const mutedColor = tone === "light" ? "rgba(250,249,246,0.72)" : "#5E5C57";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={compact ? 22 : 26}
        height={compact ? 30 : 34}
        viewBox="0 0 28 38"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="2" y="22" width="1.6" height="14" fill={strokeColor} opacity="0.55" />
        <rect x="5" y="22" width="1.6" height="14" fill={strokeColor} opacity="0.72" />
        <rect x="8" y="13" width="1.6" height="23" fill={strokeColor} opacity="0.78" />
        <rect x="11" y="5" width="1.6" height="31" fill={strokeColor} opacity="0.92" />
        <rect x="13.2" y="1" width="1.6" height="35" fill={strokeColor} />
        <rect x="15.4" y="5" width="1.6" height="31" fill={strokeColor} opacity="0.92" />
        <rect x="18.4" y="13" width="1.6" height="23" fill={strokeColor} opacity="0.78" />
        <rect x="21.4" y="22" width="1.6" height="14" fill={strokeColor} opacity="0.72" />
        <rect x="24.4" y="22" width="1.6" height="14" fill={strokeColor} opacity="0.55" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className="font-display text-[1.45rem] font-medium tracking-[0.04em]"
          style={{ color: strokeColor }}
        >
          HB
        </span>
        {!compact && (
          <span
            className="mt-[2px] text-[0.58rem] font-medium tracking-[0.22em] uppercase"
            style={{ color: mutedColor }}
          >
            Luxury Real Estate
          </span>
        )}
      </span>
    </span>
  );
}
