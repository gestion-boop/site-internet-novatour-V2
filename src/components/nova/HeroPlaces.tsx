import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Pause, Play, SkipForward } from "lucide-react";

const places = [
  {
    "title": "Au Bureau Narbonne",
    "category": "restaurants",
    "label": "Restaurant · Narbonne",
    "href": "https://app.novatour.fr/place/au-bureau-narbonne?id=533d6d55-f8b3-44a4-a4b5-7424c38ac266",
    "image": "https://novatour.s3.fr-par.scw.cloud/production/place/cover/533d6d55-f8b3-44a4-a4b5-7424c38ac266.jpg",
    "position": "center 49%"
  },
  {
    "title": "Côte du Midi · Le Somail",
    "category": "tourisme",
    "label": "Office de tourisme · Le Somail",
    "href": "https://app.novatour.fr/place/office-de-tourisme-le-somail?id=70a5c9f6-6114-449c-a635-fcdefbb9ac8f",
    "image": "https://novatour.s3.fr-par.scw.cloud/production/place/cover/70a5c9f6-6114-449c-a635-fcdefbb9ac8f_60fe.jpg",
    "position": "center"
  },
  {
    "title": "Wigwam & Spa · Camping Figurotta",
    "category": "insolite",
    "label": "Hébergement insolite · Bizanet",
    "href": "https://app.novatour.fr/place/le-wigwam-spa?id=01be85ad-cffd-4346-9f4a-97726eb493dc",
    "image": "https://novatour.s3.fr-par.scw.cloud/production/place/cover/01be85ad-cffd-4346-9f4a-97726eb493dc.jpg",
    "position": "center"
  },
  {
    "title": "Will’s Appart",
    "category": "appartements",
    "label": "Location saisonnière · Narbonne",
    "href": "https://app.novatour.fr/place/will-s-appart?category=h%C3%A9bergements&id=1d5351d4-8539-43ba-be0d-55dc12d9d3c6",
    "image": "https://novatour.s3.fr-par.scw.cloud/production/place/cover/1d5351d4-8539-43ba-be0d-55dc12d9d3c6.jpg",
    "position": "center 58%"
  },
  {
    "title": "Ariya · Bien-être et Tradition",
    "category": "commerces",
    "label": "Institut de bien-être · Narbonne",
    "href": "https://app.novatour.fr/place/ariya-bien-etre-et-tradition?id=bcaf93c6-4286-4434-811e-862c09d70265",
    "image": "/stays/ariya-salon.webp",
    "position": "center"
  }
];
const categories = [
  ["all", "Tous"],
  ["appartements", "Appartements"],
  ["commerces", "Commerces"],
  ["tourisme", "Tourisme"],
  ["restaurants", "Restaurants"],
  ["insolite", "Insolite"],
] as const;
type Category = (typeof categories)[number][0];
const DELAY = 6200;

export function HeroPlaces({ children }: { children: ReactNode }) {
  const [frame, setFrame] = useState({current: 0, previous: -1});
  const [ready, setReady] = useState([0]);
  const [playing, setPlaying] = useState(false);
  const [category, setCategory] = useState<Category>("all");
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(true);
  const failed = useRef(new Set<number>());
  const selection = useRef(0);
  const selected = places[frame.current];
  const available = places.flatMap((place, i) =>
    (category === "all" || place.category === category) && !failed.current.has(i) ? [i] : [],
  );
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

  const showPlace = (index: number, nextCategory: Category = category) => {
    const request = ++selection.current;
    setPlaying(false);
    if (index < 0 || index === frame.current) {
      setCategory(nextCategory);
      return;
    }
    setReady(keys => keys.includes(index) ? keys : [...keys, index]);
    const image = new Image();
    const go = () => {
      if (request !== selection.current) return;
      setCategory(nextCategory);
      setFrame(active => ({current: index, previous: active.current}));
    };
    image.onload = go;
    image.src = places[index].image;
    if (image.complete && image.naturalWidth) {
      image.onload = null;
      go();
    }
  };

  const selectCategory = (nextCategory: Category) => {
    if (nextCategory === "all" || nextCategory === selected.category) {
      showPlace(frame.current, nextCategory);
      return;
    }
    const index = places.findIndex((place, i) => place.category === nextCategory && !failed.current.has(i));
    if (index >= 0) showPlace(index, nextCategory);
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
        {categories.map(([key, label]) => (
          <button key={key} type="button" aria-pressed={category === key} onClick={() => selectCategory(key)}>
            {label}
          </button>
        ))}
      </div>
      <div className="hero-place-controls" onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)} onFocus={() => setHovering(true)} onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHovering(false);
      }}>
        <a className="hero-place-current" href={selected.href} target="_blank" rel="noreferrer" aria-live={playing && canAdvance ? "off" : "polite"}>
          <small>{selected.label}</small>
          <strong>{selected.title}</strong>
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
