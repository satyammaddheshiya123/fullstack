import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { getProductBySlug } from "../data/products.js";

export default function Cart() {
  const { items, setQty, remove, clear } = useCart();

  const rows = items
    .map((i) => ({ ...i, product: getProductBySlug(i.slug) }))
    .filter((i) => i.product);

  const total = rows.reduce((sum, r) => sum + r.product.price * r.qty, 0);

  if (rows.length === 0) {
    return (
      <section className="mx-auto max-w-2xl px-6 py-24 text-center">
        <p className="eyebrow">Empty frame</p>
        <h1 className="mt-2 font-display text-3xl text-cream">Your cart has nothing loaded.</h1>
        <p className="mt-4 text-cream/60">Find something worth shooting with.</p>
        <Link to="/catalog" className="btn-primary mt-8 inline-flex">
          Browse the catalog
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-display text-4xl text-cream">Your cart</h1>

      <div className="mt-8 divide-y divide-cream/10 border-y border-cream/10">
        {rows.map(({ product, qty }) => (
          <div key={product.slug} className="flex items-center gap-4 py-5">
            <img
              src={product.image}
              alt=""
              loading="lazy"
              width={96}
              height={72}
              className="h-[72px] w-24 flex-shrink-0 rounded-sm object-cover"
            />
            <div className="flex-1">
              <Link to={`/catalog/${product.slug}`} className="font-display text-lg text-cream hover:text-brass">
                {product.name}
              </Link>
              <p className="font-mono text-xs text-cream/50">${product.price} each</p>
            </div>
            <input
              type="number"
              min={1}
              value={qty}
              onChange={(e) => setQty(product.slug, Number(e.target.value))}
              className="w-16 rounded-sm border border-cream/20 bg-transparent px-2 py-1 text-center font-mono text-sm text-cream"
              aria-label={`Quantity for ${product.name}`}
            />
            <span className="w-20 text-right font-mono text-sm text-brass">
              ${(product.price * qty).toFixed(0)}
            </span>
            <button
              onClick={() => remove(product.slug)}
              className="font-mono text-xs text-cream/40 hover:text-safety"
              aria-label={`Remove ${product.name} from cart`}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <button onClick={clear} className="font-mono text-xs uppercase tracking-wide text-cream/40 hover:text-safety">
          Clear cart
        </button>
        <div className="text-right">
          <p className="eyebrow">Total</p>
          <p className="font-display text-3xl text-cream">${total.toFixed(0)}</p>
        </div>
      </div>

      <button className="btn-primary mt-8 w-full sm:w-auto">Checkout (demo)</button>
    </section>
  );
}
