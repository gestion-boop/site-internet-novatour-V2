import { useEffect, useState } from "react";
import { BedDouble, House, ShoppingBag, Utensils } from "lucide-react";
import { APP_URL } from "./data";

type PlaceFamily = "restaurant" | "stay" | "shop" | "pro";

/** Mêmes pictogrammes que les filtres de l'application NovaTour. */
export const familyIcons = {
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
    category: "Institut de bien-être",
    city: "Narbonne",
    coverUrl: "/stays/ariya-salon.webp",
    family: "shop",
    href: "https://app.novatour.fr/place/ariya-bien-etre-et-tradition?category=commerces&id=bcaf93c6-4286-4434-811e-862c09d70265",
    id: "fallback-ariya",
    logoUrl: "/partners/ariya.webp",
    title: "Ariya",
  },
  {
    category: "Hébergement",
    city: "Le Somail",
    coverUrl: "/occitanie-village.webp",
    family: "stay",
    href: APP_URL,
    id: "fallback-stay",
    logoUrl: "/novatour-logo.png",
    title: "Parenthèse au bord de l’eau",
  },
  {
    category: "Commerces",
    city: "Narbonne-Plage",
    coverUrl: "/occitanie-marina.webp",
    family: "shop",
    href: APP_URL,
    id: "fallback-coast",
    logoUrl: "/novatour-logo.png",
    title: "Comptoir du littoral",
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
        if (payload.places && payload.places.length > 0) setPlaces(payload.places);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("[NovaTour] Impossible d’actualiser les nouveautés", error);
        }
      }
    }

    void refreshPlaces();
    // Les mises à jour du back-office apparaissent dès que l'onglet redevient actif.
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
    <div className="places" aria-live="polite">
      {places.map((place) => (
        <PlaceCard
          key={place.id}
          href={place.href}
          external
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
  );
}

export function PlaceCard({
  href,
  external,
  title,
  city,
  category,
  family,
  coverUrl,
  logoUrl,
  description,
}: {
  href: string;
  external?: boolean;
  title: string;
  city: string;
  category: string;
  family?: PlaceFamily | null;
  coverUrl: string | null;
  logoUrl?: string | null;
  description?: string | null;
}) {
  const FamilyIcon = family ? familyIcons[family] : null;
  return (
    <a className="place" href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
      <figure className="place__media">
        {coverUrl ? (
          <img alt="" loading="lazy" decoding="async" width="640" height="400" src={coverUrl} />
        ) : (
          <span className="place__empty" aria-hidden="true" />
        )}
        <span className="place__badge">360°</span>
        {logoUrl ? (
          <img alt={`Logo ${title}`} className="place__logo" loading="lazy" src={logoUrl} />
        ) : null}
      </figure>
      <div className="place__body">
        <p className="place__cat">
          {FamilyIcon ? <FamilyIcon aria-hidden="true" /> : null}
          {category} · {city}
        </p>
        <h3>{title}</h3>
        {description ? <p className="place__desc">{description}</p> : null}
        <span className="place__cta">Visiter en immersion →</span>
      </div>
    </a>
  );
}
