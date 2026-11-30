import { ALL_SIZES, CATEGORIES, COLOR_PALETTE } from '../../data/products';
import Button from '../common/Button';

export default function Filters({ filters, onChange, onClear, hasActiveFilters }) {
  const toggleParam = (key, value) => {
    onChange(key, filters[key] === value ? '' : value);
  };

  return (
    <div className="space-y-7">
      {/* Gender */}
      <div>
        <h3 className="text-[11px] uppercase tracking-[0.2em] text-charcoal font-medium mb-3">
          Collection
        </h3>
        <div className="flex flex-wrap gap-2">
          {[
            { label: 'All', value: '' },
            { label: 'Women', value: 'women' },
            { label: 'Men', value: 'men' },
          ].map((opt) => {
            const active = filters.gender === opt.value;
            return (
              <button
                key={opt.label}
                type="button"
                onClick={() => onChange('gender', opt.value)}
                className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.16em] border rounded-[2px] transition-colors cursor-pointer ${
                  active
                    ? 'bg-charcoal text-cream border-charcoal'
                    : 'bg-white text-charcoal border-border hover:border-charcoal'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="thread-divider" />

      {/* Category */}
      <div>
        <h3 className="text-[11px] uppercase tracking-[0.2em] text-charcoal font-medium mb-3">
          Category
        </h3>
        <div className="flex flex-col gap-2">
          {CATEGORIES.map((cat) => {
            const active = filters.category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => toggleParam('category', cat)}
                className={`text-left text-sm py-1 transition-colors flex items-center justify-between cursor-pointer ${
                  active ? 'text-charcoal font-medium' : 'text-grey hover:text-charcoal'
                }`}
              >
                <span>{cat}</span>
                {active && <span className="w-1.5 h-1.5 rounded-full bg-gold" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="thread-divider" />

      {/* Size */}
      <div>
        <h3 className="text-[11px] uppercase tracking-[0.2em] text-charcoal font-medium mb-3">
          Size
        </h3>
        <div className="flex flex-wrap gap-2">
          {ALL_SIZES.map((sz) => {
            const active = filters.size === sz;
            return (
              <button
                key={sz}
                type="button"
                onClick={() => toggleParam('size', sz)}
                className={`min-w-[40px] px-2.5 py-1.5 text-xs border rounded-[2px] transition-colors cursor-pointer ${
                  active
                    ? 'bg-charcoal text-cream border-charcoal'
                    : 'bg-white text-charcoal border-border hover:border-charcoal'
                }`}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </div>

      <div className="thread-divider" />

      {/* Color */}
      <div>
        <h3 className="text-[11px] uppercase tracking-[0.2em] text-charcoal font-medium mb-3">
          Color
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {COLOR_PALETTE.map((c) => {
            const active = filters.color.toLowerCase() === c.name.toLowerCase();
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => toggleParam('color', c.name)}
                className={`flex items-center gap-2 px-2.5 py-1.5 text-xs border rounded-[2px] transition-colors cursor-pointer ${
                  active
                    ? 'border-charcoal bg-white font-medium text-charcoal'
                    : 'border-border bg-white/60 text-grey hover:text-charcoal'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full border border-border shrink-0"
                  style={{ backgroundColor: c.hex }}
                />
                <span className="truncate">{c.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="thread-divider" />

      {/* Price Range */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[11px] uppercase tracking-[0.2em] text-charcoal font-medium">
            Max Price
          </h3>
          <span className="text-xs text-grey tabular-nums">
            {filters.maxPrice ? `Up to $${filters.maxPrice}` : 'Any'}
          </span>
        </div>
        <input
          type="range"
          min="150"
          max="500"
          step="25"
          value={filters.maxPrice || 500}
          onChange={(e) => {
            const val = Number(e.target.value);
            onChange('maxPrice', val >= 500 ? '' : String(val));
          }}
          aria-label="Maximum price"
          className="w-full accent-gold cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-grey mt-1">
          <span>$150</span>
          <span>$500+</span>
        </div>
      </div>

      {hasActiveFilters && (
        <Button variant="secondary" size="sm" onClick={onClear} className="w-full">
          Clear All Filters
        </Button>
      )}
    </div>
  );
}
