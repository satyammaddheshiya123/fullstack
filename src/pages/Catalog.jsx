import { useMemo, useState } from "react";
import ProductCard from "../components/ProductCard.jsx";
import { products } from "../data/products.js";

const FORMATS = ["All", "35mm rangefinder", "35mm SLR", "TLR, 120 medium format", "Instant, folding SLR", "35mm rangefinder, pocket"];

export default function Catalog() {
  const [format, setFormat] = useState("All");

  const filtered = useMemo(
    () => (format === "All" ? products : products.filter((p) => p.format === format)),
    [format]
  );

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <p className="eyebrow">The full stock</p>
      <h1 className="mt-2 font-display text-4xl text-cream">Catalog</h1>

      <div className="mt-8 flex flex-wrap gap-2">
        {FORMATS.map((f) => (
          <button
            key={f}
            onClick={() => setFormat(f)}
            className={`rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-wide transition-colors ${
              format === f
                ? "border-brass bg-brass/10 text-brass"
                : "border-cream/20 text-cream/60 hover:border-cream/50 hover:text-cream"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-16 text-center font-mono text-sm text-cream/50">
          Nothing in that format right now &mdash; check back once the next batch is serviced.
        </p>
      )}
    </section>
  );
}
