export const CATALOG_CATEGORIES = {
  restaurants: { label: "Restaurants", browse: "Voir tous les restaurants" },
  hebergements: { label: "Hébergements", browse: "Voir tous les hébergements" },
  commerces: { label: "Commerces", browse: "Voir tous les commerces" },
  professionnels: { label: "Professionnels", browse: "Voir tous les professionnels" },
  tourismes: { label: "Tourismes", browse: "Voir tous les lieux touristiques" },
} as const;

export type CatalogCategory = keyof typeof CATALOG_CATEGORIES;

export function isCatalogCategory(value: unknown): value is CatalogCategory {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(CATALOG_CATEGORIES, value);
}

export function catalogHref(category?: CatalogCategory) {
  return category ? `/lieux?categorie=${category}` : "/lieux";
}
