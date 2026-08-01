# Frame & Focus — Vintage Camera Catalog (Capstone)

A production-ready e-commerce product catalog built with React, Vite and
Tailwind CSS. Built as a full-stack-style capstone: modular components,
client-side routing, an optimized build pipeline, and one-click configs for
three deployment platforms.

## Architecture

```
src/
  components/     Navbar, Footer, ProductCard, Aperture (signature SVG), Loader
  context/        CartContext — useReducer + localStorage persistence
  data/           products.js — mock catalog (swap for a real API later)
  pages/          Home, Catalog, ProductDetail, Cart, About, NotFound
  App.jsx         Route table (lazy-loaded per page)
  main.jsx        Entry point, BrowserRouter + CartProvider
```

- **Routing**: `react-router-dom` with a `<Routes>` table in `App.jsx`.
  Every page is `React.lazy`-loaded, so the browser only downloads the
  Home bundle on first load, and Catalog/Cart/About/ProductDetail arrive as
  separate chunks only when visited.
- **State**: cart lives in `CartContext` (reducer + Context), persisted to
  `localStorage` so a refresh doesn't lose the cart.
- **Styling**: Tailwind with a custom design-token set (`tailwind.config.js`)
  — a "darkroom" palette (charcoal, brass, cream) and a mono typeface used
  for camera-spec metadata, echoing the product itself.

## Performance / asset optimization

- **Code splitting**: route-level `lazy()` + a `manualChunks` vendor split
  in `vite.config.js`, so React/Router are cached separately from page code.
- **Minification**: Terser with `drop_console`/`drop_debugger` for production,
  plus CSS minification.
- **Compression**: `vite-plugin-compression2` pre-generates `.gz` and `.br`
  copies of the build output at build time.
- **Images**: lazy-loaded (`loading="lazy"`) below the fold, explicit
  `width`/`height` to prevent layout shift, and served from a CDN
  (Unsplash) with resize query params (`?w=800&q=80`) rather than full-res
  originals. Swap in your own optimized/AVIF-WebP assets for a real store.
- **Caching**: both `vercel.json` and `netlify.toml` set a one-year
  immutable cache header on the hashed `/assets/*` build output.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build -> dist/
npm run preview   # serve the production build locally
```

## Deploy

The repo already contains config for all three platforms below — pick one.

### Vercel
1. Push this folder to a GitHub repo.
2. In Vercel: **New Project → Import** the repo.
3. Vercel reads `vercel.json` automatically (build command `npm run build`,
   output `dist`, SPA rewrite included). Click **Deploy**.
4. Or from the CLI: `npx vercel --prod`.

### Netlify
1. Push to GitHub, then **Add new site → Import an existing project** in
   Netlify, or run `npx netlify deploy --prod` from this folder.
2. `netlify.toml` already sets the build command, publish dir, and the
   SPA redirect rule so client-side routes (e.g. `/catalog/canon-ae1-program`)
   don't 404 on refresh.

### Render
1. **New → Static Site**, point it at the repo.
2. Render will pick up `render.yaml`: build command `npm run build`,
   publish path `dist`, with the SPA rewrite already configured.

After any of the three, you'll get a public HTTPS URL
(`*.vercel.app`, `*.netlify.app`, or `*.onrender.com`) serving the built app.

## Notes

This is a demo catalog — checkout is a placeholder button, and product data
is static (`src/data/products.js`). To go further: wire `Catalog`/`ProductDetail`
to a real API or headless CMS, and replace the checkout button with a real
payment provider (Stripe Checkout is the least-code path).
