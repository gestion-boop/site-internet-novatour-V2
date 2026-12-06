import { useEffect, useRef, useState, type ReactNode } from "react";
import { CATALOG_CATEGORIES, catalogHref, isCatalogCategory } from "@/lib/catalog-categories";
import { ArrowUpRight, BedDouble, House, Luggage, Pause, Play, ShoppingBag, SkipForward, Utensils } from "lucide-react";

const places = [
  {
    "title": "Au Bureau Narbonne",
    "category": "restaurants",
    "label": "Restaurant · Narbonne",
    "href": "https://app.novatour.fr/place/au-bureau-narbonne?id=533d6d55-f8b3-44a4-a4b5-7424c38ac266",
    "image": "https://novatour.s3.fr-par.scw.cloud/production/place/cover/533d6d55-f8b3-44a4-a4b5-7424c38ac266.jpg",
    "position": "center 49%",
    "logo": "https://novatour.s3.fr-par.scw.cloud/production/business/logo/8943d43e-66b5-4215-94c2-528fb5096ed3.jpg"
  },
  {
    "title": "Wigwam & Spa · Camping Figurotta",
    "category": "hebergements",
    "label": "Hébergement insolite · Bizanet",
    "href": "https://app.novatour.fr/place/le-wigwam-spa?id=01be85ad-cffd-4346-9f4a-97726eb493dc",
    "image": "https://novatour.s3.fr-par.scw.cloud/production/place/cover/01be85ad-cffd-4346-9f4a-97726eb493dc.jpg",
    "position": "center",
    "logo": "https://novatour.s3.fr-par.scw.cloud/production/business/logo/a65cd5dc-1588-45d1-a7b7-00230340de91.jpg"
  },
  {
    "title": "Ariya · Bien-être et Tradition",
    "category": "commerces",
    "label": "Institut de bien-être · Narbonne",
    "href": "https://app.novatour.fr/place/ariya-bien-etre-et-tradition?id=bcaf93c6-4286-4434-811e-862c09d70265",
    "image": "/stays/ariya-salon.webp",
    "position": "center",
    "logo": "/partners/ariya.webp"
  },
  {
    "title": "ImmoSphera",
    "category": "professionnels",
    "label": "Agence immobilière · Narbonne",
    "href": "https://app.novatour.fr/place/agence-immosphera?category=professionnels&id=36246b5e-be3e-41a8-8de5-13823d06ac94",
    "image": "/stays/immosphera-salon.webp",
    "position": "center",
    "logo": "/partners/immosphera.webp"
  },
  {
    "title": "Côte du Midi · Le Somail",
    "category": "tourismes",
    "label": "Office de tourisme · Le Somail",
    "href": "https://app.novatour.fr/place/office-de-tourisme-le-somail?id=70a5c9f6-6114-449c-a635-fcdefbb9ac8f",
    "image": "https://novatour.s3.fr-par.scw.cloud/production/place/cover/70a5c9f6-6114-449c-a635-fcdefbb9ac8f_60fe.jpg",
    "position": "center",
    "logo": "/partners/cote-du-midi.webp"
  }
];
const categories = [
  ["restaurants", "Restaurants", Utensils],
  ["hebergements", "Hébergements", BedDouble],
  ["commerces", "Commerces", ShoppingBag],
  ["professionnels", "Professionnels", House],
  ["tourismes", "Tourismes", Luggage],
] as const;
const DELAY = 6200;

