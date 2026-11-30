import { useState } from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/formatPrice';
import Badge from '../common/Badge';

export default function ProductCard({ product }) {
  const [activeColorIdx, setActiveColorIdx] = useState(0);
  const [hovered, setHovered] = useState(false);

  const activeColor = product.colors?.[activeColorIdx];
  const primaryImage = activeColor?.image || product.images?.[0];
  const secondaryImage = product.images?.[1] || primaryImage;
  const displayedImage = hovered && secondaryImage ? secondaryImage : primaryImage;

  return (
    <article
      className="group flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link
        to={`/products/${product.slug}`}
        className="relative aspect-[3/4] w-full bg-white border border-border overflow-hidden rounded-[2px]"
      >
        <img
          src={displayedImage}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover fabric-zoom"
        />
        {product.isNew && (
          <div className="absolute top-3 left-3">
            <Badge variant="gold">New</Badge>
          </div>
        )}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-cream/70 flex items-center justify-center">
            <Badge variant="dark">Sold Out</Badge>
          </div>
        )}
      </Link>

      <div className="pt-3.5 flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.2em] text-grey">
          <span>{product.category}</span>
          <span>{product.gender}</span>
        </div>

        <div className="flex items-baseline justify-between gap-3">
          <Link
            to={`/products/${product.slug}`}
            className="font-serif text-base text-charcoal hover:text-gold-dark transition-colors leading-snug"
          >
            {product.name}
          </Link>
          <span className="text-sm text-charcoal font-medium tabular-nums shrink-0">
            {formatPrice(product.price)}
          </span>
        </div>

        {product.colors?.length > 0 && (
          <div className="pt-1 flex items-center gap-2" role="group" aria-label="Available colors">
            {product.colors.map((color, idx) => (
              <button
                key={color.name}
                type="button"
                onClick={() => setActiveColorIdx(idx)}
                title={color.name}
                aria-label={`Preview ${color.name}`}
                aria-pressed={idx === activeColorIdx}
                className={`w-3.5 h-3.5 rounded-full border transition-transform cursor-pointer ${
                  idx === activeColorIdx
                    ? 'border-charcoal scale-110 ring-1 ring-gold ring-offset-1 ring-offset-cream'
                    : 'border-border hover:scale-110'
                }`}
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
