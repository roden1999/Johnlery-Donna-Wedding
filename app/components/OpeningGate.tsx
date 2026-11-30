"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import PetalFall from "./PetalFall";
import WaxSeal from "./WaxSeal";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Opening gate: an arched ivory invitation card with real florals, a satin
 * ribbon and a silver wax seal. Breaking the seal lifts the card away, parts
 * the midnight doors, starts the music (it counts as the visitor's gesture),
 * and kicks off the cinematic intro behind it.
 */
export default function OpeningGate() {
  const root = useRef<HTMLDivElement>(null);
  const seal = useRef<HTMLButtonElement>(null);
  const opening = useRef(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    seal.current?.focus({ preventScroll: true });
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ delay: 0.2 })
        .from(".gate-door .gate-stars", { opacity: 0, duration: 2 }, 0)
        .from(".invite-card", { y: 50, opacity: 0, scale: 0.96, duration: 1.6, ease: "expo.out" }, 0)
        .from(".invite-ribbon", { scaleY: 0, transformOrigin: "50% 0%", duration: 1.4, ease: "expo.inOut" }, 0.3)
        .from(".invite-flower--tl", { opacity: 0, scale: 0.7, rotate: -10, x: -30, y: -30, transformOrigin: "0% 0%", duration: 2, ease: "expo.out" }, 0.45)
        .from(".invite-flower--br", { opacity: 0, scale: 0.7, rotate: 10, x: 30, y: 30, transformOrigin: "100% 100%", duration: 2, ease: "expo.out" }, 0.6)
        .from(".invite-copy > *", { opacity: 0, y: 16, duration: 1.1, stagger: 0.07, ease: "expo.out" }, 0.7)
        .from(".wax-seal", { scale: 1.8, opacity: 0, rotate: -25, duration: 0.9, ease: "back.out(1.6)" }, 1.3)
        .from(".invite-hint", { opacity: 0, y: 10, duration: 0.8 }, 1.8);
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
      // Break the seal…
      .to(select(".wax-seal"), { scale: 0.88, duration: 0.12, ease: "power2.in" })
      .to(select(".wax-seal"), { scale: 1.25, rotate: 28, opacity: 0, duration: 0.5, ease: "power3.out" })
      .to(select(".invite-hint"), { opacity: 0, duration: 0.3 }, 0)
      // …the flowers drift apart and the card lifts away…
      .to(select(".invite-flower--tl"), { x: -90, y: -70, rotate: -8, opacity: 0, duration: 1.1, ease: "power3.in" }, 0.25)
      .to(select(".invite-flower--br"), { x: 90, y: 70, rotate: 8, opacity: 0, duration: 1.1, ease: "power3.in" }, 0.25)
      .to(select(".invite-card"), { y: -60, scale: 1.05, opacity: 0, duration: 1, ease: "power3.in" }, 0.35)
      // …and the midnight doors open onto the intro.
      .add(release, 1.05)
      .to(select(".gate-door--left"), { xPercent: -101, duration: 1.4, ease: "expo.inOut" }, 1.05)
      .to(select(".gate-door--right"), { xPercent: 101, duration: 1.4, ease: "expo.inOut" }, 1.05);
  };

  if (gone) return null;

  return (
    <div ref={root} className="gate" role="dialog" aria-modal="true" aria-labelledby="gate-title">
      <div className="gate-door gate-door--left" aria-hidden="true"><span className="gate-stars" /></div>
      <div className="gate-door gate-door--right" aria-hidden="true"><span className="gate-stars" /></div>
      <PetalFall />

      <div className="invite-stage">
        <div className="invite-card">
          <span className="invite-ribbon" aria-hidden="true" />
          <div className="invite-paper">
            <div className="invite-copy">
              <p className="invite-mono" aria-hidden="true">J<i>&amp;</i>D</p>
              <p className="invite-small">Together with their families</p>
              <p className="invite-small">You are invited to the wedding of</p>
              <h2 id="gate-title" className="invite-names">
                <span className="invite-first">Johnlery</span>
                <span className="invite-last"><i />Ramos<i /></span>
                <span className="invite-and">and</span>
                <span className="invite-first">Dona</span>
                <span className="invite-last"><i />Maala<i /></span>
              </h2>
              <div className="invite-date">
                <span className="invite-day">Friday</span>
                <span className="invite-date-row"><span>December</span><strong>18</strong><span>2026</span></span>
              </div>
              <p className="invite-small">At nine o’clock in the morning</p>
              <p className="invite-venue">Mabini Municipal Hall</p>
            </div>
          </div>
          {/* Real florals tucked into the corners, like the printed card */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="invite-flower invite-flower--tl" src="/images/florals/corner-top-left.webp" alt="" width={900} height={900} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="invite-flower invite-flower--br" src="/images/florals/corner-bottom-right.webp" alt="" width={900} height={900} />

          <button ref={seal} type="button" className="wax-seal" onClick={open} aria-label="Open wedding invitation">
            <WaxSeal />
          </button>
        </div>
        <p className="invite-hint">Tap the seal to open <span aria-hidden="true">·</span> Best with sound on ♪</p>
      </div>
    </div>
  );
}
