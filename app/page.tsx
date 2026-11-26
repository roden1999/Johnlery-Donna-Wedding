"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

const WEDDING_DATE = new Date("2026-12-18T09:00:00+08:00");

const sponsors = [
  {
    side: "Donna’s side",
    pairs: ["Lucelo Ramos & Mila Ramos", "Allan Maralit & Marie Maralit", "Sean Yi & Jaye Kim", "Tony Beloso & Neneth Beloso"],
  },
  {
    side: "Johnlery’s side",
    pairs: ["Tristan Paolo Jusi & Gette Fundan", "Ruth Fundan & Jun", "Belia Sawali & Rene Sawali", "Maileen Sarmiento & Gaddy Sarmiento"],
  },
];

const gallery = [
  { src: "/images/johnlery-donna/04-proposal.webp", alt: "Johnlery offering Donna a bouquet", position: "center 62%" },
  { src: "/images/johnlery-donna/02-seated-look.webp", alt: "Johnlery and Donna sharing a tender look", position: "center 64%" },
  { src: "/images/johnlery-donna/06-bouquet-seated.webp", alt: "Johnlery and Donna seated with a flower bouquet", position: "center 58%" },
  { src: "/images/johnlery-donna/14-couch-gaze.webp", alt: "Johnlery and Donna looking at one another on a couch", position: "center 52%" },
  { src: "/images/johnlery-donna/13-chair-embrace.webp", alt: "Johnlery embracing Donna as she holds a bouquet", position: "center 50%" },
  { src: "/images/johnlery-donna/05-standing.webp", alt: "Johnlery and Donna standing together", position: "center 58%" },
  { src: "/images/johnlery-donna/15-couch-playful.webp", alt: "Donna playfully holding Johnlery's chin", position: "center 50%" },
  { src: "/images/johnlery-donna/01-embrace.webp", alt: "Johnlery and Donna sharing an embrace", position: "center 52%" },
];

function FamilyMoment({ placement }: { placement: "portrait" | "calendar" }) {
  const scene = useRef<HTMLDivElement>(null);
  const [arrived, setArrived] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!scene.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setArrived(true);
        observer.disconnect();
      }
    }, { threshold: 0.65 });
    observer.observe(scene.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={scene} className={`family-scene family-scene--${placement}${arrived && loaded ? " started" : ""}`}>
      <div className="baby-position">
        <div className="baby-frame">
          <Image src="/images/johnlery-donna/baby-turn-and-smile.webp" alt="Their son crawls in, looks up at his parents, then turns to you and smiles." width={1200} height={1050} unoptimized onLoad={() => setLoaded(true)} />
        </div>
      </div>
    </div>
  );
}

