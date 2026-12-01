"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const all = <T extends Element = HTMLElement>(selector: string) => gsap.utils.toArray<T>(selector);
const EXPO = "expo.out";
// Play an entrance once and keep the trigger alive. ("once: true" kills the trigger,
// and doing that while ScrollTrigger is refreshing crashes it.)
const PLAY_ONCE = "play none none none";

/**
 * Choreographs every scroll animation on the page: masked headline reveals,
 * scrubbed word highlights, clip-path photo reveals, parallax, a pinned
 * editorial quote, swinging polaroids and more. Renders only a progress bar.
 */
export default function MotionDirector() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add({ motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 761px)" }, (context) => {
      const { motion, desktop } = context.conditions as { motion: boolean; desktop: boolean };
      const splits: SplitText[] = [];

      // Scroll progress line + topbar that tucks away while reading.
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
        },
      });
      const topbar = document.querySelector(".topbar");
      ScrollTrigger.create({
        start: 160,
        end: "max",
        onUpdate: (self) => topbar?.classList.toggle("is-tucked", self.direction === 1),
        onLeaveBack: () => topbar?.classList.remove("is-tucked"),
      });

      if (!motion) return;

      /* ---------------- Hero ---------------- */
      const heroName = SplitText.create(".hero h1 span", { type: "chars", mask: "chars", charsClass: "hero-char" });
      splits.push(heroName);
      gsap
        .timeline({ scrollTrigger: { trigger: ".hero", start: "top 72%", toggleActions: PLAY_ONCE } })
        .fromTo(".hero-portrait", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(-6% -6% -6% -6%)", duration: 1.7, ease: "expo.inOut", clearProps: "clipPath" })
        .from(".hero-photo", { scale: 1.3, duration: 2.2, ease: EXPO }, 0.2)
        .from(".hero-frame", { opacity: 0, scale: 1.05, duration: 1.8, ease: EXPO }, 0.2)
        .from(".hero-greeting", { opacity: 0, y: 22, duration: 1.1, ease: EXPO }, 0.2)
        .from(heroName.chars, { yPercent: 115, duration: 1.4, stagger: 0.04, ease: EXPO }, 0.35)
        .from(".hero h1 b", { opacity: 0, scale: 0.4, rotate: -25, duration: 1.3, ease: "back.out(2)" }, 0.7)
        .from(".silver-rule i", { scaleX: 0, duration: 1.3, ease: "expo.inOut" }, 0.8)
        .from(".silver-rule span, .hero-date, .scroll-prompt", { opacity: 0, y: 16, duration: 1, stagger: 0.12, ease: EXPO }, 1);

      const heroAway = { trigger: ".hero", start: "top top", end: "bottom top", scrub: true };
      gsap.to(".hero-content", { yPercent: -16, opacity: 0.2, ease: "none", scrollTrigger: heroAway });
      gsap.to(".hero-portrait", { yPercent: desktop ? 10 : 14, ease: "none", scrollTrigger: heroAway });

      /* ---------------- Masked headline reveals ---------------- */
      all(".invitation-copy h2, .details-heading h2, .gallery-heading h2, #story-title, .wedding-parents h3, .principal-sponsors h3, .palette-block h3, .closing h2, .wedding-itinerary h2").forEach((el) => {
        splits.push(
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            linesClass: "split-line",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 118,
                duration: 1.4,
                stagger: 0.12,
                ease: EXPO,
                scrollTrigger: { trigger: el, start: "top 86%", toggleActions: PLAY_ONCE },
              }),
          }),
        );
      });

      // Eyebrows open up from wide letter-spacing.
      all(".eyebrow")
        .filter((el) => !el.closest(".hero, .closing, .date-card"))
        .forEach((el) =>
          gsap.from(el, { opacity: 0, letterSpacing: "0.7em", duration: 1.8, ease: EXPO, scrollTrigger: { trigger: el, start: "top 90%", toggleActions: PLAY_ONCE } }),
        );

      /* ---------------- Invitation ---------------- */
      const lead = SplitText.create(".invitation-copy .lead", { type: "words" });
      splits.push(lead);
      gsap.fromTo(lead.words, { opacity: 0.12 }, {
        opacity: 1,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: { trigger: ".invitation-copy .lead", start: "top 86%", end: "bottom 52%", scrub: true },
      });
      gsap.from(".invitation-copy > p:not(.lead):not(.eyebrow), .signature", {
        opacity: 0, y: 30, stagger: 0.15, duration: 1.3, ease: EXPO,
        scrollTrigger: { trigger: ".invitation-copy .lead", start: "top 70%", toggleActions: PLAY_ONCE },
      });
      gsap.from(".floral-line", { scaleY: 0, transformOrigin: "50% 0%", duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: ".invitation", start: "top 80%", toggleActions: PLAY_ONCE } });
      gsap.from(".portrait-primary", { y: 160, rotation: 10, opacity: 0, duration: 2, ease: EXPO, scrollTrigger: { trigger: ".portrait-primary", start: "top 92%", toggleActions: PLAY_ONCE } });
      gsap.fromTo(".portrait-primary .portrait-mat img", { scale: 1.2 }, {
        scale: 1, ease: "none", scrollTrigger: { trigger: ".portrait-primary", start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.to(".moon-orbit", { rotation: 220, ease: "none", scrollTrigger: { trigger: ".invitation", start: "top bottom", end: "bottom top", scrub: true } });

      /* ---------------- Save the date ---------------- */
      const dateTl = gsap.timeline({ scrollTrigger: { trigger: "#date", start: "top 68%", toggleActions: PLAY_ONCE } });
      dateTl
        .fromTo(".date-photo-wrap", { clipPath: "inset(50% 50% 50% 50%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.7, ease: "expo.inOut", clearProps: "clipPath" })
        .from(".date-card > *", { opacity: 0, y: 34, stagger: 0.1, duration: 1.2, ease: EXPO }, 0.5);
      const dayNumber = document.querySelector<HTMLElement>(".calendar-lockup strong");
      if (dayNumber) {
        const counter = { value: 1 };
        dateTl.to(counter, {
          value: 18,
          duration: 1.8,
          ease: "power3.out",
          onUpdate: () => { dayNumber.textContent = String(Math.round(counter.value)); },
        }, 0.7);
      }
      gsap.fromTo(".date-photo-wrap img", { scale: 1.16 }, {
        scale: 1, ease: "none", scrollTrigger: { trigger: "#date", start: "top bottom", end: "bottom top", scrub: true },
      });

      /* ---------------- Countdown ---------------- */
      gsap.from(".countdown-grid > div, .wedding-itinerary li", {
        opacity: 0, rotationX: -85, y: 30, transformPerspective: 800, transformOrigin: "50% 100%",
        stagger: 0.12, duration: 1.4, ease: EXPO,
        scrollTrigger: { trigger: ".countdown", start: "top 85%", toggleActions: PLAY_ONCE },
      });

      /* ---------------- Celebration details ---------------- */
      gsap.from(".detail-cards article", {
        y: 120, opacity: 0, stagger: 0.18, duration: 1.6, ease: EXPO,
        scrollTrigger: { trigger: ".detail-cards", start: "top 84%", toggleActions: PLAY_ONCE },
      });
      all(".venue-picture").forEach((picture) =>
        gsap.fromTo(picture, { clipPath: "inset(0% 0% 100% 0%)" }, {
          clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut", clearProps: "clipPath",
          scrollTrigger: { trigger: picture, start: "top 86%", toggleActions: PLAY_ONCE },
        }),
      );
      gsap.from(".sponsor-list li", {
        opacity: 0, y: 22, stagger: 0.07, duration: 1.1, ease: EXPO,
        scrollTrigger: { trigger: ".sponsor-list", start: "top 85%", toggleActions: PLAY_ONCE },
      });
      gsap.from(".parents-pair", {
        opacity: 0, y: 28, stagger: 0.15, duration: 1.3, ease: EXPO,
        scrollTrigger: { trigger: ".parents-grid", start: "top 85%", toggleActions: PLAY_ONCE },
      });
      gsap.from(".dress-code > p:not(.eyebrow), .dress-title", {
        opacity: 0, y: 24, stagger: 0.1, duration: 1.2, ease: EXPO,
        scrollTrigger: { trigger: ".dress-code", start: "top 85%", toggleActions: PLAY_ONCE },
      });
      gsap.from(".dress-color", {
        opacity: 0, y: 50, stagger: 0.15, duration: 1.4, ease: EXPO,
        scrollTrigger: { trigger: ".dress-colors", start: "top 88%", toggleActions: PLAY_ONCE },
      });
      gsap.from(".principal-sponsors > p:not(.eyebrow), .gallery-heading > p", {
        opacity: 0, y: 24, duration: 1.2, ease: EXPO, stagger: 0.1,
        scrollTrigger: { trigger: ".principal-sponsors", start: "top 85%", toggleActions: PLAY_ONCE },
      });
      gsap.from(".swatches > span", {
        scaleY: 0, transformOrigin: "50% 100%", stagger: 0.09, duration: 1.4, ease: "expo.inOut",
        scrollTrigger: { trigger: ".swatches", start: "top 88%", toggleActions: PLAY_ONCE },
      });

      /* ---------------- Editorial quote (pinned on desktop) ---------------- */
      const quote = SplitText.create(".editorial-quote blockquote", { type: "words" });
      splits.push(quote);
      const quoteTl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: desktop
          ? { trigger: ".editorial-quote", start: "top top", end: "+=120%", pin: true, scrub: 1, anticipatePin: 1 }
          : { trigger: ".editorial-quote blockquote", start: "top 88%", end: "bottom 45%", scrub: true },
      });
      quoteTl.fromTo(quote.words, { opacity: 0.08, y: 20 }, { opacity: 1, y: 0, stagger: 0.07, duration: 0.4 }, desktop ? 0.25 : 0);
      if (desktop) {
        quoteTl
          .fromTo(".quote-portrait", { clipPath: "inset(20% 20% 20% 20%)" }, { clipPath: "inset(-4% -4% -4% -4%)", duration: 0.55 }, 0)
          .fromTo(".quote-portrait img", { scale: 1.35 }, { scale: 1, duration: 0.8 }, 0)
          .to({}, { duration: 0.15 });
      }

      /* ---------------- Our story polaroids ---------------- */
      gsap.from(".story-print", {
        y: -200,
        rotation: (index: number) => [-32, 20, 34][index] ?? 20,
        opacity: 0,
        transformOrigin: "50% 0%",
        duration: 2,
        stagger: 0.2,
        ease: "elastic.out(1, 0.5)",
        scrollTrigger: { trigger: ".story-prints", start: "top 80%", toggleActions: PLAY_ONCE },
      });
      gsap.from(".story-note p", {
        opacity: 0, y: 34, stagger: 0.16, duration: 1.3, ease: EXPO,
        scrollTrigger: { trigger: ".story-note", start: "top 82%", toggleActions: PLAY_ONCE },
      });

      /* ---------------- Portrait gallery ---------------- */
      gsap.set(".gallery-item", { clipPath: "inset(100% 0% 0% 0%)" });
      const revealed = new WeakSet<Element>();
      ScrollTrigger.batch(".gallery-item", {
        start: "top 90%",
        onEnter: (entering) => {
          // Reveal each portrait only once, without killing triggers mid-refresh.
          const batch = entering.filter((item) => !revealed.has(item));
          if (!batch.length) return;
          batch.forEach((item) => revealed.add(item));
          gsap.to(batch, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, stagger: 0.12, ease: "expo.inOut", clearProps: "clipPath" });
          gsap.fromTo(batch.map((item) => item.querySelector("img")), { scale: 1.4 }, {
            scale: 1, duration: 2, stagger: 0.12, ease: EXPO, clearProps: "transform",
          });
        },
      });
      if (desktop) {
        all(".gallery-item:nth-child(even)").forEach((item) =>
          gsap.fromTo(item, { y: 70 }, {
            y: -50, ease: "none", scrollTrigger: { trigger: ".gallery-grid", start: "top bottom", end: "bottom top", scrub: true },
          }),
        );
      }

      /* ---------------- Proposal banner ---------------- */
      gsap.fromTo(".proposal-banner img", { scale: 1.28 }, {
        scale: 1, ease: "none", scrollTrigger: { trigger: ".proposal-banner", start: "top bottom", end: "bottom top", scrub: true },
      });
      const caption = SplitText.create(".proposal-banner figcaption", { type: "words" });
      splits.push(caption);
      gsap.from(caption.words, {
        opacity: 0, y: 40, filter: "blur(10px)", stagger: 0.14, duration: 1.4, ease: EXPO,
        scrollTrigger: { trigger: ".proposal-banner", start: "top 70%", toggleActions: PLAY_ONCE },
      });

      /* ---------------- Closing ---------------- */
      gsap
        .timeline({ scrollTrigger: { trigger: ".closing", start: "top 72%", toggleActions: PLAY_ONCE } })
        .from(".closing .eyebrow, .closing-script", { opacity: 0, y: 30, stagger: 0.15, duration: 1.3, ease: EXPO })
        .from(".closing-date i", { scaleX: 0, duration: 1.5, ease: "expo.inOut" }, 0.4)
        .from(".closing-date, .closing > a", { opacity: 0, duration: 1.2, stagger: 0.12 }, 0.6);

      /* ---------------- Floral corners draw themselves in ---------------- */
      all<SVGSVGElement>(".has-florals > .floral").forEach((spray) => {
        gsap
          .timeline({ scrollTrigger: { trigger: spray, start: "top 92%", toggleActions: PLAY_ONCE } })
          .fromTo(spray.querySelectorAll(".fl-line"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.6, stagger: 0.025, ease: "power2.inOut" })
          .from(spray.querySelectorAll(".fl-fill, .fl-dot"), { opacity: 0, duration: 1.6, stagger: 0.02 }, 0.8);
      });

      /* ---------------- Real floral corners bloom in ---------------- */
      all(".has-florals > .real-floral").forEach((corner) => {
        const img = corner.querySelector("img");
        if (!img) return;
        const top = corner.classList.contains("real-floral--tl") || corner.classList.contains("real-floral--tr");
        gsap.from(img, {
          opacity: 0,
          scale: 0.82,
          rotate: top ? -7 : 7,
          transformOrigin: top ? "0% 0%" : "100% 100%",
          duration: 2,
          ease: EXPO,
          scrollTrigger: { trigger: corner, start: "top 92%", toggleActions: PLAY_ONCE },
        });
        gsap.fromTo(img, { yPercent: top ? -4 : 4 }, {
          yPercent: top ? 4 : -4,
          ease: "none",
          scrollTrigger: { trigger: corner.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      ScrollTrigger.sort();
      ScrollTrigger.refresh();

      return () => {
        splits.forEach((split) => split.revert());
        if (dayNumber) dayNumber.textContent = "18";
      };
    });

    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
  }, []);

  return <div ref={bar} className="scroll-progress" aria-hidden="true" />;
}
