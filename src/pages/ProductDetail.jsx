import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { getProductBySlug } from "../data/products.js";
import { useCart } from "../context/CartContext.jsx";

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  if (!product) return <Navigate to="/catalog" replace />;

  const handleAdd = () => {
    add(product.slug);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <Link to="/catalog" className="font-mono text-xs uppercase tracking-wide text-cream/50 hover:text-brass">
        &larr; Back to catalog
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-10 md:grid-cols-2">
        <div className="aspect-[4/3] overflow-hidden rounded-sm border border-cream/10 bg-black/40">
          <img
            src={product.image}
            alt={`${product.name}, a ${product.format} camera`}
            loading="eager"
            decoding="async"
            width={800}
            height={600}
            className="h-full w-full object-cover"
          />
        </div>

        <div>
          <p className="eyebrow">{product.era} &middot; {product.format}</p>
          <h1 className="mt-2 font-display text-4xl text-cream">{product.name}</h1>
          <p className="mt-4 text-cream/70">{product.blurb}</p>

          <div className="mt-8 space-y-1">
            <div className="spec-row"><span>Lens</span><span>{product.specs.lens}</span></div>
            <div className="spec-row"><span>Shutter</span><span>{product.specs.shutter}</span></div>
            <div className="spec-row"><span>Meter</span><span>{product.specs.meter}</span></div>
            <div className="spec-row"><span>Condition</span><span>{product.condition}</span></div>
          </div>

          <div className="mt-8 flex items-center gap-6">
            <span className="font-mono text-2xl text-brass">${product.price}</span>
            <button onClick={handleAdd} className="btn-primary">
              {added ? "Added to cart" : "Add to cart"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
