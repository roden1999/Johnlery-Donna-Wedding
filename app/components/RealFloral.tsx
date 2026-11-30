/**
 * Photo-real floral corner (ivory & dusty-blue roses, hydrangea, eucalyptus).
 * Two artworks cover all four corners: the top-right and bottom-left corners
 * reuse them mirrored. The mirror lives on the wrapper so animations on the
 * image never undo it.
 */
const ART = {
  top: "/images/florals/corner-top-left.webp",
  bottom: "/images/florals/corner-bottom-right.webp",
};

export default function RealFloral({ corner }: { corner: "tl" | "tr" | "bl" | "br" }) {
  const src = corner === "tl" || corner === "tr" ? ART.top : ART.bottom;
  return (
    <span className={`real-floral real-floral--${corner}`} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" width={900} height={900} loading="lazy" decoding="async" />
    </span>
  );
}
