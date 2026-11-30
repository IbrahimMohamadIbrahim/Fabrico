import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronDown, Minus, Plus, ArrowLeft } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import { useCart } from '../hooks/useCart';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { ALL_SIZES } from '../data/products';
import { formatPrice } from '../utils/formatPrice';
import Gallery from '../components/product/Gallery';
import ProductCard from '../components/product/ProductCard';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';

function AccordionItem({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-t border-border last:border-b">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full py-4 flex items-center justify-between text-left text-[11px] uppercase tracking-[0.2em] text-charcoal font-medium cursor-pointer"
      >
        <span>{title}</span>
        <ChevronDown
          className={`w-4 h-4 text-grey transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && <div className="pb-4 text-sm text-grey leading-relaxed">{children}</div>}
    </div>
  );
}

export default function ProductDetails() {
  const { slug } = useParams();
  const { products } = useProducts();
  const { addItem } = useCart();

  const product = useMemo(
    () => products.find((p) => p.slug === slug || p.id === slug),
    [products, slug]
  );

  useDocumentTitle(product ? product.name : 'Garment Not Found', product?.description);

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes?.[0] || '');
      setSelectedColor(product.colors?.[0] || null);
      setQuantity(1);
      setSizeError('');
    }
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.id !== product.id && (p.gender === product.gender || p.category === product.category))
      .slice(0, 3);
  }, [products, product]);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <h1 className="font-serif text-3xl text-charcoal">Garment not found</h1>
        <p className="mt-2 text-sm text-grey">
          This piece may have been archived or removed from the collection.
        </p>
        <Button to="/products" variant="primary" className="mt-6">
          Return to Collections
        </Button>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError('Please select an available size.');
      return;
    }
    setSizeError('');
    addItem({
      product,
      size: selectedSize,
      color: selectedColor || product.colors?.[0],
      quantity,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
      <Link
        to="/products"
        className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-grey hover:text-charcoal mb-8"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Collections
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Left: Gallery */}
        <div className="lg:col-span-7">
          <Gallery
            images={product.images}
            productName={product.name}
            activeImageOverride={selectedColor?.image}
          />
        </div>

        {/* Right: Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="text-[11px] uppercase tracking-[0.22em] text-gold-dark">
                {product.gender} · {product.category}
              </span>
              {product.isNew && <Badge variant="gold">New</Badge>}
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-charcoal leading-tight">
              {product.name}
            </h1>
            <p className="text-xl font-medium text-charcoal tabular-nums pt-1">
              {formatPrice(product.price)}
            </p>
          </div>

          <p className="text-sm sm:text-base text-grey leading-relaxed">
            {product.description}
          </p>

          <div className="thread-divider" />

          {/* Color Selector */}
          {product.colors?.length > 0 && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.18em] text-charcoal font-medium">
                  Color
                </span>
                <span className="text-grey">{selectedColor?.name}</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => {
                  const active = selectedColor?.name === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      aria-label={`Select color ${color.name}`}
                      aria-pressed={active}
                      className={`w-7 h-7 rounded-full border cursor-pointer transition-transform ${
                        active
                          ? 'border-charcoal scale-110 ring-2 ring-gold ring-offset-2 ring-offset-cream'
                          : 'border-border hover:scale-105'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  );
                })}
              </div>
            </div>
          )}

          {/* Size Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="uppercase tracking-[0.18em] text-charcoal font-medium">
                Size
              </span>
              <span className="text-grey">{product.fit || 'True to size'}</span>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {ALL_SIZES.map((sz) => {
                const available = product.sizes?.includes(sz);
                const active = selectedSize === sz;
                return (
                  <button
                    key={sz}
                    type="button"
                    disabled={!available}
                    onClick={() => {
                      setSelectedSize(sz);
                      setSizeError('');
                    }}
                    className={`py-2.5 text-xs border rounded-[2px] transition-colors ${
                      !available
                        ? 'bg-cream/50 text-grey/40 border-border/60 line-through cursor-not-allowed'
                        : active
                        ? 'bg-charcoal text-cream border-charcoal cursor-pointer'
                        : 'bg-white text-charcoal border-border hover:border-charcoal cursor-pointer'
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
            {sizeError && (
              <p className="text-xs text-red-700" role="alert">
                {sizeError}
              </p>
            )}
          </div>

          {/* Quantity + Add to Cart */}
          <div className="flex gap-3 pt-2">
            <div className="inline-flex items-center border border-border bg-white rounded-[2px]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="px-3 py-3 text-charcoal hover:bg-cream cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="px-4 text-sm font-medium tabular-nums">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                aria-label="Increase quantity"
                className="px-3 py-3 text-charcoal hover:bg-cream cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <Button
              type="button"
              variant="primary"
              size="lg"
              disabled={product.stock === 0}
              onClick={handleAddToCart}
              className="flex-1"
            >
              {product.stock === 0 ? 'Sold Out' : 'Add to Bag'}
            </Button>
          </div>

          {/* Accordions */}
          <div className="pt-4">
            <AccordionItem title="Garment Details" defaultOpen>
              <p>{product.description}</p>
              <p className="mt-2 text-xs text-charcoal">
                Fit note: {product.fit || 'Relaxed tailored silhouette.'}
              </p>
            </AccordionItem>
            <AccordionItem title="Fabric & Care">
              <p>{product.fabric || '100% Natural Woven Fibers.'}</p>
              <p className="mt-2">{product.care || 'Dry clean or gentle cold wash.'}</p>
            </AccordionItem>
            <AccordionItem title="Shipping & Returns">
              <p>
                Complimentary courier shipping on orders over $250. Each garment arrives in a
                breathable organic cotton dust bag. Returns accepted within 30 days unworn.
              </p>
            </AccordionItem>
          </div>
        </div>
      </div>

      {/* You May Also Like */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 pt-14 border-t border-border">
          <div className="mb-8">
            <p className="text-[11px] uppercase tracking-[0.22em] text-gold-dark">
              Complementary Pieces
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-charcoal mt-1">
              You May Also Like
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
