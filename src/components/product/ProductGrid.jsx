import ProductCard from './ProductCard';
import Button from '../common/Button';

export default function ProductGrid({ products, onClearFilters }) {
  if (!products.length) {
    return (
      <div className="py-20 px-6 text-center bg-twill border-stitch rounded-[2px]">
        <p className="font-serif text-2xl text-charcoal">No garments match your selection</p>
        <p className="mt-2 text-sm text-grey max-w-md mx-auto">
          Try widening your price range, clearing a color or size filter, or searching another textile.
        </p>
        {onClearFilters && (
          <Button variant="secondary" className="mt-6" onClick={onClearFilters}>
            Clear All Filters
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
