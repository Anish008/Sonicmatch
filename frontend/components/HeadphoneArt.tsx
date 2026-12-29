'use client';

/**
 * SVG headphone illustrations with data-driven variations.
 * Type determines shape. ID/data drives color, rotation, details.
 * Balanced, minimal style - not over-detailed.
 */

interface HeadphoneArtProps {
  type: 'Over-ear' | 'On-ear' | 'In-ear' | 'Earbuds' | string;
  headphoneId?: number;
  bassLevel?: 'Low' | 'Medium' | 'High' | string;
  soundProfile?: string;
  hasANC?: boolean;
  className?: string;
}

// Deterministic color from ID
function getAccentHue(id: number): number {
  // Spread across hue wheel using golden ratio
  return (id * 137.508) % 360;
}

export function HeadphoneArt({
  type,
  headphoneId = 1,
  bassLevel = 'Medium',
  soundProfile = 'Balanced',
  hasANC = false,
  className = '',
}: HeadphoneArtProps) {
  const hue = getAccentHue(headphoneId);
  const accent = `hsl(${hue}, 70%, 60%)`;
  const accentDark = `hsl(${hue}, 70%, 40%)`;

  // Slight rotation based on ID for variety (-8 to +8 degrees)
  const rotation = ((headphoneId % 17) - 8) * 1;

  // Bass affects ear cup size/weight for over-ear
  const bassScale = bassLevel === 'High' ? 1.08 : bassLevel === 'Low' ? 0.94 : 1;

  const normalized = type.toLowerCase().replace('-', '');

  return (
    <div
      className={`relative ${className}`}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-label={`${type} headphone illustration`}
      >
        {normalized === 'overear' && <OverEarSVG accent={accent} accentDark={accentDark} bassScale={bassScale} hasANC={hasANC} />}
        {normalized === 'onear' && <OnEarSVG accent={accent} accentDark={accentDark} hasANC={hasANC} />}
        {normalized === 'inear' && <InEarSVG accent={accent} accentDark={accentDark} hasANC={hasANC} />}
        {normalized === 'earbuds' && <EarbudsSVG accent={accent} accentDark={accentDark} hasANC={hasANC} />}
        {!['overear', 'onear', 'inear', 'earbuds'].includes(normalized) && (
          <OverEarSVG accent={accent} accentDark={accentDark} bassScale={bassScale} hasANC={hasANC} />
        )}
      </svg>
      <span className="absolute bottom-2 right-2 text-[10px] opacity-40" style={{ color: 'var(--text-tertiary)' }}>
        Illustration
      </span>
    </div>
  );
}

interface SVGProps {
  accent: string;
  accentDark: string;
  bassScale?: number;
  hasANC?: boolean;
}

