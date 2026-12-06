import { useEffect, useRef, useState, type ReactNode } from "react";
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
  const [ready, setReady] = useState([0]);
  const [playing, setPlaying] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(true);
  const failed = useRef(new Set<number>());
  const selection = useRef(0);
  const selected = places[frame.current];
  const available = places.flatMap((_, i) => failed.current.has(i) ? [] : [i]);
  const canAdvance = available.length > 1;
  const nextIndex = available.find(i => i > frame.current) ?? available[0] ?? -1;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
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
    const timer = window.setTimeout(() => setReady((keys) => keys.includes(nextIndex) ? keys : [...keys, nextIndex]), 900);
    const advance = window.setTimeout(() => {
      const image = document.querySelector<HTMLImageElement>(`[data-hero-place="${nextIndex}"]`);
      if (image?.complete && image.naturalWidth) {
        setFrame({current: nextIndex, previous: frame.current});
      }
    }, DELAY);
    return () => { window.clearTimeout(timer); window.clearTimeout(advance); };
  }, [frame.current, nextIndex, playing, hovering, visible, canAdvance]);

  const showPlace = (index: number) => {
    const request = ++selection.current;
    setPlaying(false);
    if (index < 0 || index === frame.current) return;
    setReady(keys => keys.includes(index) ? keys : [...keys, index]);
    const image = new Image();
    const go = () => {
      if (request !== selection.current) return;
      setFrame(active => ({current: index, previous: active.current}));
    };
    image.onload = go;
    image.src = places[index].image;
    if (image.complete && image.naturalWidth) {
      image.onload = null;
      go();
    }
  };


  return (
    <section className="hero hero--video hero--featured hero--places" id="accueil">
      <div className="hero-places-backdrop" aria-hidden="true">
        {places.map((place, index) => ready.includes(index) ? (
          <img
            alt=""
            key={place.href}
            src={place.image}
            data-hero-place={index}
            className={index === frame.current ? "is-current" : index === frame.previous ? "is-previous" : ""}
            style={{objectPosition: place.position}}
            fetchPriority={index === 0 ? "high" : "low"}
            decoding="async"
            onError={() => { failed.current.add(index); setReady((keys) => keys.filter((i) => i !== index)); }}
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
        <a className="hero-place-current" href={selected.href} target="_blank" rel="noreferrer" aria-live={playing && canAdvance ? "off" : "polite"}>
          <span className="hero-place-brand">
            <img className="hero-place-logo" src={selected.logo} alt="" width={50} height={50} decoding="async" />
            <span className="hero-place-brand-copy">
              <small>{selected.label}</small>
              <strong>{selected.title}</strong>
            </span>
          </span>
          <span className="hero-place-action">Ouvrir la visite 360° <ArrowUpRight aria-hidden="true" size={20} /></span>
        </a>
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
