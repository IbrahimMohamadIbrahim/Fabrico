import { Link } from 'react-router-dom';
import Logo from '../common/Logo';

const CURRENT_YEAR = new Date().getFullYear();

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com/fabrico-atelier' },
  { label: 'Facebook', href: 'https://facebook.com/fabrico-atelier' },
  { label: 'TikTok', href: 'https://tiktok.com/@fabrico-atelier' },
  { label: 'Pinterest', href: 'https://pinterest.com/fabrico-atelier' },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream border-t border-border/20">
      {/* Subtle diagonal twill band */}
      <div className="h-3 bg-twill-dark border-b border-gold/20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-cream/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Logo size={46} variant="dark" showWordmark />
            <p className="text-sm text-cream/75 leading-relaxed max-w-sm">
              Woven &amp; tactile garments crafted from certified European flax, virgin wool,
              and sandwashed silk. Designed for quiet longevity.
            </p>
            <div className="flex flex-wrap gap-5 pt-2">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] uppercase tracking-[0.2em] text-cream/75 hover:text-gold transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-gold font-sans">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/80">
              <li>
                <Link to="/products?gender=women" className="hover:text-cream transition-colors">
                  Women
                </Link>
              </li>
              <li>
                <Link to="/products?gender=men" className="hover:text-cream transition-colors">
                  Men
                </Link>
              </li>
              <li>
                <Link to="/products?sort=newest" className="hover:text-cream transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-cream transition-colors">
                  All Garments
                </Link>
              </li>
            </ul>
          </div>

          {/* Maison Links */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-gold font-sans">
              Maison
            </h3>
            <ul className="space-y-2.5 text-sm text-cream/80">
              <li>
                <Link to="/about" className="hover:text-cream transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-cream transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-cream transition-colors">
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-cream transition-colors">
                  Atelier Admin
                </Link>
              </li>
            </ul>
          </div>

          {/* Atelier Info */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-gold font-sans">
              Atelier &amp; Client Care
            </h3>
            <p className="text-sm text-cream/75 leading-relaxed">
              142 Mercer Street, Suite 4B
              <br />
              New York, NY 10012
            </p>
            <p className="text-sm text-cream/75">atelier@fabrico.store</p>
            <p className="text-xs text-cream/55 pt-1">
              Mon–Fri · 09:00 – 18:00 EST
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-cream/60">
          <p>© {CURRENT_YEAR} Fabrico Maison. Frontend demonstration store.</p>
          <p>
            Editorial photography sourced under the{' '}
            <a
              href="https://unsplash.com/license"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-cream"
            >
              Unsplash License
            </a>{' '}
            — full photographer credits in <code className="text-cream/80">ATTRIBUTIONS.md</code>.
          </p>
        </div>
      </div>
    </footer>
  );
}
