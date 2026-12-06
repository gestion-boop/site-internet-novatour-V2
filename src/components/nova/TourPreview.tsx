import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Compass as CompassIcon, MapPin } from "lucide-react";

const AUTOPLAY_DELAY = 20000;

type Tour = {
  alt: string;
  city: string;
  href: string;
  id: string;
  image: string;
  kind: string;
  title: string;
};

/** Aperçus 360° : un exemple par type de lieu, pour montrer la diversité de NovaTour. */
const tours: Tour[] = [
  {
    alt: "La cascade et le bassin du restaurant La Cascade de Moussan",
    city: "Moussan",
    href: "https://app.novatour.fr/place/la-cascade-de-moussan?id=84f25fd1-8892-498e-aeda-d0c7f3480753",
    id: "cascade-de-moussan",
    image: "/stays/cascade-de-moussan.jpg",
    kind: "Restaurant",
    title: "La Cascade de Moussan",
  },
  {
    alt: "Vue de Le Wigwam & spa",
    city: "Bizanet",
    href: "https://app.novatour.fr/place/le-wigwam-spa?id=01be85ad-cffd-4346-9f4a-97726eb493dc",
    id: "01be85ad-cffd-4346-9f4a-97726eb493dc",
    image: "https://novatour.s3.fr-par.scw.cloud/production/place/cover/01be85ad-cffd-4346-9f4a-97726eb493dc.jpg",
    kind: "Hébergement insolite",
    title: "Le Wigwam & spa",
  },
  {
    alt: "Vue de La Mezzanine de Julie",
    city: "Narbonne",
    href: "https://app.novatour.fr/place/la-mezzanine-de-julie?id=d6d3efcd-6cf4-48d9-be98-6c5a500ff769",
    id: "d6d3efcd-6cf4-48d9-be98-6c5a500ff769",
    image: "https://novatour.s3.fr-par.scw.cloud/production/place/cover/d6d3efcd-6cf4-48d9-be98-6c5a500ff769.jpg",
    kind: "Hébergement",
    title: "La Mezzanine de Julie",
  },
  {
    alt: "Salon voûté de l’agence ImmoSphera en visite 360°",
    city: "Narbonne",
    href: "https://app.novatour.fr/place/agence-immosphera?category=professionnels&id=36246b5e-be3e-41a8-8de5-13823d06ac94",
    id: "immosphera",
    image: "/stays/immosphera-salon.webp",
    kind: "Professionnels",
    title: "ImmoSphera",
  },
  {
    alt: "Couloir zen de l’institut Ariya en visite 360°",
    city: "Narbonne",
    href: "https://app.novatour.fr/place/ariya-bien-etre-et-tradition?category=commerces&id=bcaf93c6-4286-4434-811e-862c09d70265",
    id: "ariya",
    image: "/stays/ariya-salon.webp",
    kind: "Institut de bien-être",
    title: "Ariya",
  },
];

/** L’aperçu d’accueil réutilise une image authentique et la fiche publique du lieu. */
export function HeroTourPreview() {
  const featured = tours[0];
  return (
    <a className="hero-featured-tour" href={featured.href} target="_blank" rel="noreferrer">
      <img src={featured.image} alt="" width="640" height="360" />
      <span className="hero-featured-tour__badge"><CompassIcon aria-hidden="true" /> Aperçu 360°</span>
      <span className="hero-featured-tour__caption">
        <span>
          <strong>{featured.title}</strong>
          <small>{featured.city} · {featured.kind}</small>
        </span>
        <span className="hero-featured-tour__action">Ouvrir la visite <ArrowUpRight aria-hidden="true" /></span>
      </span>
    </a>
  );
}

export function TourPreview({ onTourChange }: { onTourChange?: (tour: Tour) => void }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const tour = tours[index];

  const remainingRef = useRef(AUTOPLAY_DELAY);
  const startRef = useRef(0);

  const go = (delta: number) => {
    remainingRef.current = AUTOPLAY_DELAY;
    setIndex((current) => (current + delta + tours.length) % tours.length);
  };

  useEffect(() => {
    if (paused) {
      remainingRef.current -= Date.now() - startRef.current;
      return;
    }

    startRef.current = Date.now();
    const timer = window.setTimeout(() => {
      remainingRef.current = AUTOPLAY_DELAY;
      setIndex((current) => (current + 1) % tours.length);
    }, remainingRef.current);
    return () => window.clearTimeout(timer);
  }, [paused, index]);

  useEffect(() => {
    onTourChange?.(tour);
    // onTourChange identity isn't expected to change across renders.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tour]);

  return (
    <div
      className="tour-preview"
      aria-label="Aperçu d’une visite immersive 360°"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="tour-preview__bar">
        <span className="tour-preview__live">
          <span className="tour-preview__dot" aria-hidden="true" />
          Aperçu 360°
        </span>
        <span className="tour-preview__count">
          {index + 1} / {tours.length}
          <span className="tour-preview__clock" aria-hidden="true" key={index}>
            <span className={`tour-preview__clock-hand${paused ? " is-paused" : ""}`} />
          </span>
        </span>
      </div>

      <div className="tour-preview__stage">
        <img alt={tour.alt} className="tour-preview__image" key={tour.id} src={tour.image} />
        <span className="tour-preview__place">
          <MapPin aria-hidden="true" />
          {tour.city} · {tour.kind}
        </span>
        <a className="tour-preview__open" href={tour.href} target="_blank" rel="noreferrer">
          Ouvrir la visite 360°
        </a>
      </div>

      <div className="tour-preview__foot">
        <div>
          <strong>{tour.title}</strong>
          <span>Visite immersive dans l’application NovaTour</span>
        </div>
        <div className="tour-preview__nav">
          <button type="button" onClick={() => go(-1)} aria-label="Visite précédente">
            <ChevronLeft aria-hidden="true" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Visite suivante">
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
