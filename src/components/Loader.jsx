import Aperture from "./Aperture.jsx";

export default function Loader() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3">
      <Aperture size={48} openness={0.3} className="animate-pulse" />
      <p className="eyebrow">Focusing</p>
    </div>
  );
}