export function HeroPlaces({ children }: { children: ReactNode }) {
  const [frame, setFrame] = useState({current: 0, previous: -1});
  const [requested, setRequested] = useState([0]);
  const initialImage = useRef<HTMLImageElement>(null);
  const [imageStates, setImageStates] = useState<Partial<Record<number, 'loaded' | 'error'>>>({});
  const [playing, setPlaying] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(true);
  const selected = places[frame.current];
  const photoState = imageStates[frame.current];
  const nextIndex = (frame.current + 1) % places.length;
  const canAdvance = places.length > 1;

  const enterPlace = (index: number) => {
    setRequested(keys => keys.includes(index) ? keys : [...keys, index]);
    setFrame(active => index === active.current ? active : {current: index, previous: active.current});
  };

  useEffect(() => {
    // The server-rendered image may finish before React attaches its load event.
    const cover = initialImage.current;
    if (cover?.complete) {
      setImageStates(states => states[0] ? states : {...states, 0: cover.naturalWidth ? "loaded" : "error"});
    }
    const preference = window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 720px)");
    const syncPreference = () => setPlaying(!preference.matches);
    const syncVisibility = () => setVisible(!document.hidden);
    syncPreference();
    syncVisibility();
    preference.addEventListener("change", syncPreference);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      preference.removeEventListener("change", syncPreference);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  useEffect(() => {
    if (!playing || hovering || !visible || !canAdvance || nextIndex === frame.current) return;
    const timer = window.setTimeout(() => setRequested(keys => keys.includes(nextIndex) ? keys : [...keys, nextIndex]), 900);
    const advance = window.setTimeout(() => enterPlace(nextIndex), DELAY);
    return () => { window.clearTimeout(timer); window.clearTimeout(advance); };
  }, [frame.current, nextIndex, playing, hovering, visible, canAdvance]);

  const showPlace = (index: number) => {
    if (index < 0) return;
    setPlaying(false);
    enterPlace(index);
  };


  return (
    <section className="hero hero--video hero--featured hero--places" id="accueil">
      <div className="hero-places-backdrop" aria-hidden="true">
        {places.map((place, index) => requested.includes(index) && imageStates[index] !== "error" ? (
          <img
            alt=""
            key={place.href}
            src={place.image}
            data-hero-place={index}
            ref={index === 0 ? initialImage : undefined}
            className={index === frame.current && (index === 0 || imageStates[index] === "loaded") ? "is-current"
              : index === frame.previous && photoState === "loaded" && imageStates[index] === "loaded" ? "is-previous" : ""}
            style={{objectPosition: place.position}}
            fetchPriority={index === 0 ? "high" : "low"}
            decoding="async"
            onLoad={() => setImageStates(states => states[index] === "loaded" ? states : {...states, [index]: "loaded"})}
            onError={() => setImageStates(states => states[index] === "error" ? states : {...states, [index]: "error"})}
          />
        ) : null)}
      </div>
      {children}
      <div className="hero-place-categories" role="group" aria-label="Catégories de visites">
        {categories.map(([key, label, Icon]) => (
          <button key={key} type="button" aria-pressed={selected.category === key}
            onClick={() => showPlace(places.findIndex(place => place.category === key))}>
            <Icon aria-hidden="true" size={18} />
            {label}
          </button>
        ))}
      </div>
      <div className="hero-place-controls" onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)} onFocus={() => setHovering(true)} onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHovering(false);
      }}>
        <div className="hero-place-details">
        <a className="hero-place-current" href={selected.href} target="_blank" rel="noreferrer" aria-live={playing && canAdvance ? "off" : "polite"}>
          <span className="hero-place-brand">
            <img className="hero-place-logo" src={selected.logo} alt="" width={50} height={50} decoding="async" />
            <span className="hero-place-brand-copy">
              <small>{selected.label}</small>
              <strong>{selected.title}</strong>
              {photoState !== "loaded" && (
                <span className="hero-place-photo-status">
                  {photoState === "error" ? "Photo indisponible" : "Chargement de la photo…"}
                </span>
              )}
            </span>
          </span>
          <span className="hero-place-action">Ouvrir la visite 360° <ArrowUpRight aria-hidden="true" size={20} /></span>
        </a>
        {isCatalogCategory(selected.category) && (
          <a className="hero-catalog-link" href={catalogHref(selected.category)}>
            {CATALOG_CATEGORIES[selected.category].browse} <span aria-hidden="true">→</span>
          </a>
        )}
        </div>
        <div className="hero-place-buttons">
          <button type="button" disabled={!canAdvance} onClick={() => setPlaying(!playing)} aria-label={playing ? "Mettre le défilement en pause" : "Lancer le défilement"}>
            {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          </button>
          <button type="button" disabled={!canAdvance} onClick={() => showPlace(nextIndex)} aria-label="Voir le lieu suivant">
            <SkipForward aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
