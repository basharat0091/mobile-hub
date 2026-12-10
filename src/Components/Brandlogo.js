
export default function Brandlogo({ brand, className = "w-14 h-14" }) {
  const key = (brand || "").toLowerCase().trim();

  const logos = {
    samsung: (
      <svg viewBox="0 0 120 40" className={className} role="img" aria-label="Samsung">
        <ellipse cx="60" cy="20" rx="58" ry="17" fill="#1428A0" />
        <text x="60" y="25.5" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="Arial, Helvetica, sans-serif" letterSpacing="2.5">SAMSUNG</text>
      </svg>
    ),
    xiaomi: (
      <svg viewBox="0 0 48 48" className={className} role="img" aria-label="Xiaomi">
        <rect width="48" height="48" rx="14" fill="#FF6900" />
        <text x="24" y="31" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="700" fontFamily="Arial, Helvetica, sans-serif">MI</text>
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
        <text x="60" y="28" textAnchor="middle" fill="#FFC800" fontSize="22" fontWeight="700" fontFamily="Arial, Helvetica, sans-serif">realme</text>
      </svg>
    ),
    infinix: (
      <svg viewBox="0 0 120 40" className={className} role="img" aria-label="Infinix">
        <text x="60" y="27" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="800" fontFamily="Arial, Helvetica, sans-serif" letterSpacing="2">
          INFINI<tspan fill="#00C853">X</tspan>
        </text>
      </svg>
    ),
  };

  return (
    logos[key] || (
      <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
        {(brand || "?").charAt(0).toUpperCase()}
      </span>
    )
  );
}