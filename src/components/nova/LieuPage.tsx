import { MapPin, Orbit } from "lucide-react";
import { Page, SiteFooter, SiteHeader } from "./Layout";
import { familyIcons } from "./LatestPlaces";
import { APP_URL } from "./data";
import type { Place } from "@/lib/novatour-places";

export function LieuPage({ place }: { place: Place }) {
  const FamilyIcon = place.family ? familyIcons[place.family] : MapPin;

  return (
    <Page className="lieu">
      <SiteHeader active="lieux" />

      <section className="pagehead pagehead--split">
        <div>
          <a className="back" href="/lieux">
            ← Tous les lieux
          </a>
          <p className="eyebrow">
            <FamilyIcon aria-hidden="true" /> {place.category}
          </p>
          <h1>{place.title}</h1>
          <p className="lieu__city">
            <MapPin aria-hidden="true" /> {place.city}
          </p>
          <a className="btn btn--primary" href={place.tourHref} target="_blank" rel="noreferrer">
            Visiter en immersion 360°
          </a>
        </div>
        {place.coverUrl ? (
          <div className="pagehead__visual">
            <img src={place.coverUrl} alt="" loading="eager" />
            {place.logoUrl ? (
              <img className="pagehead__logo" src={place.logoUrl} alt={`Logo ${place.title}`} />
            ) : null}
          </div>
        ) : null}
      </section>

      <section className="section section--flush lieu__body">
        <div>
          <h2>À propos de {place.title}</h2>
          <p>
            {place.description ??
              `${place.title} fait partie des lieux référencés gratuitement sur NovaTour. Explorez-en chaque espace en visite immersive à 360°, avant même d’y mettre les pieds.`}
          </p>
          <ul className="facts">
            <li>
              <FamilyIcon aria-hidden="true" />
              <span>
                <strong>Catégorie</strong>
                {place.category}
              </span>
            </li>
            <li>
              <MapPin aria-hidden="true" />
              <span>
                <strong>Localisation</strong>
                {place.city}
              </span>
            </li>
            <li>
              <Orbit aria-hidden="true" />
              <span>
                <strong>Visite 360°</strong>
                Gratuite, sans inscription
              </span>
            </li>
          </ul>
        </div>
        <aside className="card lieu__panel">
          <h3>Découvrez {place.title} comme si vous y étiez</h3>
          <p>
            Une visite immersive à 360°, créée par NovaVisio et diffusée gratuitement sur NovaTour :
            explorez chaque espace avant même de pousser la porte.
          </p>
          <a className="btn btn--dark" href={place.tourHref} target="_blank" rel="noreferrer">
            Ouvrir la visite 360°
          </a>
          <a className="link" href={APP_URL} target="_blank" rel="noreferrer">
            Découvrir d’autres lieux →
          </a>
        </aside>
      </section>

      <SiteFooter />
    </Page>
  );
}
