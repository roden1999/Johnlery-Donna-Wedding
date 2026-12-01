/**
 * Dress code for the principal sponsors: each allowed colour shown as a
 * Ninong polo and a Ninang dress on hangers, inside an arched card.
 * Pure SVG, so it stays crisp and matches the invitation's style.
 */

type Tone = { name: string; id: string; stops: [string, number][]; detail: string };

const TONES: Tone[] = [
  { name: "Navy Blue", id: "navy", stops: [["#34508f", 0], ["#1b2e5a", 0.5], ["#0f1c3a", 1]], detail: "rgba(255, 255, 255, .32)" },
  { name: "Silver", id: "silver", stops: [["#f4f6f9", 0], ["#c4cbd7", 0.38], ["#e9ecf1", 0.55], ["#9ea7b6", 1]], detail: "rgba(40, 52, 74, .35)" },
  { name: "Gray", id: "gray", stops: [["#a3a8b0", 0], ["#767b84", 0.5], ["#555a63", 1]], detail: "rgba(255, 255, 255, .28)" },
];

const HANGER = "M50 4 q-6 0 -6 6 q0 4 4 6 L50 18 L22 26 L78 26 L50 18";

function Polo({ tone }: { tone: Tone }) {
  return (
    <svg className="dress-garment" viewBox="0 0 100 132" aria-hidden="true" focusable="false">
      <path className="dress-hanger" d={HANGER} />
      <path fill={`url(#dress-${tone.id})`} d="M30 26 L50 31 L70 26 L92 38 L100 100 L88 102 L82 56 L80 124 L20 124 L18 56 L12 102 L0 100 L8 38 Z" />
      <g fill="none" stroke={tone.detail} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M40 26 L50 40 L60 26" />
        <path d="M50 40 L50 122" />
        <path d="M18 56 L12 100 M82 56 L88 100" />
      </g>
      <g fill={tone.detail}>
        {[52, 66, 80, 94, 108].map((y) => <circle key={y} cx="53.5" cy={y} r="1.3" />)}
      </g>
    </svg>
  );
}

function Dress({ tone }: { tone: Tone }) {
  return (
    <svg className="dress-garment" viewBox="0 0 100 132" aria-hidden="true" focusable="false">
      <path className="dress-hanger" d={HANGER} />
      <path fill={`url(#dress-${tone.id})`} d="M36 24 L64 24 L67 27 L80 31 L85 47 L68 45 L66 57 L91 124 Q50 133 9 124 L34 57 L32 45 L15 47 L20 31 L33 27 Z" />
      <g fill="none" stroke={tone.detail} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M40 25 L40 32 L60 32 L60 25" />
        <path d="M34 57 L66 57" />
        <path d="M44 58 L36 126 M56 58 L64 126 M50 58 L50 128" />
      </g>
    </svg>
  );
}

export default function DressCode() {
  return (
    <div className="dress-code">
      <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
        <defs>
          {TONES.map((tone) => (
            <linearGradient key={tone.id} id={`dress-${tone.id}`} x1="0" y1="0" x2="1" y2="1">
              {tone.stops.map(([color, offset]) => <stop key={offset} offset={offset} stopColor={color} />)}
            </linearGradient>
          ))}
        </defs>
      </svg>

      <p className="eyebrow">Dress code</p>
      <h4 className="dress-title">For our Ninongs <em>&amp;</em> Ninangs</h4>
      <p className="dress-note">We kindly ask you to wear simple yet formal attire in any of these colors.</p>

      <ul className="dress-colors">
        {TONES.map((tone) => (
          <li className="dress-color" key={tone.id}>
            <div className="dress-arch">
              <Polo tone={tone} />
              <Dress tone={tone} />
            </div>
            <span className="dress-name">{tone.name}</span>
          </li>
        ))}
      </ul>

      <p className="dress-thanks">Thank you for helping make our special day more memorable.</p>
    </div>
  );
}
