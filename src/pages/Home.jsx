import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import Button from '../components/common/Button';
import { WovenHeroGrid, WovenDivider } from '../components/common/WovenGrid';
import ProductCard from '../components/product/ProductCard';
import { useProducts } from '../hooks/useProducts';
import { useReveal } from '../hooks/useReveal';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { isValidEmail } from '../utils/validators';

const FEATURED_COLLECTIONS = [
  {
    title: 'Women',
    subtitle: 'Draped wool, washed linen & silk',
    to: '/products?gender=women',
    image: '/images/women-coats-1.jpg',
  },
  {
    title: 'Men',
    subtitle: 'Unstructured tailoring & knitwear',
    to: '/products?gender=men',
    image: '/images/men-outerwear-1.jpg',
  },
  {
    title: 'New Season',
    subtitle: 'Autumn / Winter woven arrivals',
    to: '/products?sort=newest',
    image: '/images/hero-2.jpg',
  },
  {
    title: 'Essentials',
    subtitle: 'Enduring studio silhouettes',
    to: '/products?category=Knitwear',
    image: '/images/women-knitwear-1.jpg',
  },
];

const BRAND_VALUES = [
  {
    title: 'Natural Fibers',
    body: 'Certified European flax, extrafine merino, and sandwashed mulberry silk.',
  },
  {
    title: 'Tailored Fit',
    body: 'Patterned for unhurried movement and architectural drape.',
  },
  {
    title: 'Woven Integrity',
    body: 'High-twist yarns and felled seams built to soften over decades.',
  },
  {
    title: 'Small-Batch Craft',
    body: 'Produced in limited runs with partner mills in Italy, Scotland, and Japan.',
  },
];

