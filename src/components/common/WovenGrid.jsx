/**
 * Signature Woven-Grid Motif
 * Charcoal vertical warp threads (#1A1A1A) pass over and under
 * muted gold horizontal weft threads (#B08D57) with small weave gaps.
 */
export function WovenHeroGrid({ className = '' }) {
  const cols = [60, 140, 220, 300, 380, 460, 540, 620];
  const rows = [60, 140, 220, 300, 380, 460, 540];
  const gap = 8;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 680 600"
      aria-hidden="true"
      className={className}
    >
      {/* Horizontal Gold Weft Threads */}
      {rows.map((y, rIdx) => {
        const segments = [];
        let startX = 0;
        cols.forEach((x, cIdx) => {
          const isVerticalOver = (rIdx + cIdx) % 2 === 0;
          if (isVerticalOver) {
            segments.push([startX, x - gap]);
            startX = x + gap;
          }
        });
        segments.push([startX, 680]);
        return segments.map(([x1, x2], sIdx) => (
          <line
            key={`h-${rIdx}-${sIdx}`}
            x1={x1}
            y1={y}
            x2={x2}
            y2={y}
            stroke="#B08D57"
            strokeWidth="2.2"
            strokeOpacity="0.65"
            className="animate-thread-draw"
            style={{ animationDelay: `${rIdx * 70}ms` }}
          />
        ));
      })}

      {/* Vertical Charcoal Warp Threads */}
      {cols.map((x, cIdx) => {
        const segments = [];
        let startY = 0;
        rows.forEach((y, rIdx) => {
          const isVerticalOver = (rIdx + cIdx) % 2 === 0;
          if (!isVerticalOver) {
            segments.push([startY, y - gap]);
            startY = y + gap;
          }
        });
        segments.push([startY, 600]);
        return segments.map(([y1, y2], sIdx) => (
          <line
            key={`v-${cIdx}-${sIdx}`}
            x1={x}
            y1={y1}
            x2={x}
            y2={y2}
            stroke="#1A1A1A"
            strokeWidth="2.2"
            strokeOpacity="0.24"
            className="animate-thread-draw"
            style={{ animationDelay: `${cIdx * 65 + 120}ms` }}
          />
        ));
      })}
    </svg>
  );
}

/**
 * Small-scale woven motif reused as a section divider.
 */
export function WovenDivider({ className = '' }) {
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden="true">
      <div className="thread-divider flex-1" />
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 40 40"
        width="24"
        height="24"
        className="shrink-0 opacity-85"
      >
        {/* Over-under 2x2 weave emblem */}
        <line x1="2" y1="13" x2="9" y2="13" stroke="#B08D57" strokeWidth="2" />
        <line x1="17" y1="13" x2="38" y2="13" stroke="#B08D57" strokeWidth="2" />
        <line x1="2" y1="27" x2="23" y2="27" stroke="#B08D57" strokeWidth="2" />
        <line x1="31" y1="27" x2="38" y2="27" stroke="#B08D57" strokeWidth="2" />

        <line x1="13" y1="2" x2="13" y2="38" stroke="#1A1A1A" strokeWidth="2" />
        <line x1="27" y1="2" x2="27" y2="23" stroke="#1A1A1A" strokeWidth="2" />
        <line x1="27" y1="31" x2="27" y2="38" stroke="#1A1A1A" strokeWidth="2" />
      </svg>
      <div className="thread-divider flex-1" />
    </div>
  );
}

/**
 * Small-scale woven loading indicator.
 */
export function WovenLoader({ label = 'Weaving collection…' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3" role="status">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 40 40"
        width="34"
        height="34"
        className="animate-pulse"
      >
        <line x1="2" y1="13" x2="9" y2="13" stroke="#B08D57" strokeWidth="2.2" />
        <line x1="17" y1="13" x2="38" y2="13" stroke="#B08D57" strokeWidth="2.2" />
        <line x1="2" y1="27" x2="23" y2="27" stroke="#B08D57" strokeWidth="2.2" />
        <line x1="31" y1="27" x2="38" y2="27" stroke="#B08D57" strokeWidth="2.2" />
        <line x1="13" y1="2" x2="13" y2="38" stroke="#1A1A1A" strokeWidth="2.2" />
        <line x1="27" y1="2" x2="27" y2="23" stroke="#1A1A1A" strokeWidth="2.2" />
        <line x1="27" y1="31" x2="27" y2="38" stroke="#1A1A1A" strokeWidth="2.2" />
      </svg>
      <span className="text-[11px] uppercase tracking-[0.22em] text-grey">{label}</span>
    </div>
  );
}
