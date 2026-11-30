import { Page, SiteFooter, SiteHeader } from "./Layout";
import { PlaceCard } from "./LatestPlaces";
import type { Place } from "@/lib/novatour-places";

export function LieuxIndexPage({ places }: { places: Place[] }) {
  return (
    <Page className="lieux">
      <SiteHeader active="lieux" />

      <section className="pagehead">
        <p className="eyebrow">NovaTour</p>
        <h1>Tous les lieux à visiter en 360°</h1>
        <p>
          Restaurants, hébergements, commerces et professionnels d’Occitanie : parcourez chaque
          établissement en visite immersive avant même d’y mettre les pieds.
        </p>
      </section>

      <section className="section section--flush">
        {places.length > 0 ? (
          <div className="places places--wide">
            {places.map((place) => (
              <PlaceCard
                key={place.id}
                href={`/lieux/${place.slug}`}
                title={place.title}
                city={place.city}
                category={place.category}
                family={place.family}
                coverUrl={place.coverUrl}
                logoUrl={place.logoUrl}
                description={place.description}
              />
            ))}
          </div>
        ) : (
          <p className="empty">
            Les lieux publiés sont momentanément indisponibles. Revenez bientôt, ou explorez-les
            directement sur{" "}
            <a href="https://app.novatour.fr" target="_blank" rel="noreferrer">
              NovaTour
            </a>
            .
          </p>
        )}
      </section>

      <SiteFooter />
    </Page>
  );
}
