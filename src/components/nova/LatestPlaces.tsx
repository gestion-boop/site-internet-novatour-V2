import { useEffect, useState } from "react";
import { BedDouble, House, ShoppingBag, Utensils } from "lucide-react";

type PlaceFamily = "restaurant" | "stay" | "shop" | "pro";

/** Mêmes pictogrammes que les filtres de l'application NovaTour. */
const familyIcons = {
  pro: House,
  restaurant: Utensils,
  shop: ShoppingBag,
  stay: BedDouble,
} as const;

type FeaturedPlace = {
  category: string;
  city: string;
  coverUrl: string | null;
  description?: string | null;
  family?: PlaceFamily | null;
  href: string;
  id: string;
  logoUrl?: string | null;
  title: string;
};

const fallbackPlaces: FeaturedPlace[] = [
  {
    category: "Restaurant",
    city: "Narbonne",
    coverUrl: "https://novatour.s3.fr-par.scw.cloud/production/place/cover/533d6d55-f8b3-44a4-a4b5-7424c38ac266.jpg",
    family: "restaurant",
    href: "https://app.novatour.fr/place/au-bureau-narbonne?id=533d6d55-f8b3-44a4-a4b5-7424c38ac266",
    id: "533d6d55-f8b3-44a4-a4b5-7424c38ac266",
    logoUrl: "https://novatour.s3.fr-par.scw.cloud/production/business/logo/8943d43e-66b5-4215-94c2-528fb5096ed3.jpg",
    title: "Au Bureau Narbonne",
  },
  {
    category: "Hébergement insolite",
    city: "Bizanet",
    coverUrl: "https://novatour.s3.fr-par.scw.cloud/production/place/cover/01be85ad-cffd-4346-9f4a-97726eb493dc.jpg",
    family: "stay",
    href: "https://app.novatour.fr/place/le-wigwam-spa?id=01be85ad-cffd-4346-9f4a-97726eb493dc",
    id: "01be85ad-cffd-4346-9f4a-97726eb493dc",
    logoUrl: "https://novatour.s3.fr-par.scw.cloud/production/business/logo/a65cd5dc-1588-45d1-a7b7-00230340de91.jpg",
    title: "Le Wigwam & spa",
  },
  {
    category: "Office de tourisme",
    city: "Le Somail",
    coverUrl: "https://novatour.s3.fr-par.scw.cloud/production/place/cover/70a5c9f6-6114-449c-a635-fcdefbb9ac8f_60fe.jpg",
    family: "pro",
    href: "https://app.novatour.fr/place/office-de-tourisme-le-somail?id=70a5c9f6-6114-449c-a635-fcdefbb9ac8f",
    id: "70a5c9f6-6114-449c-a635-fcdefbb9ac8f",
    logoUrl: "https://novatour.s3.fr-par.scw.cloud/production/business/logo/2fc0156c-4848-4551-a893-85c549e2189b.jpg",
    title: "Office de Tourisme - Le Somail",
  },
];

export function LatestPlaces() {
  const [places, setPlaces] = useState(fallbackPlaces);

  useEffect(() => {
    const controller = new AbortController();

    async function refreshPlaces() {
      try {
        const response = await fetch(`/api/latest-places?t=${Date.now()}`, {
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) return;

        const payload = (await response.json()) as { places?: FeaturedPlace[] };
        if (payload.places && payload.places.length > 0) {
          setPlaces(payload.places);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("[NovaTour] Impossible d’actualiser les nouveautés", error);
        }
      }
    }

    void refreshPlaces();

    // Re-synchronise dès que l'onglet redevient actif : les mises à jour faites
    // côté back-office NovaTour apparaissent sans avoir à vider le cache.
    const onVisible = () => {
      if (document.visibilityState === "visible") void refreshPlaces();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", onVisible);

    return () => {
      controller.abort();
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", onVisible);
    };
  }, []);

  return (
    <div className="places-grid" aria-live="polite">
      {places.map((place) => {
        const FamilyIcon = place.family ? familyIcons[place.family] : null;
        return (
          <a
            className="place-card"
            href={place.href}
            key={place.id}
            target="_blank"
            rel="noreferrer"
          >
            <figure className="place-card__media">
              {place.coverUrl ? (
                <img alt="" className="place-card__cover" loading="lazy" src={place.coverUrl} />
              ) : (
                <span className="place-card__cover place-card__cover--empty" aria-hidden="true" />
              )}
              <span className="place-card__badge">360°</span>
              {place.logoUrl ? (
                <img
                  alt={`Logo ${place.title}`}
                  className="place-card__logo"
                  loading="lazy"
                  src={place.logoUrl}
                />
              ) : null}
            </figure>
            <div className="place-card__body">
              <p className="place-card__category">
                {FamilyIcon ? <FamilyIcon aria-hidden="true" /> : null}
                {place.category}
              </p>
              <h3 className="place-card__title">{place.title}</h3>
              <p className="place-card__city">{place.city}</p>
              <p className="place-card__desc">{place.description ?? ""}</p>
              <span className="place-card__cta">
                Visiter en immersion <span aria-hidden="true">→</span>
              </span>
            </div>
          </a>
        );
      })}
    </div>
  );
}
