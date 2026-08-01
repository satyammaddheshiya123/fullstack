import Aperture from "../components/Aperture.jsx";

const steps = [
  { title: "Strip down", text: "Every body is opened, light seals removed, old grease cleared from the helicoid." },
  { title: "Clean & lubricate", text: "Shutter curtains and blades cleaned, correct-weight lubricant applied to moving parts only." },
  { title: "Re-seal", text: "New foam light seals and mirror bumpers cut to spec for the exact body." },
  { title: "Test roll", text: "A full roll is shot and developed before the camera is listed \u2014 not just a dry-fire check." },
];

export default function About() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <Aperture size={56} openness={0.4} />
      <h1 className="mt-6 font-display text-4xl text-cream">How we restore them</h1>
      <p className="mt-4 text-cream/70">
        Frame &amp; Focus started as a repair bench for a personal collection.
        Four steps, the same for every camera, whether it's a $80 point-and-shoot
        or a folding medium format body worth ten times that.
      </p>

      <div className="mt-10 space-y-6">
        {steps.map((s, i) => (
          <div key={s.title} className="flex gap-5 border-t border-cream/10 pt-6 first:border-t-0 first:pt-0">
            <span className="font-mono text-sm text-brass/70">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3 className="font-display text-xl text-cream">{s.title}</h3>
              <p className="mt-1 text-cream/60">{s.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
