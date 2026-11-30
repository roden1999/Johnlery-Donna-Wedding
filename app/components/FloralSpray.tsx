/**
 * Hand-drawn style botanical corner spray (roses, buds, leaves, eucalyptus),
 * like the floral corners on a printed wedding invitation.
 * Pure SVG line art, so it stays crisp at any size and can "draw itself in".
 */

type Point = [number, number];

const f = (n: number) => n.toFixed(1);
const polar = (cx: number, cy: number, r: number, deg: number): Point => {
  const a = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
};

/** Layered rose: soft outer petals around a loose spiral heart. */
function rosePaths(cx: number, cy: number, r: number, turn = 0) {
  const petals = [0, 1, 2, 3, 4].map((i) => {
    const a = turn + i * 72;
    const p1 = polar(cx, cy, r * 0.6, a - 36);
    const c = polar(cx, cy, r * 1.28, a);
    const p2 = polar(cx, cy, r * 0.6, a + 36);
    return `M${f(p1[0])} ${f(p1[1])} Q${f(c[0])} ${f(c[1])} ${f(p2[0])} ${f(p2[1])}`;
  });
  const inner = [0, 1, 2].map((i) => {
    const a = turn + 30 + i * 120;
    const p1 = polar(cx, cy, r * 0.3, a - 50);
    const c = polar(cx, cy, r * 0.78, a);
    const p2 = polar(cx, cy, r * 0.3, a + 50);
    return `M${f(p1[0])} ${f(p1[1])} Q${f(c[0])} ${f(c[1])} ${f(p2[0])} ${f(p2[1])}`;
  });
  const s = r * 0.12;
  const spiral = `M${f(cx - s)} ${f(cy)} a${f(s)} ${f(s)} 0 1 1 ${f(s * 2)} 0 a${f(s * 2)} ${f(s * 1.8)} 0 1 1 ${f(-s * 3.6)} ${f(s * 0.4)} a${f(s * 3)} ${f(s * 2.8)} 0 1 1 ${f(s * 5.4)} ${f(-s * 0.6)}`;
  return { petals, inner, spiral, body: `M${f(cx)} ${f(cy)} m${f(-r * 0.95)} 0 a${f(r * 0.95)} ${f(r * 0.9)} 0 1 0 ${f(r * 1.9)} 0 a${f(r * 0.95)} ${f(r * 0.9)} 0 1 0 ${f(-r * 1.9)} 0` };
}

/** Almond leaf from base to tip, with a centre vein. */
function leafPath(base: Point, tip: Point, width = 0.32) {
  const [bx, by] = base;
  const [tx, ty] = tip;
  const mx = (bx + tx) / 2;
  const my = (by + ty) / 2;
  const dx = tx - bx;
  const dy = ty - by;
  const nx = -dy * width;
  const ny = dx * width;
  return {
    blade: `M${f(bx)} ${f(by)} Q${f(mx + nx)} ${f(my + ny)} ${f(tx)} ${f(ty)} Q${f(mx - nx)} ${f(my - ny)} ${f(bx)} ${f(by)} Z`,
    vein: `M${f(bx)} ${f(by)} Q${f(mx + nx * 0.18)} ${f(my + ny * 0.18)} ${f(tx)} ${f(ty)}`,
  };
}

const STEMS = [
  "M-10 -10 C60 60 92 170 150 252 S226 380 250 452",
  "M-10 40 C38 92 52 152 42 232",
  "M24 -10 C104 26 170 52 236 64",
  "M150 252 C182 238 214 214 236 182",
];

const LEAVES: [Point, Point, number?][] = [
  [[108, 186], [168, 168]],
  [[122, 214], [86, 262]],
  [[188, 318], [246, 306]],
  [[204, 352], [168, 398]],
  [[38, 150], [2, 184], 0.28],
  [[112, 58], [162, 34]],
  [[30, 124], [-2, 152], 0.28],
  [[224, 196], [262, 168], 0.26],
  [[236, 420], [282, 404], 0.26],
];

const EUCALYPTUS: [number, number, number][] = [
  [78, 24, 9],
  [118, 38, 10],
  [158, 50, 9],
  [198, 60, 8],
  [232, 64, 6],
];

const BABY_BREATH: Point[] = [
  [236, 182], [246, 172], [228, 172], [240, 190],
  [196, 140], [204, 132], [188, 134],
  [262, 438], [270, 430], [254, 446],
];

const BIG_ROSE = rosePaths(80, 94, 46, -12);
const SMALL_ROSE = rosePaths(162, 262, 31, 20);

export default function FloralSpray({
  corner,
  tone = "light",
}: {
  corner: "tl" | "tr" | "bl" | "br";
  tone?: "light" | "dark";
}) {
  const leaves = LEAVES.map(([b, t, w]) => leafPath(b, t, w));
  return (
    <svg className={`floral floral--${corner} floral--${tone}`} viewBox="0 0 320 460" aria-hidden="true" focusable="false">
      <g className="floral-sway">
        {STEMS.map((d) => <path key={d} className="fl-line fl-stem" d={d} pathLength={1} />)}

        {leaves.map(({ blade, vein }) => (
          <g key={blade}>
            <path className="fl-fill" d={blade} />
            <path className="fl-line" d={blade} pathLength={1} />
            <path className="fl-line fl-fine" d={vein} pathLength={1} />
          </g>
        ))}

        {EUCALYPTUS.map(([x, y, r]) => (
          <g key={`${x}-${y}`}>
            <circle className="fl-fill" cx={x} cy={y + r * 0.6} r={r} />
            <circle className="fl-line" cx={x} cy={y + r * 0.6} r={r} pathLength={1} />
          </g>
        ))}

        {[BIG_ROSE, SMALL_ROSE].map((rose, i) => (
          <g key={i}>
            <path className="fl-fill fl-bloom" d={rose.body} />
            {rose.petals.map((d) => <path key={d} className="fl-line" d={d} pathLength={1} />)}
            {rose.inner.map((d) => <path key={d} className="fl-line" d={d} pathLength={1} />)}
            <path className="fl-line" d={rose.spiral} pathLength={1} />
          </g>
        ))}

        {/* Closed bud with sepals */}
        <path className="fl-fill fl-bloom" d="M42 232 C30 214 34 196 46 188 C58 198 58 216 42 232 Z" />
        <path className="fl-line" d="M42 232 C30 214 34 196 46 188 C58 198 58 216 42 232 Z" pathLength={1} />
        <path className="fl-line fl-fine" d="M42 232 C36 222 34 214 38 206 M42 232 C48 224 52 216 50 208" pathLength={1} />

        {BABY_BREATH.map(([x, y]) => <circle key={`${x}-${y}`} className="fl-dot" cx={x} cy={y} r={2.2} />)}
      </g>
    </svg>
  );
}
