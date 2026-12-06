/** Retiré de la vitrine à la demande du propriétaire ; le catalogue de l’application reste inchangé. */
const HIDDEN_VITRINE_PLACE_IDS: ReadonlySet<string> = new Set([
  "d6d3efcd-6cf4-48d9-be98-6c5a500ff769", // La Mezzanine de Julie
]);

export function isVitrinePlaceVisible(placeId: string): boolean {
  return !HIDDEN_VITRINE_PLACE_IDS.has(placeId);
}
