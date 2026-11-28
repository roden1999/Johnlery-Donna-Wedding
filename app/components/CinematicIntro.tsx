"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Centre of the monogram in SVG units (viewBox 0 0 1000 600).
const ORIGIN = "500 300";
const BIG = { x: -4000, y: -4000, width: 9000, height: 8600 };

function Monogram({ className }: { className: string }) {
  return (
    <text x="500" y="300" textAnchor="middle" dominantBaseline="central" className={className}>
      J<tspan className="cine-amp" dx="-14">&amp;</tspan><tspan dx="-14">D</tspan>
    </text>
  );
}

/**
 * Cinematic opening: the couple's photo is seen only through a giant
 * "J & D" monogram. Scrolling flies the camera through the letters until the
 * photo fills the screen, then the first line of the invitation rises in.
 */
export default function CinematicIntro() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const select = gsap.utils.selector(el);
      const zooms = select(".cine-zoom");
      const letters = select(".cine-letters");
      gsap.set([...zooms, ...letters], { svgOrigin: ORIGIN });

      // Entrance, played when the gate opens.
      const entrance = gsap
        .timeline({ paused: true })
        .fromTo(letters, { scale: 0.78, opacity: 0, svgOrigin: ORIGIN }, { scale: 1, opacity: 1, svgOrigin: ORIGIN, duration: 2.4, ease: "expo.out" })
        .fromTo(select(".cine-photo-zoom"), { scale: 1.5 }, { scale: 1, duration: 2.8, ease: "expo.out" }, 0)
        .from(select(".cine-caption > span"), { yPercent: 120, duration: 1.3, stagger: 0.12, ease: "expo.out" }, 0.6)
        .from(select(".cine-hint"), { opacity: 0, y: 12, duration: 1 }, 1.3);

      const play = () => entrance.play();
      if (document.documentElement.classList.contains("gate-closed")) {
        window.addEventListener("invitation:open", play, { once: true });
      } else {
        entrance.progress(1);
      }

      // Scroll-driven fly-through.
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: "+=240%", pin: true, scrub: 1, anticipatePin: 1 },
      });
      tl.to(select(".cine-caption, .cine-hint"), { opacity: 0, y: -24, duration: 0.12 }, 0)
        .fromTo(zooms, { scale: 1, svgOrigin: ORIGIN }, { scale: 18, svgOrigin: ORIGIN, duration: 0.72, ease: "power3.in" }, 0)
        .fromTo(select(".cine-photo"), { scale: 1.32 }, { scale: 1, duration: 0.72, ease: "power1.out" }, 0)
        .to(select(".cine-veil"), { opacity: 0, duration: 0.2 }, 0.46)
        .fromTo(select(".cine-shade"), { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.6)
        .from(select(".cine-final .line > span"), { yPercent: 115, duration: 0.18, stagger: 0.06, ease: "power3.out" }, 0.72)
        .from(select(".cine-final .fade"), { opacity: 0, y: 20, duration: 0.14 }, 0.84)
        .to({}, { duration: 0.12 });

      return () => window.removeEventListener("invitation:open", play);
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="cine" aria-label="Johnlery and Dona · December 18, 2026">
      <div className="cine-photo">
        <div className="cine-photo-zoom">
          <Image src="/images/johnlery-donna/04-proposal.webp" alt="Johnlery offering Dona a bouquet"
            fill preload unoptimized sizes="100vw" />
        </div>
      </div>
      <div className="cine-shade" aria-hidden="true" />

      <svg className="cine-veil" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs>
          <radialGradient id="cine-glow" gradientUnits="userSpaceOnUse" cx="500" cy="280" r="760">
            <stop offset="0" stopColor="#173459" />
            <stop offset="0.5" stopColor="#0a1b38" />
            <stop offset="1" stopColor="#030a1a" />
          </radialGradient>
          <mask id="cine-mask" maskUnits="userSpaceOnUse" {...BIG}>
            <rect {...BIG} fill="#fff" />
            <g className="cine-zoom">
              <g className="cine-letters">
                <Monogram className="cine-mono cine-mono--cut" />
              </g>
            </g>
          </mask>
        </defs>
        <rect {...BIG} fill="url(#cine-glow)" mask="url(#cine-mask)" />
        <g className="cine-zoom">
          <g className="cine-letters">
            <Monogram className="cine-mono cine-mono--line" />
          </g>
        </g>
      </svg>

      <p className="cine-caption cine-caption--top"><span>Together with their families</span></p>
      <p className="cine-caption cine-caption--bottom"><span>December 18, 2026 · Municipality of Mabini</span></p>
      <div className="cine-hint" aria-hidden="true"><span>Scroll</span><i /></div>

      <div className="cine-final">
        <p className="line"><span>Two hearts,</span></p>
        <p className="line cine-final-script"><span>one forever.</span></p>
        <p className="fade cine-final-note">Our story continues below</p>
      </div>
    </section>
  );
}
