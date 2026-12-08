type BottleProps = {
  liquid?: string;
  className?: string;
  label?: string;
  name?: string;
};

/**
 * Hand-drawn SVG flacon — the site's signature visual.
 * `liquid` sets the fragrance colour so each collection piece differs.
 */
export default function Bottle({
  liquid = "#c9a227",
  className,
  label = "Eau de Parfum",
  name = "No. 01",
}: BottleProps) {
  const uid = name.replace(/\W/g, "");

  return (
    <svg
      viewBox="0 0 200 330"
      className={className}
      role="img"
      aria-label={`${name} perfume bottle`}
    >
      <defs>
        <linearGradient id={`glass-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
          <stop offset="18%" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="55%" stopColor="#ffffff" stopOpacity="0.02" />
          <stop offset="88%" stopColor="#ffffff" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id={`liquid-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={liquid} stopOpacity="0.55" />
          <stop offset="100%" stopColor={liquid} stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={`cap-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3f3f46" />
          <stop offset="50%" stopColor="#18181b" />
          <stop offset="100%" stopColor="#52525b" />
        </linearGradient>
        <clipPath id={`body-${uid}`}>
          <path d="M42,116 Q42,96 62,90 L138,90 Q158,96 158,116 L158,286 Q158,306 138,306 L62,306 Q42,306 42,286 Z" />
        </clipPath>
      </defs>

      {/* cap */}
      <rect x="72" y="8" width="56" height="44" rx="7" fill={`url(#cap-${uid})`} />
      <rect x="72" y="8" width="56" height="10" rx="5" fill="#ffffff" opacity="0.16" />

      {/* neck */}
      <rect x="84" y="52" width="32" height="30" fill="#e7e5e4" opacity="0.75" />
      <rect x="80" y="76" width="40" height="14" rx="4" fill="#d6d3d1" opacity="0.9" />

      {/* body */}
      <path
        d="M42,116 Q42,96 62,90 L138,90 Q158,96 158,116 L158,286 Q158,306 138,306 L62,306 Q42,306 42,286 Z"
        fill="#ffffff"
        fillOpacity="0.08"
      />

      {/* liquid */}
      <g clipPath={`url(#body-${uid})`}>
        <rect x="40" y="168" width="122" height="140" fill={`url(#liquid-${uid})`} />
        <ellipse cx="100" cy="168" rx="61" ry="7" fill={liquid} opacity="0.55" />
      </g>

      {/* glass overlay + highlights */}
      <path
        d="M42,116 Q42,96 62,90 L138,90 Q158,96 158,116 L158,286 Q158,306 138,306 L62,306 Q42,306 42,286 Z"
        fill={`url(#glass-${uid})`}
      />
      <rect x="54" y="120" width="9" height="168" rx="4.5" fill="#ffffff" opacity="0.3" />
      <rect x="140" y="132" width="4" height="140" rx="2" fill="#ffffff" opacity="0.18" />

      {/* label */}
      <rect x="66" y="196" width="68" height="74" rx="2" fill="#fafaf9" opacity="0.94" />
      <text
        x="100"
        y="222"
        textAnchor="middle"
        fontFamily="Cormorant, serif"
        fontSize="17"
        letterSpacing="3"
        fill="#0c0a09"
      >
        SILLAGE
      </text>
      <line x1="80" y1="232" x2="120" y2="232" stroke="#a16207" strokeWidth="1" />
      <text
        x="100"
        y="250"
        textAnchor="middle"
        fontFamily="Montserrat, sans-serif"
        fontSize="8"
        letterSpacing="1.5"
        fill="#57534e"
      >
        {name.toUpperCase()}
      </text>
      <text
        x="100"
        y="264"
        textAnchor="middle"
        fontFamily="Montserrat, sans-serif"
        fontSize="6"
        letterSpacing="1"
        fill="#78716c"
      >
        {label.toUpperCase()}
      </text>
    </svg>
  );
}
