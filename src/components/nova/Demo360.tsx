import { useEffect, useState } from "react";
import { Maximize2, Minimize2, MousePointer2, Image as ImageIcon, Orbit } from "lucide-react";
import { DEMO_TOUR_NAME, DEMO_TOUR_PAGE, DEMO_TOUR_URL } from "./data";

/**
 * Démonstration réelle : à gauche d'un clic une photo classique, de l'autre la même visite immersive.
 * Le lecteur n'est chargé qu'à la demande (aucun coût au chargement de la page).
 */
export function Demo360() {
  const [mode, setMode] = useState<"photo" | "tour">("photo");
  const [full, setFull] = useState(false);

  useEffect(() => {
    if (!full) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setFull(false);
    document.body.classList.add("menu-open");
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [full]);

  return (
    <section className="section demo reveal" id="demo" aria-labelledby="demo-title">
      <div className="demo__copy">
        <p className="eyebrow">Démonstration 360°</p>
        <h2 id="demo-title">
          Une photo montre. Une visite <em>fait vivre</em>.
        </h2>
        <p className="lead">
          Comparez une photographie classique et une vraie visite NovaTour : on regarde partout, on
          se déplace, on ressent le lieu avant d’y aller.
        </p>
        <div className="demo__switch" role="tablist" aria-label="Type de contenu">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "photo"}
            onClick={() => setMode("photo")}
          >
            <ImageIcon aria-hidden="true" /> Photo classique
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "tour"}
            onClick={() => setMode("tour")}
          >
            <Orbit aria-hidden="true" /> Visite NovaTour
          </button>
        </div>
        <p className="demo__hint">
          <MousePointer2 aria-hidden="true" /> Dans la visite, glissez pour regarder autour de vous.
        </p>
        <a className="link" href={DEMO_TOUR_PAGE} target="_blank" rel="noreferrer">
          Voir la fiche sur NovaTour →
        </a>
      </div>

      <div className={`demo__stage${full ? " is-full" : ""}`}>
        {mode === "photo" ? (
          <img
            className="demo__photo"
            src="/stays/ariya-salon.webp"
            alt={`Photographie de ${DEMO_TOUR_NAME}`}
            loading="lazy"
            decoding="async"
            width="2000"
            height="785"
          />
        ) : (
          <iframe
            className="demo__frame"
            src={DEMO_TOUR_URL}
            title={`Visite immersive — ${DEMO_TOUR_NAME}`}
            loading="lazy"
            allow="fullscreen; accelerometer; gyroscope; xr-spatial-tracking"
            allowFullScreen
          />
        )}
        <span className="demo__tag">{mode === "photo" ? "Photo" : "Visite 360° interactive"}</span>
        {mode === "photo" ? (
          <button type="button" className="demo__play" onClick={() => setMode("tour")}>
            <Orbit aria-hidden="true" /> Lancer la visite 360°
          </button>
        ) : null}
        <button
          type="button"
          className="demo__full"
          onClick={() => {
            setMode("tour");
            setFull((value) => !value);
          }}
          aria-label={full ? "Quitter le plein écran" : "Afficher en plein écran"}
        >
          {full ? <Minimize2 aria-hidden="true" /> : <Maximize2 aria-hidden="true" />}
          <span>{full ? "Fermer" : "Plein écran"}</span>
        </button>
      </div>
    </section>
  );
}
