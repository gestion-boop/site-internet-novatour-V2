import { isVitrinePlaceVisible, WILLS_APPART } from "./vitrine-place-visibility";
import type { CatalogCategory } from "./catalog-categories";

const API_URL = "https://api.novatour.fr/api/v1";
export const APP_URL = "https://app.novatour.fr";

export type PlaceFamily = "restaurant" | "stay" | "shop" | "pro";

export const FAMILY_LABELS: Record<PlaceFamily, string> = {
  restaurant: "Se restaurer",
  stay: "Hébergement",
  shop: "Commerces",
  pro: "Professionnels",
};

export type Place = {
  category: string;
  catalogCategory?: CatalogCategory | null;
  city: string;
  coverUrl: string | null;
  description: string | null;
  family: PlaceFamily | null;
  id: string;
  logoUrl: string | null;
  slug: string;
  title: string;
  tourHref: string;
};

type ApiPlace = {
  category: string[];
  city: string;
  cover_url: string;
  business_logo?: string;
  description?: string;
  place_name: string;
  place_uuid: string;
  published: boolean;
};

type ApiCategory = {
  category_uuid: string;
  name: string;
  sub_categories?: ApiCategory[];
};

export function slugify(value: string) {
  return (
    value
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "place"
  );
}

function flattenCategories(categories: ApiCategory[]) {
  const names = new Map<string, string>();
  const roots = new Map<string, string>();
  for (const category of categories) {
    names.set(category.category_uuid, category.name);
    roots.set(category.category_uuid, category.name);
    for (const subCategory of category.sub_categories ?? []) {
      names.set(subCategory.category_uuid, subCategory.name);
      roots.set(subCategory.category_uuid, category.name);
    }
  }
  return { names, roots };
}

/**
 * Famille d'établissement, alignée sur les quatre filtres de l'application
 * (Se restaurer, Hébergements, Commerces, Professionnels).
 */
function detectFamily(labels: (string | undefined)[]): PlaceFamily | null {
  const text = labels.filter(Boolean).join(" ").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  if (!text) return null;
  if (/office de tourisme|\btourisme\b|\btourismes\b/.test(text)) {
    return "pro";
  }
  if (/restaur|\bbars?\b|cafe|brasserie|pizz|traiteur|manger|gastro/.test(text)) {
    return "restaurant";
  }
  if (/heberg|hotel|gite|chambre|camping|location saison|logement|dormir/.test(text)) {
    return "stay";
  }
  if (/commerc|boutique|magasin|shop|epicerie|\bcaves?\b|marche/.test(text)) return "shop";
  if (
    /profession|\bpros?\b|service|artisan|entreprise|agence|cabinet|bien-etre|sante|loisir/.test(
      text,
    )
  ) {
    return "pro";
  }
  return null;
}

const CATALOG_BY_FAMILY: Record<PlaceFamily, CatalogCategory> = {
  restaurant: "restaurants",
  stay: "hebergements",
  shop: "commerces",
  pro: "professionnels",
};

function catalogCategoryFor(labels: (string | undefined)[], family: PlaceFamily | null): CatalogCategory | null {
  for (const label of labels) {
    if (!label) continue;
    const normalized = label.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    if (/\btourismes?\b/.test(normalized)) return "tourismes";
    const primary = detectFamily([label]);
    if (primary) return CATALOG_BY_FAMILY[primary];
  }
  return family ? CATALOG_BY_FAMILY[family] : null;
}

/** Récupère tous les lieux publiés de NovaTour, pour les pages SEO dédiées et le sitemap. */
export async function fetchPublishedPlaces(): Promise<Place[]> {
  const [placesResponse, categoriesResponse] = await Promise.all([
    fetch(`${API_URL}/place/public`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    }),
    fetch(`${API_URL}/place/category`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    }),
  ]);

  if (!placesResponse.ok) {
    throw new Error(`NovaTour places API returned ${placesResponse.status}`);
  }

  const placesPayload = (await placesResponse.json()) as { places?: ApiPlace[] };
  const categoriesPayload = categoriesResponse.ok
    ? ((await categoriesResponse.json()) as { categories?: ApiCategory[] })
    : { categories: [] };
  const { names: categoryNames, roots: categoryRoots } = flattenCategories(
    categoriesPayload.categories ?? [],
  );

  const seenSlugs = new Map<string, number>();

  const places: Place[] = (placesPayload.places ?? [])
    .filter((place) => place.published && place.place_uuid && place.place_name && isVitrinePlaceVisible(place.place_uuid))
    .map((place) => {
      const baseSlug = slugify(place.place_name);
      const count = seenSlugs.get(baseSlug) ?? 0;
      seenSlugs.set(baseSlug, count + 1);
      const slug = count === 0 ? baseSlug : `${baseSlug}-${count + 1}`;

      const labels = [
        ...place.category.flatMap(id => [categoryRoots.get(id), categoryNames.get(id)]),
      ];
      const family = detectFamily(labels);

      return {
        catalogCategory: catalogCategoryFor(labels, family),
        category: place.category.map((id) => categoryNames.get(id)).find(Boolean) ?? "À découvrir",
        city: place.city || "Occitanie",
        coverUrl: place.cover_url || null,
        description: (place.description || "").trim() || null,
        family,
        id: place.place_uuid,
        logoUrl: place.business_logo || null,
        slug,
        title: place.place_name,
        tourHref: `${APP_URL}/place/${baseSlug}?id=${encodeURIComponent(place.place_uuid)}`,
      };
    });

  if (!places.some((place) => place.id === WILLS_APPART.id || place.slug === WILLS_APPART.slug)) {
    places.push({
      catalogCategory: "hebergements",
      category: WILLS_APPART.category,
      city: WILLS_APPART.city,
      coverUrl: WILLS_APPART.image,
      description: "Appartement lumineux près de la gare et du centre-ville de Narbonne, avec une chambre, un salon et un balcon.",
      family: "stay",
      id: WILLS_APPART.id,
      logoUrl: null,
      slug: WILLS_APPART.slug,
      title: WILLS_APPART.title,
      tourHref: WILLS_APPART.href,
    });
  }

  return places;
}

export async function fetchPlaceBySlug(slug: string): Promise<Place | null> {
  const places = await fetchPublishedPlaces();
  return places.find((place) => place.slug === slug) ?? null;
}
