import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { WovenDivider } from '../components/common/WovenGrid';
import Button from '../components/common/Button';

const PILLARS = [
  {
    title: '01 · Traceable Mills',
    text: 'We partner exclusively with family-owned weavers in Biella, Normandy, Kyoto, and the Scottish Borders who share our commitment to water stewardship and fair craft.',
  },
  {
    title: '02 · Tactile Longevity',
    text: 'Rather than chasing weekly micro-trends, we refine a focused wardrobe of silhouettes engineered to drape better in year five than on day one.',
  },
  {
    title: '03 · Honest Construction',
    text: 'Horn and corozo nut buttons, French-bound interior seams, and unbleached cotton pocketing ensure every unseen detail honors the outer cloth.',
  },
];

export default function About() {
  useDocumentTitle('About Us', 'From raw fiber to finished garment — the story of Fabrico.');

  return (
    <div>
      {/* Editorial Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        <div className="max-w-3xl space-y-5">
          <p className="text-[11px] uppercase tracking-[0.26em] text-gold-dark">
            The Maison Story
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-charcoal leading-tight">
            Named for fabric. Built from the thread outward.
          </h1>
          <p className="text-base sm:text-lg text-grey leading-relaxed">
            Fabrico was founded on a quiet conviction: that the character of a garment lives
            first in its weave. Before a pattern is drafted, we spend months testing yarn twist,
            drape weight, and natural dye baths.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-7 aspect-[16/10] border border-border bg-white p-2 rounded-[2px]">
            <img
              src="/images/editorial-2.jpg"
              alt="Natural linen and wool fabric bolts inside the Fabrico studio"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:col-span-5 aspect-[4/5] md:aspect-auto border border-border bg-white p-2 rounded-[2px]">
            <img
              src="/images/editorial-3.jpg"
              alt="Tailor inspecting garment construction"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <WovenDivider />
      </div>

      {/* Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PILLARS.map((p) => (
            <div key={p.title} className="bg-white border border-border p-8 rounded-[2px] space-y-3">
              <h2 className="font-serif text-2xl text-charcoal">{p.title}</h2>
              <p className="text-sm text-grey leading-relaxed">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-20 text-center">
        <div className="bg-white border-stitch p-10 rounded-[2px] space-y-5">
          <h2 className="font-serif text-3xl text-charcoal">Experience the Weave</h2>
          <p className="text-sm text-grey max-w-md mx-auto">
            Explore our current womenswear and menswear collections or visit our SoHo atelier.
          </p>
          <div className="flex justify-center gap-4">
            <Button to="/products" variant="primary">
              Explore Collections
            </Button>
            <Button to="/contact" variant="secondary">
              Visit Atelier
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
