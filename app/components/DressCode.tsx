import Image from "next/image";

/** Dress code and wedding palette, shown as the designed card the couple chose. */
export default function DressCode() {
  return (
    <figure className="dress-code-figure">
      <Image
        src="/images/dress-code.webp"
        width={1024}
        height={1536}
        unoptimized
        alt={
          "Dress code for our Ninongs and Ninangs: we kindly ask you to wear simple yet formal attire in navy blue, silver, or gray. " +
          "Our wedding palette: midnight, moonlight and a touch of silver, in midnight navy, navy blue, dusty blue and silver gray."
        }
      />
    </figure>
  );
}
