/** A silver wax seal stamped with the J & D monogram (pure SVG, no image needed). */

// Organic, slightly uneven wax edge.
const EDGE = Array.from({ length: 96 }, (_, i) => {
  const t = (i / 96) * Math.PI * 2;
  const r = 90 + 4.2 * Math.sin(t * 7 + 0.6) + 2.4 * Math.sin(t * 13 + 1.9) + 1.4 * Math.sin(t * 23);
  return `${(100 + r * Math.cos(t)).toFixed(1)} ${(100 + r * Math.sin(t)).toFixed(1)}`;
});
const EDGE_D = `M${EDGE.join(" L")} Z`;

export default function WaxSeal() {
  return (
    <svg className="wax-seal-art" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="wax-face" cx="38%" cy="32%" r="78%">
          <stop offset="0" stopColor="#fbfcfe" />
          <stop offset="0.32" stopColor="#dce2ec" />
          <stop offset="0.68" stopColor="#a5b0c3" />
          <stop offset="1" stopColor="#6c788f" />
        </radialGradient>
        <radialGradient id="wax-well" cx="60%" cy="65%" r="75%">
          <stop offset="0" stopColor="#eef1f6" />
          <stop offset="0.55" stopColor="#bcc5d4" />
          <stop offset="1" stopColor="#8995ab" />
        </radialGradient>
      </defs>
      <path d={EDGE_D} fill="url(#wax-face)" />
      <path d={EDGE_D} fill="none" stroke="rgba(60, 72, 96, .35)" strokeWidth="1.2" />
      <circle cx="100" cy="100" r="64" fill="url(#wax-well)" />
      <circle cx="100" cy="100" r="64" fill="none" stroke="rgba(255, 255, 255, .7)" strokeWidth="1.6" transform="translate(-1 -1)" />
      <circle cx="100" cy="100" r="64" fill="none" stroke="rgba(52, 63, 86, .45)" strokeWidth="1.6" transform="translate(1.2 1.2)" />
      <circle cx="100" cy="100" r="55" fill="none" stroke="rgba(70, 82, 106, .35)" strokeWidth=".9" />
      {/* Embossed monogram: highlight, shadow, then face */}
      {[
        ["rgba(255,255,255,.85)", -1.2],
        ["rgba(40,50,72,.55)", 1.4],
        ["#7e8aa2", 0],
      ].map(([fill, d]) => (
        <text key={String(d)} x={100 + Number(d)} y={100 + Number(d)} textAnchor="middle" dominantBaseline="central" className="wax-seal-mono" fill={String(fill)}>
          J<tspan className="wax-seal-amp" dx="-2">&amp;</tspan><tspan dx="-2">D</tspan>
        </text>
      ))}
    </svg>
  );
}