function useCountdown() {
  const calculate = () => {
    const distance = Math.max(0, WEDDING_DATE.getTime() - Date.now());
    return {
      days: Math.floor(distance / 86_400_000),
      hours: Math.floor((distance / 3_600_000) % 24),
      minutes: Math.floor((distance / 60_000) % 60),
      seconds: Math.floor((distance / 1_000) % 60),
    };
  };

  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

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
  const datePortrait = useRef<HTMLDivElement>(null);
  const [dateInView, setDateInView] = useState(false);
  const [gazeLoaded, setGazeLoaded] = useState(false);
  const countdown = useCountdown();

  useEffect(() => {
    const portrait = datePortrait.current;
    if (!portrait) return;
    const observer = new IntersectionObserver(([entry]) => setDateInView(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(portrait);
    return () => observer.disconnect();
  }, []);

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
        setSelectedPhoto(null);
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
        <a className="brand" href="#top" aria-label="Johnlery and Donna, back to top">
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
        <p className="menu-title">Johnlery <em>&amp;</em> Donna</p>
        <nav aria-label="Invitation sections">
          {[['invitation', 'The Invitation'], ['date', 'Save the Date'], ['details', 'Celebration'], ['gallery', 'Portraits']].map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}>{label}</a>
          ))}
        </nav>
        <span className="menu-signoff">A love written in midnight blue.</span>
      </aside>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-portrait">
          <Image className="hero-photo" src="/images/johnlery-donna/11-bouquet-blue.webp" alt="Johnlery embracing Donna as she holds a bouquet" fill preload unoptimized />
        </div>
        <div className="hero-tint" />
        <div className="hero-stars" aria-hidden="true">
          <span /><span /><span /><span /><span /><span />
          <i className="shooting-star" /><i className="shooting-star" /><i className="shooting-star" />
        </div>
        <div className="hero-frame" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow light">Together with their families</p>
          <h1 id="hero-title"><span>Johnlery</span><b>&amp;</b><span>Donna</span></h1>
          <div className="silver-rule"><i /><span>J · D</span><i /></div>
          <p className="hero-date">DECEMBER 18, 2026 · 9:00 AM</p>
        </div>
        <a className="scroll-prompt" href="#invitation"><span>Open the invitation</span><i aria-hidden="true" /></a>
      </section>

      <section id="invitation" className="invitation section-pad">
        <div className="floral-line" aria-hidden="true"><span>✦</span></div>
        <div className="invitation-copy reveal-copy">
          <p className="eyebrow">You are warmly invited</p>
          <h2>One promise.<br /><em>One beautiful forever.</em></h2>
          <p className="lead">Johnlery Del Mundo Ramos and Donna Castillo Maala invite you to witness their civil wedding in Mabini.</p>
          <p>Join us as we celebrate a love that feels like home—steady, luminous, and entirely our own.</p>
          <div className="signature">J <span>&amp;</span> D</div>
        </div>
        <div className="portrait-card portrait-primary">
          <div className="portrait-mat">
            <Image src="/images/johnlery-donna/06-bouquet-seated.webp" alt="Donna holding her bouquet, seated beside Johnlery" fill unoptimized />
          </div>
          <p><span>December</span> Our forever begins</p>
        </div>
        <div className="moon-orbit" aria-hidden="true"><i /><span /></div>
      </section>

      <section id="date" className="date-section section-pad">
        <div className="date-photo-wrap" ref={datePortrait}>
          <Image src="/images/johnlery-donna/date-camera.webp" alt="Johnlery and Donna holding their December 18 calendar against a midnight-blue backdrop" fill unoptimized />
          <Image className={`date-gaze${dateInView && gazeLoaded ? " visible" : ""}`} src="/images/johnlery-donna/date-gaze.webp" alt="" fill unoptimized onLoad={() => setGazeLoaded(true)} />
          <FamilyMoment placement="portrait" />
        </div>
        <div className="date-card">
          <p className="eyebrow light">Save the date</p>
          <div className="calendar-lockup"><span>DEC</span><strong>18</strong><small>FRIDAY · 2026</small></div>
          <p>Friday morning at nine, Philippine time</p>
          <a className="outline-button" href="/civil-wedding.ics" download>Add to calendar</a>
          <FamilyMoment placement="calendar" />
        </div>
      </section>

      <section className="countdown" aria-label="Countdown to the wedding">
        <p className="eyebrow light">Until we say “I do”</p>
        <div className="countdown-grid" aria-live="polite">
          {countdownItems.map(([value, label]) => <div key={label}><strong>{String(value).padStart(2, "0")}</strong><span>{label}</span></div>)}
        </div>
      </section>

      <section id="details" className="details section-pad">
        <div className="details-heading">
          <p className="eyebrow">The celebration</p>
          <h2>Ceremony <em>&amp; reception</em></h2>
        </div>
        <div className="detail-cards">
          <article>
            <Image className="venue-photo" src="/images/mabini-watercolor.png" alt="Watercolor of the arched entrance at Mabini municipal hall" width={1672} height={941} quality={92} sizes="(max-width: 760px) 90vw, 480px" />
            <p className="eyebrow">Civil ceremony</p>
            <h3>Municipality of Mabini</h3>
            <p>December 18, 2026 · 9:00 AM<br />Wedding officiated by a judge</p>
            <a className="venue-link" href="https://share.google/lqM5U87BWELtojiPb" target="_blank" rel="noreferrer">Directions to city hall</a>
          </article>
          <article>
            <Image className="venue-photo" src="/images/nik-nik-watercolor.png" alt="Watercolor of the wooden bridge and hanging lights at Nik Nik Mabini" width={1847} height={851} quality={92} sizes="(max-width: 760px) 90vw, 480px" />
            <p className="eyebrow">Reception</p>
            <h3>Nik Nik Mabini</h3>
            <p>Join us after the ceremony.</p>
            <a className="venue-link" href="https://share.google/18oaFI3DgVx6BZ50s" target="_blank" rel="noreferrer">Directions to Nik Nik</a>
          </article>
        </div>
        <section className="principal-sponsors" aria-label="Principal sponsors">
          <p className="eyebrow">Our principal sponsors</p>
          <h3>Ninong &amp; Ninang</h3>
          <p>Thank you for standing beside us as we exchange our vows.</p>
          <div className="sponsor-families">
            {sponsors.map(({ side, pairs }) => (
              <div key={side}>
                <h4>{side}</h4>
                <ul>{pairs.map(pair => <li key={pair}>{pair}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>
        <div className="palette-block">
          <div>
            <p className="eyebrow">Our colors</p>
            <h3>Midnight, moonlight<br />&amp; a touch of silver</h3>
          </div>
          <div className="swatches" aria-label="Wedding palette: midnight blue, navy, slate blue, silver, and pearl">
            {["#07152f", "#112c55", "#536d94", "#aab5c7", "#eef1f6"].map((color, index) => <span key={color} style={{ backgroundColor: color }}><i>{["Midnight", "Navy", "Slate", "Silver", "Pearl"][index]}</i></span>)}
          </div>
        </div>
      </section>

      <section className="editorial-quote">
        <div className="quote-portrait">
          <Image src="/images/johnlery-donna/07-playful-chair.webp" alt="Johnlery hiding the bouquet behind his back as Donna smiles at him" fill unoptimized />
        </div>
        <div className="quote-shade" />
        <blockquote>“In every lifetime,<br />I would still choose you.”</blockquote>
      </section>

      <section id="gallery" className="gallery section-pad">
        <div className="gallery-heading">
          <div><p className="eyebrow">Before the vows</p><h2>Our portraits</h2></div>
          <p>A little collection of laughter, quiet glances, and the kind of love that needs no grand gesture.</p>
        </div>
        <div className="gallery-grid">
          {gallery.map((photo, index) => (
            <button className={`gallery-item item-${index + 1}`} type="button" key={photo.src} onClick={() => setSelectedPhoto(index)} aria-label={`Open photo: ${photo.alt}`}>
              <Image src={photo.src} alt={photo.alt} fill unoptimized style={{ objectPosition: photo.position }} />
              <span aria-hidden="true">View</span>
            </button>
          ))}
        </div>
      </section>

      <section className="closing section-pad">
        <p className="eyebrow light">With all our love</p>
        <p className="closing-script">See you in Mabini</p>
        <h2>Johnlery <span>&amp;</span> Donna</h2>
        <div className="closing-date"><i />18 · 12 · 2026<i /></div>
        <a href="#top">Back to the beginning</a>
      </section>

      {selectedPhoto !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Enlarged wedding portrait">
          <button className="lightbox-close" type="button" onClick={() => setSelectedPhoto(null)} aria-label="Close photo">×</button>
          <div className="lightbox-photo">
            <Image src={gallery[selectedPhoto].src} alt={gallery[selectedPhoto].alt} fill unoptimized />
          </div>
          <p>{gallery[selectedPhoto].alt}</p>
        </div>
      )}
    </main>
  );
}
