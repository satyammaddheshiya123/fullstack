import { NavLink } from "react-router-dom";
import Aperture from "./Aperture.jsx";
import { useCart } from "../context/CartContext.jsx";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/catalog", label: "Catalog" },
  { to: "/about", label: "About" },
];

export default function Navbar() {
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-cream/10 bg-darkroom/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <NavLink to="/" className="flex items-center gap-2">
          <Aperture size={28} />
          <span className="font-display text-lg italic text-cream">Frame &amp; Focus</span>
        </NavLink>

        <div className="hidden items-center gap-8 sm:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `font-mono text-xs uppercase tracking-wider transition-colors ${
                  isActive ? "text-brass" : "text-cream/70 hover:text-cream"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <NavLink
          to="/cart"
          className={({ isActive }) =>
            `relative rounded-sm border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
              isActive
                ? "border-brass text-brass"
                : "border-cream/25 text-cream/80 hover:border-brass hover:text-brass"
            }`
          }
        >
          Cart
          {count > 0 && (
            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-safety text-[10px] font-semibold text-cream">
              {count}
            </span>
          )}
        </NavLink>
      </nav>
    </header>
  );
}
