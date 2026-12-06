import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Pause, Play, SkipForward } from "lucide-react";

const places = [
  {
    "title": "Au Bureau Narbonne",
    "label": "Restaurant · Narbonne",
    "href": "https://app.novatour.fr/place/au-bureau-narbonne?id=533d6d55-f8b3-44a4-a4b5-7424c38ac266",
    "image": "https://novatour.s3.fr-par.scw.cloud/production/place/cover/533d6d55-f8b3-44a4-a4b5-7424c38ac266.jpg",
    "position": "center 49%"
  },
  {
    "title": "Côte du Midi · Le Somail",
    "label": "Office de tourisme · Le Somail",
    "href": "https://app.novatour.fr/place/office-de-tourisme-le-somail?id=70a5c9f6-6114-449c-a635-fcdefbb9ac8f",
    "image": "https://novatour.s3.fr-par.scw.cloud/production/place/cover/70a5c9f6-6114-449c-a635-fcdefbb9ac8f_60fe.jpg",
    "position": "center"
  },
  {
    "title": "Wigwam & Spa · Camping Figurotta",
    "label": "Hébergement insolite · Bizanet",
    "href": "https://app.novatour.fr/place/le-wigwam-spa?id=01be85ad-cffd-4346-9f4a-97726eb493dc",
    "image": "https://novatour.s3.fr-par.scw.cloud/production/place/cover/01be85ad-cffd-4346-9f4a-97726eb493dc.jpg",
    "position": "center"
  },
  {
    "title": "Will’s Appart",
    "label": "Location saisonnière · Narbonne",
    "href": "https://app.novatour.fr/place/will-s-appart?category=h%C3%A9bergements&id=1d5351d4-8539-43ba-be0d-55dc12d9d3c6",
    "image": "https://novatour.s3.fr-par.scw.cloud/production/place/cover/1d5351d4-8539-43ba-be0d-55dc12d9d3c6.jpg",
    "position": "center 58%"
  },
  {
    "title": "Ariya · Bien-être et Tradition",
    "label": "Institut de bien-être · Narbonne",
    "href": "https://app.novatour.fr/place/ariya-bien-etre-et-tradition?id=bcaf93c6-4286-4434-811e-862c09d70265",
    "image": "/stays/ariya-salon.webp",
    "position": "center"
  }
];
const DELAY = 6200;

export function HeroPlaces({ children }: { children: ReactNode }) {
  const [frame, setFrame] = useState({current: 0, previous: -1});
  const [ready, setReady] = useState([0]);
  const [playing, setPlaying] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(true);
  const failed = useRef(new Set<number>());
  const selected = places[frame.current];
  const next = places.findIndex((_, i) => i > frame.current && !failed.current.has(i));
  const nextIndex = next >= 0 ? next : places.findIndex((_, i) => !failed.current.has(i));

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
    if (!playing || hovering || !visible || nextIndex === frame.current || nextIndex < 0) return;
    const timer = window.setTimeout(() => setReady((keys) => keys.includes(nextIndex) ? keys : [...keys, nextIndex]), 900);
    const advance = window.setTimeout(() => {
      const image = document.querySelector<HTMLImageElement>(`[data-hero-place="${nextIndex}"]`);
      if (image?.complete && image.naturalWidth) {
        setFrame({current: nextIndex, previous: frame.current});
      }
    }, DELAY);
    return () => { window.clearTimeout(timer); window.clearTimeout(advance); };
  }, [frame.current, nextIndex, playing, hovering, visible]);

  const advanceManually = () => {
    if (nextIndex < 0 || nextIndex === frame.current) return;
    setPlaying(false);
    setReady((keys) => keys.includes(nextIndex) ? keys : [...keys, nextIndex]);
    const image = new Image();
    const go = () => setFrame((active) => ({current: nextIndex, previous: active.current}));
    image.onload = go;
    image.src = places[nextIndex].image;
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
      <div className="hero-place-controls" onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)} onFocus={() => setHovering(true)} onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHovering(false);
      }}>
        <a className="hero-place-current" href={selected.href} target="_blank" rel="noreferrer" aria-live={playing ? "off" : "polite"}>
          <small>{selected.label}</small>
          <strong>{selected.title}</strong>
          <span className="hero-place-action">Ouvrir la visite 360° <ArrowUpRight aria-hidden="true" size={20} /></span>
        </a>
        <div className="hero-place-buttons">
          <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? "Mettre le défilement en pause" : "Lancer le défilement"}>
            {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          </button>
          <button type="button" onClick={advanceManually} aria-label="Voir le lieu suivant">
            <SkipForward aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
