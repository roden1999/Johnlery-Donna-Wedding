"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import PetalFall from "./PetalFall";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Full-screen opening gate. Tapping "Open wedding invitation" parts the midnight doors,
 * starts the music (it counts as the visitor's gesture), and kicks off the
 * cinematic intro behind it.
 */
export default function OpeningGate() {
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const opening = useRef(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    button.current?.focus({ preventScroll: true });
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ delay: 0.25 })
        .fromTo(".gate-ring circle", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.2, stagger: 0.18, ease: "power2.inOut" })
        .from(".gate-mono", { opacity: 0, scale: 0.7, duration: 1.4, ease: "expo.out" }, 0.5)
        .from(".gate-copy > *", { opacity: 0, y: 26, duration: 1.2, stagger: 0.12, ease: "expo.out" }, 0.8)
        .from(".gate-door .gate-stars", { opacity: 0, duration: 2 }, 0);
    }, el);
    return () => ctx.revert();
  }, []);

  const open = () => {
    const el = root.current;
    if (!el || opening.current) return;
    opening.current = true;

    const release = () => {
      document.documentElement.classList.remove("gate-closed");
      window.dispatchEvent(new Event("invitation:open"));
    };

    if (reducedMotion()) {
      release();
      setGone(true);
      return;
    }

    const select = gsap.utils.selector(el);
    gsap
      .timeline({ onComplete: () => setGone(true) })
      .to(select(".gate-seal"), { scale: 1.25, opacity: 0, rotate: 25, duration: 0.7, ease: "power3.in" })
      .to(select(".gate-copy"), { opacity: 0, y: -20, duration: 0.5, ease: "power2.in" }, 0)
      .add(release, 0.45)
      .to(select(".gate-door--left"), { xPercent: -101, duration: 1.5, ease: "expo.inOut" }, 0.45)
      .to(select(".gate-door--right"), { xPercent: 101, duration: 1.5, ease: "expo.inOut" }, 0.45);
  };

  if (gone) return null;

  return (
    <div ref={root} className="gate" role="dialog" aria-modal="true" aria-labelledby="gate-title">
      <div className="gate-door gate-door--left" aria-hidden="true"><span className="gate-stars" /></div>
      <div className="gate-door gate-door--right" aria-hidden="true"><span className="gate-stars" /></div>
      <PetalFall />

      <div className="gate-inner">
        <div className="gate-seal" aria-hidden="true">
          <svg className="gate-ring" viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="96" pathLength="1" />
            <circle cx="100" cy="100" r="86" pathLength="1" />
          </svg>
          <span className="gate-mono">J<i>&amp;</i>D</span>
        </div>
        <div className="gate-copy">
          <p className="gate-eyebrow">You are invited to the wedding of</p>
          <h2 id="gate-title" className="gate-names">Johnlery <em>&amp;</em> Dona</h2>
          <p className="gate-date">December 18, 2026 · Mabini</p>
          <button ref={button} type="button" className="gate-button" onClick={open}>
            Open wedding invitation
          </button>
          <p className="gate-hint">Best with sound on ♪</p>
        </div>
      </div>
    </div>
  );
}
