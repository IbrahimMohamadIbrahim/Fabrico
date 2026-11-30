import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Filters from '../components/product/Filters';
import ProductGrid from '../components/product/ProductGrid';
import Drawer from '../components/common/Drawer';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

export default function Products() {
  useDocumentTitle('Collections', 'Browse Fabrico menswear and womenswear.');
  const { products } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filters = useMemo(
    () => ({
      gender: searchParams.get('gender') || '',
      category: searchParams.get('category') || '',
      size: searchParams.get('size') || '',
      color: searchParams.get('color') || '',
      maxPrice: searchParams.get('maxPrice') || '',
      sort: searchParams.get('sort') || 'newest',
      search: searchParams.get('search') || '',
    }),
    [searchParams]
  );

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    setSearchParams(next, { replace: true });
  };

  const clearAll = () => {
    setSearchParams({}, { replace: true });
  };

  const hasActiveFilters = Boolean(
    filters.gender ||
      filters.category ||
      filters.size ||
      filters.color ||
      filters.maxPrice ||
      filters.search
  );

  const filteredProducts = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    const maxP = filters.maxPrice ? Number(filters.maxPrice) : Infinity;

    const list = products.filter((p) => {
      if (filters.gender && p.gender !== filters.gender) return false;
      if (filters.category && p.category !== filters.category) return false;
      if (filters.size && !p.sizes?.includes(filters.size)) return false;
      if (
        filters.color &&
        !p.colors?.some((c) => c.name.toLowerCase() === filters.color.toLowerCase())
      ) {
        return false;
      }
      if (p.price > maxP) return false;
      if (q) {
        const hay = `${p.name} ${p.category} ${p.description} ${p.fabric || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (filters.sort === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (filters.sort === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return [...list].sort((a, b) =>
      String(b.createdAt || '').localeCompare(String(a.createdAt || ''))
    );
  }, [products, filters]);

  const headingTitle =
    filters.gender === 'women'
      ? "Women's Collection"
      : filters.gender === 'men'
      ? "Men's Collection"
      : 'All Garments';

  const activeChips = [
    filters.gender && { key: 'gender', label: filters.gender },
    filters.category && { key: 'category', label: filters.category },
    filters.size && { key: 'size', label: `Size ${filters.size}` },
    filters.color && { key: 'color', label: filters.color },
    filters.maxPrice && { key: 'maxPrice', label: `Under $${filters.maxPrice}` },
    filters.search && { key: 'search', label: `“${filters.search}”` },
  ].filter(Boolean);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
      {/* Page Header */}
      <div className="pb-8 border-b border-border flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-gold-dark">
            Fabrico Archive
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-charcoal mt-1">
            {headingTitle}
          </h1>
          <p className="text-sm text-grey mt-2">
            Showing {filteredProducts.length} of {products.length} garments
          </p>
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="search"
            value={filters.search}
            onChange={(e) => updateParam('search', e.target.value)}
            placeholder="Search by fabric or style…"
            aria-label="Search products"
            className="w-full sm:w-56 bg-white border border-border px-3.5 py-2 text-sm text-charcoal rounded-[2px] focus:outline-none focus:border-charcoal"
          />

          <select
            value={filters.sort}
            onChange={(e) => updateParam('sort', e.target.value)}
            aria-label="Sort products"
            className="bg-white border border-border px-3.5 py-2 text-xs uppercase tracking-[0.14em] text-charcoal rounded-[2px] focus:outline-none focus:border-charcoal cursor-pointer"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                Sort: {opt.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2 bg-white border border-charcoal text-[11px] uppercase tracking-[0.18em] text-charcoal rounded-[2px] cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filters
          </button>
        </div>
      </div>

      {/* Active Filter Chips */}
      {activeChips.length > 0 && (
        <div className="pt-5 flex flex-wrap items-center gap-2">
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={() => updateParam(chip.key, '')}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-border text-[11px] uppercase tracking-[0.14em] text-charcoal hover:border-charcoal rounded-[2px] cursor-pointer"
            >
              <span>{chip.label}</span>
              <X className="w-3 h-3 text-grey" />
            </button>
          ))}
          <button
            type="button"
            onClick={clearAll}
            className="text-[11px] uppercase tracking-[0.16em] text-gold-dark hover:text-charcoal ml-2 cursor-pointer"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Main Content: Sidebar + Grid */}
      <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-28 bg-white border border-border p-6 rounded-[2px]">
            <Filters
              filters={filters}
              onChange={updateParam}
              onClear={clearAll}
              hasActiveFilters={hasActiveFilters}
            />
          </div>
        </aside>

        <div className="lg:col-span-9">
          <ProductGrid products={filteredProducts} onClearFilters={clearAll} />
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <Drawer
        isOpen={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        title="Filter Garments"
        side="left"
      >
        <Filters
          filters={filters}
          onChange={updateParam}
          onClear={() => {
            clearAll();
            setMobileFiltersOpen(false);
          }}
          hasActiveFilters={hasActiveFilters}
        />
      </Drawer>
    </div>
  );
}
