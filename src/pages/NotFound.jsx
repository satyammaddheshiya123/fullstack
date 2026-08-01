import { Link } from "react-router-dom";
import Aperture from "../components/Aperture.jsx";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-6 py-32 text-center">
      <Aperture size={64} openness={0.15} />
      <p className="eyebrow mt-6">Overexposed</p>
      <h1 className="mt-2 font-display text-4xl text-cream">This frame didn't develop.</h1>
      <p className="mt-4 text-cream/60">There's nothing at this address. The shutter never opened.</p>
      <Link to="/" className="btn-primary mt-8">
        Back to the light
      </Link>
    </section>
  );
}
