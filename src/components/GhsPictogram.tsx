import type { GhsCode } from '../types/chemistry.ts';

interface GhsPictogramProps {
  code: GhsCode;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

const GHS_SHORT_LABELS: Record<GhsCode, string> = {
  GHS01: 'Explosive',
  GHS02: 'Flammable',
  GHS03: 'Oxidizer',
  GHS04: 'Compressed Gas',
  GHS05: 'Corrosive',
  GHS06: 'Acute Toxicity',
  GHS07: 'Irritant / Harmful',
  GHS08: 'Health Hazard',
  GHS09: 'Environmental Hazard',
};

export function GhsPictogram({ code, size = 'md', showLabel = true }: GhsPictogramProps) {
  const dim = size === 'sm' ? 28 : size === 'lg' ? 48 : 36;

  return (
    <span className="inline-flex items-center gap-2">
      <svg
        width={dim}
        height={dim}
        viewBox="0 0 100 100"
        role="img"
        aria-label={`${code} ${GHS_SHORT_LABELS[code]}`}
        className="shrink-0"
      >
        <polygon
          points="50,6 94,50 50,94 6,50"
          fill="#FFFFFF"
          stroke="#DC2626"
          strokeWidth="7"
          strokeLinejoin="miter"
        />
        {code === 'GHS01' && (
          <g fill="#0F172A">
            <circle cx="42" cy="56" r="11" />
            <path d="M48 48 L64 32 M53 56 L72 54 M44 43 L46 25 M56 44 L73 39 M38 66 L26 72" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
            <polygon points="62,25 68,31 58,35" />
          </g>
        )}
        {code === 'GHS02' && (
          <g fill="#0F172A">
            <path d="M50 22 C58 34 68 42 66 56 C65 66 58 72 50 72 C41 72 34 65 34 55 C34 45 42 38 44 30 C46 35 50 37 50 22 Z" />
            <rect x="33" y="73" width="34" height="4" rx="1" />
          </g>
        )}
        {code === 'GHS03' && (
          <g fill="#0F172A">
            <circle cx="50" cy="58" r="11" fill="none" stroke="#0F172A" strokeWidth="4.5" />
            <path d="M50 20 C56 30 62 36 60 45 C58 50 42 50 40 45 C38 38 45 32 50 20 Z" />
            <rect x="34" y="72" width="32" height="4" rx="1" />
          </g>
        )}
        {code === 'GHS04' && (
          <g fill="#0F172A" transform="rotate(-35 50 50)">
            <rect x="24" y="42" width="44" height="16" rx="8" />
            <rect x="68" y="46" width="8" height="8" rx="1" />
          </g>
        )}
        {code === 'GHS05' && (
          <g fill="#0F172A">
            <rect x="28" y="29" width="16" height="6" rx="2" transform="rotate(-30 36 32)" />
            <rect x="56" y="29" width="16" height="6" rx="2" transform="rotate(30 64 32)" />
            <circle cx="35" cy="46" r="2.6" />
            <circle cx="65" cy="46" r="2.6" />
            <rect x="25" y="57" width="20" height="7" rx="1" />
            <path d="M52 60 H74 C76 60 76 66 72 66 H52 Z" />
          </g>
        )}
        {code === 'GHS06' && (
          <g fill="#0F172A">
            <circle cx="50" cy="42" r="12" />
            <rect x="44" y="51" width="12" height="6" rx="2" />
            <circle cx="45" cy="41" r="2.5" fill="#FFFFFF" />
            <circle cx="55" cy="41" r="2.5" fill="#FFFFFF" />
            <line x1="33" y1="62" x2="67" y2="73" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
            <line x1="67" y1="62" x2="33" y2="73" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
          </g>
        )}
        {code === 'GHS07' && (
          <g fill="#0F172A">
            <rect x="46" y="26" width="8" height="30" rx="3" />
            <circle cx="50" cy="67" r="5" />
          </g>
        )}
        {code === 'GHS08' && (
          <g fill="#0F172A">
            <circle cx="50" cy="31" r="8" />
            <path d="M34 68 C34 52 40 43 50 43 C60 43 66 52 66 68 Z" />
            <polygon points="50,45 53,53 61,51 55,57 59,64 50,60 41,64 45,57 39,51 47,53" fill="#FFFFFF" />
          </g>
        )}
        {code === 'GHS09' && (
          <g fill="#0F172A">
            <line x1="36" y1="66" x2="36" y2="35" stroke="#0F172A" strokeWidth="3.5" />
            <line x1="36" y1="46" x2="48" y2="37" stroke="#0F172A" strokeWidth="3" />
            <line x1="36" y1="51" x2="26" y2="43" stroke="#0F172A" strokeWidth="3" />
            <path d="M47 64 C54 58 64 59 71 64 C64 69 54 70 47 64 Z" />
            <line x1="25" y1="71" x2="75" y2="71" stroke="#0F172A" strokeWidth="3" />
          </g>
        )}
      </svg>
      {showLabel && (
        <span className="text-xs font-medium text-slate-700 whitespace-nowrap">
          {code} · {GHS_SHORT_LABELS[code]}
        </span>
      )}
    </span>
  );
}
