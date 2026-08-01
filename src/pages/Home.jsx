import { Link } from "react-router-dom";
import Aperture from "../components/Aperture.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { products } from "../data/products.js";

export default function Home() {
  const featured = products.slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden border-b border-cream/10 px-6 py-24 sm:py-32">
        <div className="pointer-events-none absolute -right-24 -top-24 opacity-20">
          <Aperture size={420} openness={0.45} />
        </div>
        <div className="relative mx-auto max-w-3xl">
          <p className="eyebrow animate-iris">Restored &middot; Tested &middot; Ready to load</p>
          <h1 className="mt-4 font-display text-5xl italic leading-[1.05] text-cream sm:text-7xl animate-iris">
            Every frame
            <br />
            has a story.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-cream/70">
            Six decades of mechanical cameras, each one stripped down, cleaned,
            re-sealed and shot on a fresh roll before it ever reaches you.
            No batteries required for most. No guessing for any of them.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/catalog" className="btn-primary">
              Browse the catalog
            </Link>
            <Link to="/about" className="btn-ghost">
              How we restore them
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="eyebrow">Currently in stock</p>
            <h2 className="mt-2 font-display text-3xl text-cream">Recently serviced</h2>
          </div>
          <Link to="/catalog" className="hidden font-mono text-xs uppercase tracking-wider text-brass hover:text-brassLight sm:block">
            View all &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