function OverEarSVG({ accent, accentDark, bassScale = 1, hasANC }: SVGProps) {
  const cupW = 44 * bassScale;
  const cupH = 54 * bassScale;

  return (
    <g>
      {/* Headband */}
      <path
        d="M50 70 Q100 25 150 70"
        stroke="var(--text-secondary)"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      {/* Headband padding */}
      <path
        d="M65 60 Q100 35 135 60"
        stroke={accent}
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />

      {/* Left ear cup */}
      <g transform={`translate(${50 - cupW/2}, ${95 - cupH/2})`}>
        <ellipse
          cx={cupW/2}
          cy={cupH/2}
          rx={cupW/2}
          ry={cupH/2}
          fill="var(--bg-tertiary)"
          stroke="var(--text-tertiary)"
          strokeWidth="2"
        />
        <ellipse
          cx={cupW/2}
          cy={cupH/2}
          rx={cupW/2 - 6}
          ry={cupH/2 - 6}
          fill={accentDark}
          opacity="0.3"
        />
        {/* Speaker grille */}
        <ellipse
          cx={cupW/2}
          cy={cupH/2}
          rx={cupW/4}
          ry={cupH/4}
          fill="none"
          stroke={accent}
          strokeWidth="1.5"
          opacity="0.6"
        />
        {hasANC && (
          <circle cx={cupW/2} cy={cupH/2 + 18} r="3" fill={accent} opacity="0.8" />
        )}
      </g>

      {/* Right ear cup */}
      <g transform={`translate(${150 - cupW/2}, ${95 - cupH/2})`}>
        <ellipse
          cx={cupW/2}
          cy={cupH/2}
          rx={cupW/2}
          ry={cupH/2}
          fill="var(--bg-tertiary)"
          stroke="var(--text-tertiary)"
          strokeWidth="2"
        />
        <ellipse
          cx={cupW/2}
          cy={cupH/2}
          rx={cupW/2 - 6}
          ry={cupH/2 - 6}
          fill={accentDark}
          opacity="0.3"
        />
        <ellipse
          cx={cupW/2}
          cy={cupH/2}
          rx={cupW/4}
          ry={cupH/4}
          fill="none"
          stroke={accent}
          strokeWidth="1.5"
          opacity="0.6"
        />
        {hasANC && (
          <circle cx={cupW/2} cy={cupH/2 + 18} r="3" fill={accent} opacity="0.8" />
        )}
      </g>

      {/* Arms connecting headband to cups */}
      <line x1="50" y1="70" x2="50" y2="68 + cupH/2" stroke="var(--text-secondary)" strokeWidth="4" />
      <line x1="150" y1="70" x2="150" y2="68 + cupH/2" stroke="var(--text-secondary)" strokeWidth="4" />
    </g>
  );
}

function OnEarSVG({ accent, accentDark, hasANC }: SVGProps) {
  return (
    <g>
      {/* Headband - slimmer than over-ear */}
      <path
        d="M55 75 Q100 35 145 75"
        stroke="var(--text-secondary)"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M68 68 Q100 42 132 68"
        stroke={accent}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />

      {/* Left ear pad - smaller, flatter */}
      <g transform="translate(32, 65)">
        <ellipse cx="22" cy="25" rx="22" ry="25" fill="var(--bg-tertiary)" stroke="var(--text-tertiary)" strokeWidth="2" />
        <ellipse cx="22" cy="25" rx="16" ry="18" fill={accentDark} opacity="0.25" />
        <circle cx="22" cy="25" r="8" fill="none" stroke={accent} strokeWidth="1" opacity="0.5" />
        {hasANC && <circle cx="22" cy="38" r="2.5" fill={accent} opacity="0.8" />}
      </g>

      {/* Right ear pad */}
      <g transform="translate(124, 65)">
        <ellipse cx="22" cy="25" rx="22" ry="25" fill="var(--bg-tertiary)" stroke="var(--text-tertiary)" strokeWidth="2" />
        <ellipse cx="22" cy="25" rx="16" ry="18" fill={accentDark} opacity="0.25" />
        <circle cx="22" cy="25" r="8" fill="none" stroke={accent} strokeWidth="1" opacity="0.5" />
        {hasANC && <circle cx="22" cy="38" r="2.5" fill={accent} opacity="0.8" />}
      </g>

      {/* Arms */}
      <line x1="55" y1="75" x2="54" y2="90" stroke="var(--text-secondary)" strokeWidth="3" />
      <line x1="145" y1="75" x2="146" y2="90" stroke="var(--text-secondary)" strokeWidth="3" />
    </g>
  );
}

