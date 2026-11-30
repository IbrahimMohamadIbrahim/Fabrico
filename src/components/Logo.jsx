/**
 * Fabrico Seal Logo Component
 * One-file swap: replace the SVG markup below if a final brand file is supplied.
 */
export default function Logo({
  size = 44,
  variant = 'light',
  showWordmark = false,
  className = '',
}) {
  const isDarkBg = variant === 'dark';
  const fillBg = isDarkBg ? '#1A1A1A' : '#F7F3EE';
  const inkColor = isDarkBg ? '#F7F3EE' : '#1A1A1A';
  const goldColor = '#B08D57';

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="370 170 460 460"
        width={size}
        height={size}
        role="img"
        aria-label="Fabrico seal"
        className="shrink-0"
      >
        <circle cx="600" cy="400" r="230" fill={fillBg} />
        <circle
          cx="600"
          cy="400"
          r="205"
          fill="none"
          stroke={inkColor}
          strokeWidth="3"
          strokeDasharray="14 10"
        />
        <circle cx="600" cy="400" r="170" fill="none" stroke={goldColor} strokeWidth="2" />
        <text
          x="600"
          y="440"
          fontFamily="Playfair Display, Georgia, serif"
          fontSize="130"
          textAnchor="middle"
          fill={inkColor}
        >
          F
        </text>
        <text
          x="600"
          y="505"
          fontFamily="Playfair Display, Georgia, serif"
          fontSize="26"
          letterSpacing="14"
          textAnchor="middle"
          fill={inkColor}
        >
          FABRICO
        </text>
      </svg>
      {showWordmark && (
        <span
          className={`font-serif text-lg tracking-[0.28em] uppercase font-normal ${
            isDarkBg ? 'text-cream' : 'text-charcoal'
          }`}
        >
          FABRICO
        </span>
      )}
    </span>
  );
}
