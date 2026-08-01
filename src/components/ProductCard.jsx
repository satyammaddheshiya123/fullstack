import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <Link
      to={`/catalog/${product.slug}`}
      className="group block overflow-hidden rounded-sm border border-cream/10 bg-darkroom2 transition-colors hover:border-brass/60"
    >
      <div className="aspect-[4/3] overflow-hidden bg-black/40">
        <img
          src={product.image}
          alt={`${product.name}, a ${product.format} camera`}
          loading="lazy"
          decoding="async"
          width={800}
          height={600}
          className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <p className="eyebrow">{product.era} &middot; {product.format}</p>
        <h3 className="mt-1 font-display text-xl text-cream">{product.name}</h3>
        <p className="mt-3 font-mono text-sm text-brass">${product.price}</p>
      </div>
    </Link>
  );
}
