import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import Logo from '../common/Logo';
import { useCart } from '../../hooks/useCart';

const NAV_LINKS = [
  { label: 'Women', to: '/products?gender=women' },
  { label: 'Men', to: '/products?gender=men' },
  { label: 'New In', to: '/products?sort=newest' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Header() {
  const { itemCount, openDrawer } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    navigate(trimmed ? `/products?search=${encodeURIComponent(trimmed)}` : '/products');
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="p-2 -ml-2 text-charcoal hover:text-gold-dark transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>

        {/* Brand Seal + Desktop Wordmark */}
        <Link to="/" aria-label="Fabrico home" className="shrink-0 flex items-center">
          <span className="hidden sm:inline-flex">
            <Logo size={38} variant="light" showWordmark />
          </span>
          <span className="inline-flex sm:hidden">
            <Logo size={34} variant="light" showWordmark={false} />
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className="link-thread text-[11px] uppercase tracking-[0.22em] text-charcoal font-medium py-1"
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions: Search + Bag */}
        <div className="flex items-center gap-3 sm:gap-5">
          {searchOpen ? (
            <form onSubmit={handleSearchSubmit} className="hidden sm:flex items-center">
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search linen, wool…"
                autoFocus
                aria-label="Search garments"
                className="w-44 md:w-56 bg-white border border-border px-3 py-1.5 text-xs text-charcoal rounded-[2px] focus:outline-none focus:border-charcoal"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-1.5 text-grey hover:text-charcoal cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search garments"
              className="p-1.5 text-charcoal hover:text-gold-dark transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            </button>
          )}

          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open shopping bag, ${itemCount} items`}
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-charcoal hover:text-gold-dark transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            <span className="hidden sm:inline">Bag</span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-[10px] bg-charcoal text-cream rounded-[2px] tabular-nums">
              {itemCount}
            </span>
          </button>
        </div>
      </div>
      </header>

      {/* Mobile Navigation Drawer (rendered outside <header> so backdrop-blur doesn't trap fixed positioning) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-charcoal/45 backdrop-blur-[1px]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-80 max-w-[86vw] h-full bg-cream border-r border-border flex flex-col p-6 overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between pb-5 border-b border-border">
              <Logo size={34} showWordmark />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-1.5 text-grey hover:text-charcoal cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSearchSubmit} className="mt-5 flex gap-2">
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search garments…"
                aria-label="Search garments"
                className="flex-1 bg-white border border-border px-3 py-2 text-sm text-charcoal rounded-[2px]"
              />
              <button
                type="submit"
                className="px-3 py-2 bg-charcoal text-cream text-[11px] uppercase tracking-[0.16em] rounded-[2px]"
              >
                Go
              </button>
            </form>

            <nav className="mt-8 flex flex-col gap-5" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm uppercase tracking-[0.22em] text-charcoal hover:text-gold-dark transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <div className="thread-divider my-2" />
              <Link
                to="/products"
                onClick={() => setMobileOpen(false)}
                className="text-xs uppercase tracking-[0.2em] text-grey hover:text-charcoal"
              >
                All Collections
              </Link>
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="text-xs uppercase tracking-[0.2em] text-grey hover:text-charcoal"
              >
                Atelier Admin
              </Link>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
