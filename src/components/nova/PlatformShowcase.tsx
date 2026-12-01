import { useEffect, useRef, useState } from "react";
import { Compass, Eye, FileText, CalendarCheck, ArrowUpRight } from "lucide-react";
import { APP_URL } from "./data";

/** Les quatre temps de l'expérience NovaTour (uniquement des fonctions existantes). */
const FEATURES = [
  {
    icon: Compass,
    title: "Découverte des établissements",
    text: "Restaurants, hébergements, commerces et professionnels réunis, avec recherche et filtres.",
  },
  {
    icon: Eye,
    title: "Navigation dans la visite 360°",
    text: "On tourne autour de soi, on passe de pièce en pièce, comme sur place.",
  },
  {
    icon: FileText,
    title: "Consultation des informations",
    text: "Description, galerie, coordonnées et liens du lieu, dans la même visite.",
  },
  {
    icon: CalendarCheck,
    title: "Coordonnées et réservation",
    text: "On contacte l'établissement ou on réserve sur sa plateforme habituelle.",
  },
] as const;

/** Smartphone réaliste + tablette, avec de vraies captures de NovaTour et de visites publiées. */
export function PlatformShowcase() {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = root.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.3,
    });
    io.observe(node);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setStep((value) => (value + 1) % FEATURES.length), 4600);
    return () => window.clearInterval(id);
  }, [paused, visible]);

  return (
    <section
      className="section showcase reveal"
      id="plateforme"
      ref={root}
      aria-labelledby="showcase-title"
    >
      <div className="showcase__copy">
        <p className="eyebrow">La plateforme</p>
        <h2 id="showcase-title">
          L’expérience NovaTour, <em>en direct</em>
        </h2>
        <p className="lead">
          Une interface simple, pensée pour le téléphone. Voici ce que vit un visiteur, de la
          découverte au contact.
        </p>
        <ol
          className="showcase__list"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {FEATURES.map((feature, index) => (
            <li key={feature.title}>
              <button
                type="button"
                className={index === step ? "is-active" : undefined}
                aria-current={index === step ? "true" : undefined}
                onClick={() => setStep(index)}
              >
                <span className="showcase__ico">
                  <feature.icon aria-hidden="true" />
                </span>
                <span>
                  <strong>{feature.title}</strong>
                  <small>{feature.text}</small>
                </span>
                <i aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
        <a className="btn btn--primary" href={APP_URL} target="_blank" rel="noreferrer">
          Ouvrir la plateforme <ArrowUpRight aria-hidden="true" />
        </a>
      </div>

      <div className="devices" aria-hidden="true">
        <div className="tablet">
          <div className="tablet__screen">
            <img
              src="/stays/ariya-salon.webp"
              alt=""
              loading="lazy"
              decoding="async"
              width="2000"
              height="785"
            />
            <span className="tablet__badge">360°</span>
          </div>
        </div>
        <div className="phone" data-step={step}>
          <span className="phone__notch" />
          <div className="phone__screen">
            <img
              className="scene scene--home"
              src="/app-home.webp"
              alt=""
              loading="lazy"
              decoding="async"
              width="764"
              height="1536"
            />
            <img
              className="scene scene--tour"
              src="/stays/jonquieres-chambre.webp"
              alt=""
              loading="lazy"
              decoding="async"
              width="693"
              height="1400"
            />
            <div className="scene scene--info">
              <img
                src="/stays/le-cosy-mobile.webp"
                alt=""
                loading="lazy"
                decoding="async"
                width="693"
                height="1400"
              />
              <span className="ring" style={{ left: "15.9%", top: "95.5%" }} />
            </div>
            <div className="scene scene--book">
              <img
                src="/stays/le-cosy-mobile.webp"
                alt=""
                loading="lazy"
                decoding="async"
                width="693"
                height="1400"
              />
              <span className="ring" style={{ left: "67.1%", top: "92.9%" }} />
              <span className="phone__book">
                <img src="/stays/airbnb-logo.png" alt="" width="60" height="20" />
                <img src="/stays/booking-logo.png" alt="" width="60" height="20" />
              </span>
            </div>
          </div>
        </div>
        <span className="devices__glow" />
      </div>
    </section>
  );
}