function InEarSVG({ accent, accentDark, hasANC }: SVGProps) {
  return (
    <g>
      {/* Left IEM */}
      <g transform="translate(45, 70)">
        {/* Body */}
        <path
          d="M0 25 Q5 0 25 5 Q40 10 35 35 Q30 50 15 45 Q0 40 0 25Z"
          fill="var(--bg-tertiary)"
          stroke="var(--text-tertiary)"
          strokeWidth="1.5"
        />
        {/* Faceplate */}
        <path
          d="M5 25 Q8 8 22 10 Q32 14 28 32 Q24 42 14 38 Q5 34 5 25Z"
          fill={accentDark}
          opacity="0.4"
        />
        {/* Nozzle */}
        <ellipse cx="8" cy="38" rx="5" ry="7" fill="var(--text-tertiary)" />
        {/* Ear tip */}
        <ellipse cx="4" cy="45" rx="6" ry="8" fill="var(--bg-surface)" stroke="var(--text-muted)" strokeWidth="1" />
        {/* Cable exit */}
        <path d="M28 20 Q38 25 42 40 L48 60" stroke="var(--text-muted)" strokeWidth="1.5" fill="none" />
        {hasANC && <circle cx="18" cy="20" r="2" fill={accent} opacity="0.8" />}
      </g>

      {/* Right IEM - mirrored */}
      <g transform="translate(155, 70) scale(-1, 1)">
        <path
          d="M0 25 Q5 0 25 5 Q40 10 35 35 Q30 50 15 45 Q0 40 0 25Z"
          fill="var(--bg-tertiary)"
          stroke="var(--text-tertiary)"
          strokeWidth="1.5"
        />
        <path
          d="M5 25 Q8 8 22 10 Q32 14 28 32 Q24 42 14 38 Q5 34 5 25Z"
          fill={accentDark}
          opacity="0.4"
        />
        <ellipse cx="8" cy="38" rx="5" ry="7" fill="var(--text-tertiary)" />
        <ellipse cx="4" cy="45" rx="6" ry="8" fill="var(--bg-surface)" stroke="var(--text-muted)" strokeWidth="1" />
        <path d="M28 20 Q38 25 42 40 L48 60" stroke="var(--text-muted)" strokeWidth="1.5" fill="none" />
        {hasANC && <circle cx="18" cy="20" r="2" fill={accent} opacity="0.8" />}
      </g>

      {/* Cable joining */}
      <path d="M93 130 L100 145 L107 130" stroke="var(--text-muted)" strokeWidth="1.5" fill="none" />
    </g>
  );
}

function EarbudsSVG({ accent, accentDark, hasANC }: SVGProps) {
  return (
    <g>
      {/* Left earbud */}
      <g transform="translate(50, 70)">
        {/* Main body - rounded pebble shape */}
        <ellipse cx="20" cy="22" rx="18" ry="20" fill="var(--bg-tertiary)" stroke="var(--text-tertiary)" strokeWidth="1.5" />
        {/* Touch surface */}
        <ellipse cx="20" cy="20" rx="12" ry="13" fill={accentDark} opacity="0.3" />
        {/* Speaker grille */}
        <ellipse cx="20" cy="38" rx="6" ry="4" fill="var(--text-muted)" />
        {/* Stem */}
        <rect x="16" y="42" width="8" height="18" rx="3" fill="var(--bg-tertiary)" stroke="var(--text-tertiary)" strokeWidth="1" />
        {/* Mic hole */}
        <circle cx="20" cy="55" r="1.5" fill="var(--text-muted)" />
        {hasANC && <circle cx="20" cy="12" r="2" fill={accent} opacity="0.8" />}
      </g>

      {/* Right earbud */}
      <g transform="translate(110, 70)">
        <ellipse cx="20" cy="22" rx="18" ry="20" fill="var(--bg-tertiary)" stroke="var(--text-tertiary)" strokeWidth="1.5" />
        <ellipse cx="20" cy="20" rx="12" ry="13" fill={accentDark} opacity="0.3" />
        <ellipse cx="20" cy="38" rx="6" ry="4" fill="var(--text-muted)" />
        <rect x="16" y="42" width="8" height="18" rx="3" fill="var(--bg-tertiary)" stroke="var(--text-tertiary)" strokeWidth="1" />
        <circle cx="20" cy="55" r="1.5" fill="var(--text-muted)" />
        {hasANC && <circle cx="20" cy="12" r="2" fill={accent} opacity="0.8" />}
      </g>

      {/* Case hint - subtle */}
      <ellipse cx="100" cy="150" rx="45" ry="18" fill="var(--bg-surface)" stroke="var(--border-primary)" strokeWidth="1" opacity="0.5" />
    </g>
  );
}

export default HeadphoneArt;
