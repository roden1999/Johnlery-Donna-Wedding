"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import CinematicIntro from "./components/CinematicIntro";
import DressCode from "./components/DressCode";
import FloralSpray from "./components/FloralSpray";
import RealFloral from "./components/RealFloral";
import MotionDirector from "./components/MotionDirector";
import OpeningGate from "./components/OpeningGate";
import PetalFall from "./components/PetalFall";
import SmoothScroll from "./components/SmoothScroll";

const WEDDING_DATE = new Date("2026-12-18T09:00:00+08:00");
const WEDDING_MIDNIGHT = Date.parse("2026-12-18T00:00:00+08:00");
const NEXT_MIDNIGHT = Date.parse("2026-12-19T00:00:00+08:00");
const CITY_HALL_MAP = "https://share.google/lqM5U87BWELtojiPb";
// Tsi&Nik Restaurant is listed on Google Maps as "Nik Nik Pizza Hauz & Kitchenette".
const RECEPTION_MAP = "https://www.google.com/maps/place/Nik+Nik+Pizza+Hauz+%26+Kitchenette/@13.7473395,120.9386334,18.29z/data=!4m9!1m2!2m1!1sTsi%26nik+restaurant!3m5!1s0x33bd0700345dc057:0x2d447898083e360!8m2!3d13.7474285!4d120.940561!16s%2Fg%2F11sbwqbc3g";

// "deceased" adds a cross (†) after that name.
const parents = [
  { label: "Parents of the Groom", father: { name: "Tito Ramos", deceased: true }, mother: { name: "Florentina Ramos" } },
  { label: "Parents of the Bride", father: { name: "Edgardo Maala", deceased: true }, mother: { name: "Dominga Maala" } },
];

function ParentName({ name, deceased }: { name: string; deceased?: boolean }) {
  return (
    <>
      {name}
      {deceased && <span className="deceased-mark"><span aria-hidden="true"> †</span><span className="sr-only"> (deceased)</span></span>}
    </>
  );
}

const sponsors = [
  "Lucelo Ramos & Mila Ramos",
  "Allan Maralit & Maria Maralit",
  "Sean Yi & Jaye Kim",
  "Antonio Beloso & Neneth Beloso",
  "Ireneo Sawali & Avelina Sawali",
  "Tristan Paolo Jusi & Gette Fundan",
  "Angelito Faustino Jr. & Ruth Faustino",
  "Gaddiel Sarmiento & Myleen Sarmiento",
];

const gallery = [
  { src: "/images/johnlery-donna/04-proposal.webp", alt: "Johnlery offering Dona a bouquet", position: "center 62%" },
  { src: "/images/johnlery-donna/02-seated-look.webp", alt: "Johnlery and Dona sharing a tender look", position: "center 64%" },
  { src: "/images/johnlery-donna/06-bouquet-seated.webp", alt: "Johnlery and Dona seated with a flower bouquet", position: "center 58%" },
  { src: "/images/johnlery-donna/14-couch-gaze.webp", alt: "Johnlery and Dona looking at one another on a couch", position: "center 52%" },
  { src: "/images/johnlery-donna/13-chair-embrace.webp", alt: "Johnlery embracing Dona as she holds a bouquet", position: "center 50%" },
  { src: "/images/johnlery-donna/05-standing.webp", alt: "Johnlery and Dona standing together", position: "center 58%" },
  { src: "/images/johnlery-donna/15-couch-playful.webp", alt: "Dona playfully holding Johnlery's chin", position: "center 50%" },
  { src: "/images/johnlery-donna/01-embrace.webp", alt: "Johnlery and Dona sharing an embrace", position: "center 52%" },
];

function VenuePhoto({ name, scene, watercolor, photograph }: {
  name: string;
  scene: string;
  watercolor: string;
  photograph: string;
}) {
  const [showPhoto, setShowPhoto] = useState(false);
  const action = showPhoto ? "View watercolor" : "View venue photo";
  return (
    <button type="button" className="venue-preview" aria-label={`${action} of ${name}`} onClick={() => setShowPhoto(value => !value)}>
      <span className="venue-picture">
        <Image src={showPhoto ? photograph : watercolor} alt={`${showPhoto ? "Photograph" : "Watercolor"} of ${scene}`} fill
          style={{ objectFit: showPhoto ? "contain" : "cover" }} quality={92} sizes="(max-width: 760px) 90vw, 480px" />
      </span>
      <span className="venue-preview-action">{action} <span aria-hidden="true">⇄</span></span>
    </button>
  );
}

