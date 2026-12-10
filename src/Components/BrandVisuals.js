export const BRAND_ACCENT = {
  samsung: "#2563EB",
  xiaomi: "#FF6900",
  vivo: "#415FFF",
  oppo: "#00A862",
  infinix: "#22D3EE",
  realme: "#FBBF24",
  oneplus: "#F43F5E",
  apple: "#A855F7",
};

export const accentOf = (name = "") => BRAND_ACCENT[name.toLowerCase()] || "#A855F7";

export function Brandlogo({ brand, className = "h-14 w-14" }) {
  const key = (brand || "").toLowerCase().trim();

  const logos = {
    samsung: (
      <svg viewBox="0 0 120 40" className={className} role="img" aria-label="Samsung">
        <ellipse cx="60" cy="20" rx="58" ry="17" fill="#1428A0" />
        <text x="60" y="25.5" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700" fontFamily="Arial, Helvetica, sans-serif" letterSpacing="2.5">SAMSUNG</text>
      </svg>
    ),
    xiaomi: (
      <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Xiaomi">
        <rect width="48" height="48" rx="14" fill="#FF6900" />
        <text x="24" y="31" textAnchor="middle" fill="#fff" fontSize="17" fontWeight="700" fontFamily="Arial, Helvetica, sans-serif">MI</text>
      </svg>
    ),
    apple: (
      <svg viewBox="0 0 24 24" className={className} role="img" aria-label="Apple" fill="#F5F5F7">
        <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
      </svg>
    ),
    oneplus: (
      <svg viewBox="0 0 48 48" className={className} role="img" aria-label="OnePlus">
        <text x="24" y="33" textAnchor="middle" fill="#EB0028" fontSize="25" fontWeight="800" fontFamily="Arial, Helvetica, sans-serif">1+</text>
      </svg>
    ),
    vivo: (
      <svg viewBox="0 0 120 40" className={className} role="img" aria-label="Vivo">
        <text x="60" y="29" textAnchor="middle" fill="#415FFF" fontSize="25" fontWeight="600" fontFamily="Arial, Helvetica, sans-serif" letterSpacing="1">vivo</text>
      </svg>
    ),
    oppo: (
      <svg viewBox="0 0 120 40" className={className} role="img" aria-label="OPPO">
        <text x="60" y="29" textAnchor="middle" fill="#00A862" fontSize="24" fontWeight="700" fontFamily="Arial, Helvetica, sans-serif" letterSpacing="2">OPPO</text>
      </svg>
    ),
    realme: (
      <svg viewBox="0 0 120 40" className={className} role="img" aria-label="Realme">
        <text x="60" y="28" textAnchor="middle" fill="#FBBF24" fontSize="22" fontWeight="700" fontFamily="Arial, Helvetica, sans-serif">realme</text>
      </svg>
    ),
    infinix: (
      <svg viewBox="0 0 120 40" className={className} role="img" aria-label="Infinix">
        <text x="60" y="27" textAnchor="middle" fill="#fff" fontSize="17" fontWeight="800" fontFamily="Arial, Helvetica, sans-serif" letterSpacing="2">
          INFINI<tspan fill="#22D3EE">X</tspan>
        </text>
      </svg>
    ),
  };

  return logos[key] || (
    <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-3xl font-bold text-transparent">
      {(brand || "?").charAt(0).toUpperCase()}
    </span>
  );
}

