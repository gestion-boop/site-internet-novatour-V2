/** Retiré de la vitrine à la demande du propriétaire ; le catalogue de l’application reste inchangé. */
const HIDDEN_VITRINE_PLACE_IDS: ReadonlySet<string> = new Set([
  "d6d3efcd-6cf4-48d9-be98-6c5a500ff769", // La Mezzanine de Julie
]);

export function isVitrinePlaceVisible(placeId: string): boolean {
  return !HIDDEN_VITRINE_PLACE_IDS.has(placeId);
}


/** Fiche publique et visite vérifiées, absentes du flux de recherche de l’application. */
export const WILLS_APPART = {
  id: "1d5351d4-8539-43ba-be0d-55dc12d9d3c6",
  slug: "will-s-appart",
  title: "Will’s Appart",
  city: "Narbonne",
  category: "Appartement",
  image: "/stays/wills-appart-salon.webp",
  imageAlt: "Le salon de Will’s Appart à Narbonne",
  href: "https://app.novatour.fr/place/will-s-appart?category=h%C3%A9bergements&id=1d5351d4-8539-43ba-be0d-55dc12d9d3c6",
} as const;