function PortraitViewer({ initialIndex, dismiss }: { initialIndex: number; dismiss: () => void }) {
  const [index, setIndex] = useState(initialIndex);
  const dialog = useRef<HTMLDialogElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const photo = gallery[index];
  const advance = (amount: number) => setIndex(current => (current + amount + gallery.length) % gallery.length);

  useEffect(() => {
    const modal = dialog.current;
    modal?.showModal();
    return () => modal?.close();
  }, []);

  return (
    <dialog ref={dialog} className="lightbox" aria-label="Wedding portrait gallery"
      onCancel={event => { event.preventDefault(); dismiss(); }}
      onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          advance(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}>
      <button className="lightbox-close" type="button" onClick={dismiss} aria-label="Close photo">×</button>
      <div className="lightbox-photo"
        onTouchStart={event => {
          const touch = event.touches[0];
          swipe.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
        }}
        onTouchCancel={() => { swipe.current = null; }}
        onTouchEnd={event => {
          const start = swipe.current;
          swipe.current = null;
          if (!start || event.touches.length) return;
          const touch = event.changedTouches[0];
          const dx = touch.clientX - start.x;
          if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(touch.clientY - start.y) * 1.5) advance(dx < 0 ? 1 : -1);
        }}>
        <Image src={photo.src} alt={photo.alt} fill unoptimized />
      </div>
      <div className="lightbox-footer">
        <div className="portrait-controls">
          <button type="button" aria-label="Previous portrait" onClick={() => advance(-1)}>←</button>
          <span aria-live="polite" aria-atomic="true">{index + 1} of {gallery.length}</span>
          <button type="button" aria-label="Next portrait" onClick={() => advance(1)}>→</button>
        </div>
      </div>
    </dialog>
  );
}