export default function Home() {
  useDocumentTitle('Woven & Tactile Fashion', 'Fabrico — Editorial luxury menswear and womenswear.');
  const { products } = useProducts();
  const latestArrivals = products.filter((p) => p.isNew).slice(0, 6);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState('idle');
  const [newsletterError, setNewsletterError] = useState('');

  const collectionsReveal = useReveal();
  const arrivalsReveal = useReveal();
  const editorialReveal = useReveal();

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!isValidEmail(newsletterEmail)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterStatus('subscribed');
    setNewsletterEmail('');
  };

  return (
    <div>
      {/* HERO SECTION WITH WOVEN GRID ARTWORK */}
      <section className="relative overflow-hidden border-b border-border bg-linen-grain">
        {/* Background Woven Grid Motif */}
        <div className="pointer-events-none absolute -right-16 -top-12 w-[560px] sm:w-[760px] lg:w-[900px] opacity-85">
          <WovenHeroGrid className="w-full h-auto" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6 bg-cream/85 backdrop-blur-[2px] p-6 sm:p-8 lg:p-0 lg:bg-transparent">
              <p className="text-[11px] uppercase tracking-[0.28em] text-gold-dark font-medium">
                Autumn / Winter Collection
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal leading-[1.08] tracking-tight">
                Woven with intention. Tailored for quiet longevity.
              </h1>
              <p className="text-base sm:text-lg text-grey leading-relaxed max-w-xl">
                Fabrico begins at the loom—pairing raw Belgian flax, virgin wool, and brushed
                cashmere with calm, architectural silhouettes for women and men.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button
                  to="/products?gender=women"
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-52"
                >
                  Shop Women
                </Button>
                <Button
                  to="/products?gender=men"
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-52"
                >
                  Shop Men
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/5] max-w-lg mx-auto lg:ml-auto border border-border bg-white p-2.5 rounded-[2px] shadow-sm">
                <div className="w-full h-full overflow-hidden">
                  <img
                    src="/images/hero-1.jpg"
                    alt="Model in neutral tailored coat from Fabrico Autumn Winter collection"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -left-4 hidden sm:block bg-cream border-stitch px-4 py-2.5">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-grey">
                    Signature Textile
                  </p>
                  <p className="font-serif text-sm text-charcoal">
                    Double-Faced Virgin Wool
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED COLLECTIONS */}
      <section
        ref={collectionsReveal.ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-22 reveal-up ${
          collectionsReveal.visible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-gold-dark">
              Curated Edits
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal mt-1">
              Featured Collections
            </h2>
          </div>
          <Link
            to="/products"
            className="link-thread text-[11px] uppercase tracking-[0.22em] text-charcoal inline-flex items-center gap-2 self-start sm:self-auto"
          >
            View All Garments <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_COLLECTIONS.map((col) => (
            <Link
              key={col.title}
              to={col.to}
              className="group relative aspect-[3/4] overflow-hidden border border-border bg-white rounded-[2px]"
            >
              <img
                src={col.image}
                alt={col.title}
                loading="lazy"
                className="w-full h-full object-cover fabric-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/15 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-cream">
                <h3 className="font-serif text-2xl">{col.title}</h3>
                <p className="text-xs text-cream/80 mt-1">{col.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <WovenDivider />
      </div>

      {/* LATEST ARRIVALS */}
      <section
        ref={arrivalsReveal.ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-22 reveal-up ${
          arrivalsReveal.visible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-gold-dark">
              Just Woven
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal mt-1">
              Latest Arrivals
            </h2>
          </div>
          <Link
            to="/products?sort=newest"
            className="link-thread text-[11px] uppercase tracking-[0.22em] text-charcoal inline-flex items-center gap-2 self-start sm:self-auto"
          >
            Shop New In <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
          {latestArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* BRAND VALUES STRIP */}
      <section className="bg-white border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {BRAND_VALUES.map((val, idx) => (
              <div key={val.title} className="space-y-2 border-l border-gold/40 pl-5">
                <span className="text-[10px] uppercase tracking-[0.22em] text-gold-dark">
                  0{idx + 1}
                </span>
                <h3 className="font-serif text-lg text-charcoal">{val.title}</h3>
                <p className="text-sm text-grey leading-relaxed">{val.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDITORIAL BANNER */}
      <section
        ref={editorialReveal.ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-22 reveal-up ${
          editorialReveal.visible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-border p-6 sm:p-10 rounded-[2px]">
          <div className="lg:col-span-6 aspect-[4/3] overflow-hidden border border-border">
            <img
              src="/images/editorial-1.jpg"
              alt="Tailoring atelier and natural textile bolts"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 lg:pl-6 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.24em] text-gold-dark">
              The Atelier Philosophy
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-charcoal leading-tight">
              From Raw Fiber to Finished Form
            </h2>
            <p className="text-sm sm:text-base text-grey leading-relaxed">
              Every Fabrico garment begins with the character of its cloth—high-twist wool that
              resists creasing, Belgian linen washed in soft river water, and seams finished with
              French binding.
            </p>
            <Button to="/about" variant="secondary">
              Read Our Story
            </Button>
          </div>
        </div>
      </section>

      {/* NEWSLETTER SIGNUP */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-20">
        <div className="bg-white border-stitch-gold p-8 sm:p-12 text-center rounded-[2px]">
          <p className="text-[11px] uppercase tracking-[0.24em] text-gold-dark">
            Private Dispatch
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl text-charcoal mt-2">
            Notes from the Atelier
          </h2>
          <p className="text-sm text-grey mt-2 max-w-md mx-auto">
            Receive seasonal lookbooks, textile essays, and early access to small-batch releases.
          </p>

          {newsletterStatus === 'subscribed' ? (
            <div className="mt-6 inline-flex items-center gap-2 px-5 py-3 bg-cream border border-gold/40 text-sm text-charcoal">
              <Check className="w-4 h-4 text-gold-dark" />
              Thank you — you are on the Fabrico private dispatch list.
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              noValidate
            >
              <div className="flex-1 text-left">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address"
                  className="w-full bg-cream border border-border px-4 py-3 text-sm text-charcoal rounded-[2px] focus:outline-none focus:border-charcoal"
                />
                {newsletterError && (
                  <p className="text-xs text-red-700 mt-1" role="alert">
                    {newsletterError}
                  </p>
                )}
              </div>
              <Button type="submit" variant="primary" size="md">
                Subscribe
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
