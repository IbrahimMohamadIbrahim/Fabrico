import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { formatPrice } from '../../utils/formatPrice';

export default function CartItem({ item, onUpdateQuantity, onRemove, onNavigate }) {
  return (
    <div className="flex gap-4 py-4 border-b border-border last:border-b-0">
      <Link
        to={`/products/${item.slug}`}
        onClick={onNavigate}
        className="w-20 h-26 shrink-0 bg-white border border-border overflow-hidden rounded-[2px]"
      >
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </Link>

      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <Link
              to={`/products/${item.slug}`}
              onClick={onNavigate}
              className="font-serif text-sm text-charcoal hover:text-gold-dark transition-colors truncate"
            >
              {item.name}
            </Link>
            <button
              type="button"
              onClick={() => onRemove(item.key)}
              aria-label={`Remove ${item.name}`}
              className="text-grey hover:text-charcoal p-1 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="mt-1 flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-grey">
            <span>Size {item.size}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="w-2.5 h-2.5 rounded-full border border-border inline-block"
                style={{ backgroundColor: item.color?.hex || '#D8C9B6' }}
              />
              {item.color?.name}
            </span>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="inline-flex items-center border border-border bg-white rounded-[2px]">
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.key, item.quantity - 1)}
              aria-label="Decrease quantity"
              className="px-2 py-1 text-charcoal hover:bg-cream transition-colors cursor-pointer"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="px-2.5 text-xs font-medium tabular-nums">{item.quantity}</span>
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.key, item.quantity + 1)}
              aria-label="Increase quantity"
              className="px-2 py-1 text-charcoal hover:bg-cream transition-colors cursor-pointer"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>
          <span className="text-sm font-medium text-charcoal tabular-nums">
            {formatPrice(item.price * item.quantity)}
          </span>
        </div>
      </div>
    </div>
  );
}