function useCountdown() {
  const calculate = () => {
    const now = Date.now();
    const distance = Math.max(0, WEDDING_DATE.getTime() - now);
    return {
      showItinerary: now >= WEDDING_MIDNIGHT,
      isWeddingDay: now >= WEDDING_MIDNIGHT && now < NEXT_MIDNIGHT,
      days: Math.floor(distance / 86_400_000),
      hours: Math.floor((distance / 3_600_000) % 24),
      minutes: Math.floor((distance / 60_000) % 60),
      seconds: Math.floor((distance / 1_000) % 60),
    };
  };

  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, showItinerary: false, isWeddingDay: false });

  useEffect(() => {
    const tick = () => setTime(calculate());
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return time;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const musicChoiceMade = useRef(false);
  const countdown = useCountdown();

  const countdownItems = useMemo(
    () => [
      [countdown.days, "Days"],
      [countdown.hours, "Hours"],
      [countdown.minutes, "Minutes"],
      [countdown.seconds, "Seconds"],
    ],
    [countdown],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.classList.toggle("locked", menuOpen || selectedPhoto !== null);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("locked");
    };
  }, [menuOpen, selectedPhoto]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.42;
    const sync = () => setMusicOn(!audio.paused);
    const startMusic = () => {
      if (!musicChoiceMade.current && audio.paused) void audio.play().catch(() => {});
    };
    const onGesture = (event: Event) => {
      if (event.target instanceof Element && event.target.closest(".music-button")) return;
      if (event instanceof KeyboardEvent && !["Enter", " "].includes(event.key)) return;
      startMusic();
    };
    const removeFallback = () => {
      document.removeEventListener("click", onGesture);
      document.removeEventListener("keydown", onGesture);
    };
    const onPlaying = () => { sync(); removeFallback(); };
    audio.addEventListener("playing", onPlaying);
    audio.addEventListener("pause", sync);
    document.addEventListener("click", onGesture);
    document.addEventListener("keydown", onGesture);
    startMusic();
    return () => {
      removeFallback();
      audio.removeEventListener("playing", onPlaying);
      audio.removeEventListener("pause", sync);
    };
  }, []);

  const toggleMusic = async () => {
    musicChoiceMade.current = true;
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        setMusicOn(false);
      }
    } else {
      audio.pause();
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <main id="top" className="site-shell">
      {/* Instrumental background music contains no speech that requires captions. */}
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <audio ref={audioRef} src="/audio/palagi-benchie-piano.mp3" loop preload="auto" />

      <header className="topbar">
        <a className="brand" href="#top" aria-label="Johnlery and Dona, back to top">
          <span>J</span><i>&amp;</i><span>D</span>
        </a>
        <div className="top-actions">
          <button className={`music-button ${musicOn ? "is-playing" : ""}`} type="button" onClick={toggleMusic} aria-label="Palagi piano cover by Benchie" aria-pressed={musicOn} title="Palagi · Benchie piano cover">
            <span className="music-icon" aria-hidden="true">♪</span>
            <span>{musicOn ? "Playing" : "Music"}</span>
          </button>
          <button className={`menu-button ${menuOpen ? "is-open" : ""}`} type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="menu">
            <span /><span /><span />
            <b className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</b>
          </button>
        </div>
      </header>

      <button className={`menu-veil ${menuOpen ? "is-visible" : ""}`} type="button" onClick={closeMenu} aria-label="Close menu" tabIndex={menuOpen ? 0 : -1} />
      <aside id="menu" className={`menu-panel ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        <p className="menu-date">December 18, 2026</p>
        <p className="menu-title">Johnlery <em>&amp;</em> Dona</p>
        <nav aria-label="Invitation sections">
          {[['invitation', 'The Invitation'], ['date', 'Save the Date'], ['details', 'Celebration'], ['story', 'Our Story'], ['gallery', 'Portraits']].map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}>{label}</a>
          ))}
        </nav>
        <span className="menu-signoff">A love written in midnight blue.</span>
      </aside>

      <CinematicIntro />

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-portrait">
          <Image className="hero-photo" src="/images/johnlery-donna/11-bouquet-blue.webp" alt="Johnlery embracing Dona as she holds a bouquet" fill preload unoptimized />
        </div>
        <div className="hero-tint" />
        <div className="hero-stars" aria-hidden="true">
          <span /><span /><span /><span /><span /><span />
          <i className="shooting-star" /><i className="shooting-star" /><i className="shooting-star" />
        </div>
        <div className="hero-frame" aria-hidden="true" />
        <div className="hero-content">
          <div className="hero-greeting">
            <p className="eyebrow light">Together with their families</p>
          </div>
          <h1 id="hero-title"><span>Johnlery</span><b>&amp;</b><span>Dona</span></h1>
          <div className="silver-rule"><i /><span>J · D</span><i /></div>
          <p className="hero-date">DECEMBER 18, 2026 · 9:00 AM</p>
        </div>
        <a className="scroll-prompt" href="#invitation"><span>Open the invitation</span><i aria-hidden="true" /></a>
      </section>

      <section id="invitation" className="invitation section-pad has-florals">
        <RealFloral corner="tl" />
        <RealFloral corner="br" />
        <div className="floral-line" aria-hidden="true"><span>✦</span></div>
        <div className="invitation-copy reveal-copy">
          <p className="eyebrow">You are warmly invited</p>
          <h2>One promise.<br /><em>One beautiful forever.</em></h2>
          <p className="lead">Johnlery Ramos and Dona Maala invite you to witness their civil wedding in Mabini.</p>
          <p>Join us as we celebrate a love that feels like home—steady, luminous, and entirely our own.</p>
          <div className="signature">J <span>&amp;</span> D</div>
        </div>
        <div className="portrait-card portrait-primary">
          <div className="portrait-mat studio">
            <Image src="/images/johnlery-donna/06-bouquet-seated.webp" alt="Dona holding her bouquet, seated beside Johnlery" fill unoptimized />
          </div>
          <p><span>December</span> Our forever begins</p>
        </div>
        <div className="moon-orbit" aria-hidden="true"><i /><span /></div>
      </section>

      <section id="date" className="date-section section-pad">
        <div className="date-photo-wrap studio">
          <Image src="/images/johnlery-donna/01-embrace.webp" alt="Johnlery and Dona holding their December 18 calendar against a midnight-blue backdrop" fill unoptimized />
        </div>
        <div className="date-card">
          <p className="eyebrow light">Save the date</p>
          <time className="calendar-lockup" dateTime="2026-12-18"><span>December</span><strong>18</strong><small>Friday · 2026</small></time>
          <p>Friday morning at 9am</p>
          <a className="outline-button" href="/civil-wedding.ics" download>Add to calendar</a>
        </div>
      </section>

      {countdown.showItinerary ? (
        <section className="countdown wedding-itinerary" aria-label="Wedding day itinerary">
          <p className="eyebrow light">December 18 · Mabini</p>
          <h2>{countdown.isWeddingDay ? "Today’s the day" : "Our wedding day"}</h2>
          <ol>
            <li>
              <span>9:00 AM · Civil ceremony</span>
              <strong>Mabini Municipal Hall</strong>
              <a href={CITY_HALL_MAP} target="_blank" rel="noreferrer">Directions to city hall ↗</a>
            </li>
            <li>
              <span>After the ceremony · Reception</span>
              <strong>Tsi&amp;Nik Restaurant</strong>
              <a href={RECEPTION_MAP} target="_blank" rel="noreferrer">Directions to reception ↗</a>
            </li>
          </ol>
        </section>
      ) : (
      <section className="countdown" aria-label="Countdown to the wedding">
        <p className="eyebrow light">Until we say “I do”</p>
        <div className="countdown-grid">
          {countdownItems.map(([value, label]) => <div key={label}><strong>{String(value).padStart(2, "0")}</strong><span>{label}</span></div>)}
        </div>
      </section>
      )}

      <section id="details" className="details section-pad has-florals">
        <FloralSpray corner="tr" />
        <FloralSpray corner="bl" />
        <div className="details-heading">
          <p className="eyebrow">The celebration</p>
          <h2>Ceremony <em>&amp; reception</em></h2>
        </div>
        <div className="detail-cards">
          <article>
            <VenuePhoto name="Mabini municipal hall" scene="the arched entrance at Mabini municipal hall"
              watercolor="/images/mabini-watercolor.png" photograph="/images/mabini-municipality.png" />
            <p className="eyebrow">Civil ceremony · 9:00 AM</p>
            <h3>Mabini Municipal Hall</h3>
            <p className="venue-note">December 18, 2026 </p>
            <a className="venue-link" href={CITY_HALL_MAP} target="_blank" rel="noreferrer">Directions to city hall <span aria-hidden="true">↗</span></a>
          </article>
          <article>
            <VenuePhoto name="Tsi&Nik Restaurant" scene="the wooden bridge and hanging lights at Tsi&Nik Restaurant"
              watercolor="/images/nik-nik-watercolor.png" photograph="/images/nik-nik-mabini.png" />
            <p className="eyebrow">Wedding reception</p>
            <h3>Tsi&amp;Nik Restaurant</h3>
            <p className="venue-note">Join us after the ceremony.</p>
            <p className="venue-maps-name">On Google Maps: Nik Nik Pizza Hauz &amp; Kitchenette</p>
            <a className="venue-link" href={RECEPTION_MAP} target="_blank" rel="noreferrer">Directions to Tsi&amp;Nik <span aria-hidden="true">↗</span></a>
          </article>
        </div>
        <section className="wedding-parents" aria-label="Our parents">
          <p className="eyebrow">With the blessing of</p>
          <h3>Our Parents</h3>
          <div className="parents-grid">
            {parents.map(({ label, mother, father }) => (
              <div className="parents-pair" key={label}>
                <p className="parents-label">{label}</p>
                <p className="parents-name"><ParentName {...father} /></p>
                <p className="parents-name"><ParentName {...mother} /></p>
              </div>
            ))}
          </div>
        </section>
        <section className="principal-sponsors" aria-label="Principal sponsors">
          <p className="eyebrow">Ninong &amp; Ninang</p>
          <h3>Our Principal Sponsors</h3>
          <ul className="sponsor-list">
            {sponsors.map(pair => {
              const [ninong, ninang] = pair.split(" & ");
              return (
                <li key={pair}>
                  <span className="sponsor-name sponsor-name--left">{ninong}</span>
                  <span className="sponsor-amp" aria-hidden="true">&amp;</span>
                  <span className="sr-only"> and </span>
                  <span className="sponsor-name sponsor-name--right">{ninang}</span>
                </li>
              );
            })}
          </ul>
        </section>
        <DressCode />
        <div className="palette-block">
          <div>
            <p className="eyebrow">Our wedding palette</p>
            <h3>Midnight, moonlight<br />&amp; a touch of silver</h3>
          </div>
          <div className="swatches" aria-label="Wedding palette: midnight blue, navy, slate blue, silver, and pearl">
            {["#07152f", "#112c55", "#536d94", "#aab5c7", "#eef1f6"].map((color, index) => <span key={color} style={{ backgroundColor: color }}><i>{["Midnight", "Navy", "Slate", "Silver", "Pearl"][index]}</i></span>)}
          </div>
        </div>
      </section>

      <section className="editorial-quote">
        <div className="quote-portrait studio">
          <Image src="/images/johnlery-donna/07-playful-chair.webp" alt="Johnlery hiding the bouquet behind his back as Dona smiles at him" fill unoptimized />
        </div>
        <div className="quote-shade" />
        <blockquote>“In every lifetime,<br />I would still choose you.”</blockquote>
      </section>

      <section id="story" className="wedding-story has-florals" aria-labelledby="story-title">
        <FloralSpray corner="tl" />
        <FloralSpray corner="tr" />
        <h2 id="story-title">Our story</h2>
        <div className="story-prints">
          <div className="story-print">
            <span className="studio studio--print">
              <Image src="/images/johnlery-donna/07-playful-chair.webp" alt="Johnlery hiding flowers behind his back as Dona smiles" width={1360} height={2040} unoptimized />
            </span>
          </div>
          <div className="story-print">
            <span className="studio studio--print">
              <Image src="/images/johnlery-donna/15-couch-playful.webp" alt="Dona reaching up to touch Johnlery’s chin" width={1360} height={2040} unoptimized />
            </span>
          </div>
          <div className="story-print">
            <span className="studio studio--print">
              <Image src="/images/johnlery-donna/01-embrace.webp" alt="Johnlery and Dona holding up their December 18 calendar" width={1254} height={1254} unoptimized />
            </span>
          </div>
        </div>
        <div className="story-note">
          <p>Dona was the first girl Johnlery ever courted, and the first he ever fell in love with. In 2014, during our fourth year of high school, a nervous question finally got its yes, and our story began.</p>
          <p>We grew up side by side. Not every chapter was easy; we faced trials we didn’t always know how to handle. But each time, we chose each other again, and that choice became our quiet, steady kind of love.</p>
          <p>Along the way we were given our sweetest blessing, our little boy, Caius Matthew, who made us a family long before any vows.</p>
          <p>Now, on December 18, we finally hold each other’s hands in Mabini and make it forever. It means so much to share that day with you.</p>
          <p className="story-signature">With love, Johnlery &amp; Dona</p>
        </div>
      </section>

      <section id="gallery" className="gallery section-pad">
        <div className="gallery-heading">
          <div><p className="eyebrow">Before the vows</p><h2>Our portraits</h2></div>
          <p>A little collection of laughter, quiet glances, and the kind of love that needs no grand gesture.</p>
        </div>
        <div className="gallery-grid">
          {gallery.map((photo, index) => (
            <button className={`gallery-item studio item-${index + 1}`} type="button" key={photo.src} onClick={() => setSelectedPhoto(index)} aria-label={`Open photo: ${photo.alt}`}>
              <Image src={photo.src} alt={photo.alt} fill unoptimized style={{ objectPosition: photo.position }} />
              <span aria-hidden="true">View</span>
            </button>
          ))}
        </div>
      </section>

      <figure id="promise" className="proposal-banner">
        <Image src="/images/johnlery-donna/proposal-garden.webp" alt="Johnlery kneels and offers Dona a bouquet on a garden terrace at dusk." width={2172} height={724} unoptimized />
        <figcaption>For all our days.</figcaption>
      </figure>

      <section className="closing section-pad has-florals">
        <RealFloral corner="bl" />
        <RealFloral corner="br" />
        <PetalFall density={0.8} />
        <p className="eyebrow light">With all our love</p>
        <p className="closing-script">See you</p>
        <h2>Johnlery <span>&amp;</span> Dona</h2>
        <div className="closing-date"><i />12 · 18 · 2026<i /></div>
        <a href="#top">Back to the beginning</a>
      </section>

      <MotionDirector />
      <SmoothScroll />
      <OpeningGate />

      {selectedPhoto !== null && (
        <PortraitViewer initialIndex={selectedPhoto} dismiss={() => setSelectedPhoto(null)} />
      )}
    </main>
  );
}
