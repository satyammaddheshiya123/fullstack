// Signature element: a camera aperture diaphragm rendered as SVG blades.
// `openness` (0-1) controls how wide the iris is drawn, so the same
// component works as a static divider, a hover-reveal, or a loading spinner.
export default function Aperture({ size = 40, blades = 6, openness = 0.35, className = "" }) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 2;
  const inner = r * openness;

  const bladeShapes = Array.from({ length: blades }).map((_, i) => {
    const angle = (i / blades) * Math.PI * 2;
    const nextAngle = ((i + 1) / blades) * Math.PI * 2;
    const x1 = cx + r * Math.cos(angle);
    const y1 = cy + r * Math.sin(angle);
    const x2 = cx + r * Math.cos(nextAngle);
    const y2 = cy + r * Math.sin(nextAngle);
    const xi = cx + inner * Math.cos((angle + nextAngle) / 2);
    const yi = cy + inner * Math.sin((angle + nextAngle) / 2);
    return `M ${cx},${cy} L ${x1.toFixed(2)},${y1.toFixed(2)} L ${xi.toFixed(2)},${yi.toFixed(2)} L ${x2.toFixed(2)},${y2.toFixed(2)} Z`;
  });

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      aria-hidden="true"
    >
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#C9A227" strokeWidth="1" opacity="0.4" />
      {bladeShapes.map((d, i) => (
        <path key={i} d={d} fill="#C9A227" opacity="0.85" />
      ))}
    </svg>
  );
}