export function Sparkline({ values = [], color = "#A855F7", className = "" }) {
  if (values.length < 2) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const min = sorted[0];
  const max = sorted[sorted.length - 1];
  const span = max - min || 1;
  const pts = sorted
    .map((v, i) => `${(i / (sorted.length - 1)) * 100},${28 - ((v - min) / span) * 24}`)
    .join(" ");

  return (
    <svg viewBox="0 0 100 30" preserveAspectRatio="none" className={className} aria-hidden="true">
      <polyline points={`0,30 ${pts} 100,30`} fill={color} fillOpacity="0.14" stroke="none" />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Phone({ x, y, s, r, rim, mode, screen, cls, opacity = 1, soft = false }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={opacity}>
      <g className={cls} filter={soft ? "url(#tmSoft)" : undefined}>
        <ellipse cx="0" cy="0" rx="130" ry="200" fill={`url(#${rim})`} opacity="0.2" filter="url(#tmBloom)" />
        <rect x="-78" y="-158" width="156" height="316" rx="26" fill="#05070E" />
        <rect x="-78" y="-158" width="156" height="316" rx="26" fill="none" stroke={`url(#${rim})`} strokeWidth="3" />
        <rect x="-70" y="-150" width="140" height="300" rx="20" fill={mode === "front" ? `url(#${screen})` : "url(#tmBody)"} />
        {mode === "front" ? (
          <>
            <rect x="-70" y="-150" width="140" height="300" rx="20" fill="url(#tmSheen)" />
            <circle cx="0" cy="-134" r="5" fill="#05070E" />
            <circle cx="0" cy="-134" r="2" fill="#1E293B" />
            <rect x="-40" y="120" width="80" height="4" rx="2" fill="#fff" opacity="0.25" />
          </>
        ) : (
          <>
            <rect x="-58" y="-138" width="62" height="62" rx="18" fill="#0B1120" stroke={`url(#${rim})`} strokeWidth="1.5" />
            <circle cx="-40" cy="-120" r="11" fill="#05070E" stroke={`url(#${rim})`} strokeWidth="1.5" />
            <circle cx="-14" cy="-120" r="11" fill="#05070E" stroke={`url(#${rim})`} strokeWidth="1.5" />
            <circle cx="-40" cy="-94" r="11" fill="#05070E" stroke={`url(#${rim})`} strokeWidth="1.5" />
            <circle cx="-14" cy="-94" r="5" fill="#FBBF24" opacity="0.75" />
            <rect x="-70" y="-150" width="140" height="300" rx="20" fill="url(#tmSheen)" />
          </>
        )}
        <rect x="-80" y="-60" width="3" height="46" rx="1.5" fill={`url(#${rim})`} opacity="0.85" />
        <rect x="77" y="-80" width="3" height="30" rx="1.5" fill={`url(#${rim})`} opacity="0.6" />
      </g>
    </g>
  );
}

export function BrandHeroArt({ className = "" }) {
  const particles = [
    [140, 120, 2.5, "#A855F7", 0], [320, 200, 1.8, "#22D3EE", 1.2], [480, 90, 2.2, "#D946EF", 2.4],
    [660, 160, 1.5, "#2563EB", 0.6], [880, 110, 2.8, "#A855F7", 3.1], [1040, 190, 1.6, "#22D3EE", 1.8],
    [1220, 100, 2.4, "#D946EF", 2.9], [1420, 170, 2, "#2563EB", 0.9], [200, 480, 1.8, "#FBBF24", 2.1],
    [420, 560, 2.2, "#A855F7", 1.4], [700, 610, 1.6, "#22D3EE", 3.4], [980, 570, 2.4, "#D946EF", 0.3],
    [1260, 620, 1.9, "#2563EB", 2.6], [1500, 520, 2.2, "#A855F7", 1.1], [80, 300, 1.6, "#22D3EE", 3.8],
    [1550, 330, 2, "#D946EF", 1.7],
  ];

  return (
    <svg viewBox="0 0 1600 700" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="tmSky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0B0F19" />
          <stop offset="38%" stopColor="#1B1040" />
          <stop offset="68%" stopColor="#0D1B3E" />
          <stop offset="100%" stopColor="#05070E" />
        </linearGradient>
        <radialGradient id="tmViolet" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.75" /><stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="tmBlue" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2563EB" stopOpacity="0.7" /><stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="tmMagenta" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D946EF" stopOpacity="0.5" /><stop offset="100%" stopColor="#D946EF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="tmCyan" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.45" /><stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rimViolet" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#C084FC" /><stop offset="55%" stopColor="#7C3AED" /><stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
        <linearGradient id="rimBlue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#60A5FA" /><stop offset="60%" stopColor="#2563EB" /><stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient id="rimCyan" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#67E8F9" /><stop offset="60%" stopColor="#06B6D4" /><stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
        <linearGradient id="rimMagenta" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0ABFC" /><stop offset="45%" stopColor="#D946EF" /><stop offset="100%" stopColor="#6366F1" />
        </linearGradient>
        <linearGradient id="screenA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3B0764" /><stop offset="45%" stopColor="#6D28D9" /><stop offset="100%" stopColor="#0EA5E9" />
        </linearGradient>
        <linearGradient id="screenB" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#082F49" /><stop offset="50%" stopColor="#0891B2" /><stop offset="100%" stopColor="#4C1D95" />
        </linearGradient>
        <linearGradient id="screenC" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4A044E" /><stop offset="50%" stopColor="#A21CAF" /><stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id="tmBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1E293B" /><stop offset="50%" stopColor="#0F172A" /><stop offset="100%" stopColor="#020617" />
        </linearGradient>
        <linearGradient id="tmSheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.22" /><stop offset="35%" stopColor="#fff" stopOpacity="0.04" />
          <stop offset="60%" stopColor="#fff" stopOpacity="0" /><stop offset="100%" stopColor="#fff" stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id="tmBeam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A855F7" stopOpacity="0.35" /><stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="tmBeam2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.28" /><stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="tmFloor" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7C3AED" stopOpacity="0" /><stop offset="30%" stopColor="#A855F7" stopOpacity="0.9" />
          <stop offset="70%" stopColor="#22D3EE" stopOpacity="0.9" /><stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
        </linearGradient>
        <pattern id="tmGrid" width="64" height="64" patternUnits="userSpaceOnUse">
          <path d="M64 0H0V64" fill="none" stroke="#A855F7" strokeOpacity="0.16" strokeWidth="1" />
        </pattern>
        <radialGradient id="tmGridFade" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.85" /><stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="tmGridMask"><rect width="1600" height="700" fill="url(#tmGridFade)" /></mask>
        <radialGradient id="tmVignette" cx="50%" cy="45%" r="75%">
          <stop offset="55%" stopColor="#05070E" stopOpacity="0" /><stop offset="100%" stopColor="#05070E" stopOpacity="0.85" />
        </radialGradient>
        <filter id="tmBloom" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="34" /></filter>
        <filter id="tmSoft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.4" /></filter>
      </defs>

      <rect width="1600" height="700" fill="url(#tmSky)" />
      <ellipse cx="330" cy="180" rx="420" ry="330" fill="url(#tmViolet)" className="tm-pulse-a" />
      <ellipse cx="1280" cy="240" rx="440" ry="340" fill="url(#tmBlue)" className="tm-pulse-b" />
      <ellipse cx="800" cy="420" rx="520" ry="300" fill="url(#tmMagenta)" className="tm-pulse-c" />
      <ellipse cx="1050" cy="600" rx="380" ry="220" fill="url(#tmCyan)" className="tm-pulse-b" />
      <rect width="1600" height="700" fill="url(#tmGrid)" mask="url(#tmGridMask)" />
      <g opacity="0.7">
        <rect x="300" y="-200" width="150" height="800" fill="url(#tmBeam)" transform="rotate(16 375 200)" />
        <rect x="1150" y="-200" width="120" height="800" fill="url(#tmBeam2)" transform="rotate(-14 1210 200)" />
      </g>
      <ellipse cx="800" cy="560" rx="620" ry="70" fill="url(#tmViolet)" opacity="0.5" filter="url(#tmBloom)" />

      <Phone x={250} y={410} s={0.62} r={-14} rim="rimViolet" mode="back" screen="screenA" cls="tm-float-c" opacity={0.55} soft />
      <Phone x={520} y={385} s={0.82} r={-7} rim="rimBlue" mode="front" screen="screenB" cls="tm-float-b" opacity={0.85} />
      <Phone x={1080} y={385} s={0.82} r={7} rim="rimCyan" mode="back" screen="screenC" cls="tm-float-b" opacity={0.85} />
      <Phone x={1350} y={410} s={0.62} r={14} rim="rimViolet" mode="front" screen="screenA" cls="tm-float-c" opacity={0.55} soft />
      <Phone x={800} y={360} s={1.05} r={0} rim="rimMagenta" mode="front" screen="screenC" cls="tm-float-a" />

      <rect x="180" y="556" width="1240" height="2" fill="url(#tmFloor)" opacity="0.85" />
      <rect x="180" y="556" width="1240" height="14" fill="url(#tmFloor)" opacity="0.25" filter="url(#tmSoft)" />

      {particles.map(([cx, cy, r, fill, delay], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill={fill} opacity="0.75" className="tm-drift" style={{ animationDelay: `${delay}s` }} />
      ))}

      <rect width="1600" height="700" fill="url(#tmVignette)" />
    </svg>
  );
}