import { useState } from 'react';

export default function Gallery({ images = [], productName, activeImageOverride }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });

  const overrideIdx = activeImageOverride ? images.indexOf(activeImageOverride) : -1;
  const effectiveIdx = overrideIdx >= 0 ? overrideIdx : selectedIdx;

  const currentImage =
    activeImageOverride && overrideIdx === -1
      ? activeImageOverride
      : images[effectiveIdx] || images[0];

  const handleMouseMove = (e) => {
    if (!zoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin({ x, y });
  };

  return (
    <div className="flex flex-col-reverse md:flex-row gap-4">
      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex md:flex-col gap-3 overflow-x-auto md:w-20 shrink-0">
          {images.map((img, idx) => (
            <button
              key={`${img}-${idx}`}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              aria-label={`View image ${idx + 1} of ${productName}`}
              className={`aspect-[3/4] w-16 md:w-full shrink-0 border overflow-hidden rounded-[2px] cursor-pointer transition-colors ${
                effectiveIdx === idx
                  ? 'border-charcoal'
                  : 'border-border opacity-70 hover:opacity-100'
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Main Image with interactive fabric zoom */}
      <div
        className="relative flex-1 aspect-[3/4] bg-white border border-border overflow-hidden rounded-[2px] cursor-zoom-in"
        onClick={() => setZoomed((z) => !z)}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setZoomed(false)}
      >
        <img
          src={currentImage}
          alt={productName}
          className="w-full h-full object-cover transition-transform duration-300"
          style={
            zoomed
              ? { transform: 'scale(1.85)', transformOrigin: `${origin.x}% ${origin.y}%` }
              : undefined
          }
        />
        <span className="absolute bottom-3 right-3 px-2.5 py-1 bg-cream/90 border border-border text-[10px] uppercase tracking-[0.16em] text-charcoal pointer-events-none">
          {zoomed ? 'Click to reset' : 'Click to inspect weave'}
        </span>
      </div>
    </div>
  );
}
