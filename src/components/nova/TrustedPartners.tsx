import { partners, type Partner } from "./data";

/** Catégories (celles de l'application NovaTour), dans l'ordre d'affichage. */
const CATEGORIES: { key: string; label: string }[] = [
  { key: "se restaurer", label: "Restaurants" },
  { key: "hébergements", label: "Locations & hébergements (Airbnb, gîtes)" },
  { key: "commerces", label: "Commerces" },
  { key: "professionnels", label: "Entreprises & services" },
  { key: "tourismes", label: "Tourisme" },
];

/** Classements décidés à la main (priment sur la catégorie de l'application). */
const OVERRIDES: Record<string, string> = { jonquieres: "hébergements" };

/** La catégorie vient du lien de la fiche dans l'application (paramètre `category`). */
function categoryOf(partner: Partner): string {
  if (OVERRIDES[partner.id]) return OVERRIDES[partner.id];
  try {
    return (new URL(partner.href).searchParams.get("category") ?? "").toLowerCase();
  } catch {
    return "";
  }
}

/** Bandeau de logos des établissements déjà présents sur NovaTour, regroupés par segment. */
export function TrustedPartners() {
  const groups = CATEGORIES.map((category) => ({
    ...category,
    items: partners.filter((partner) => categoryOf(partner) === category.key),
  })).filter((group) => group.items.length > 0);
  const known = new Set(CATEGORIES.map((category) => category.key));
  const others = partners.filter((partner) => !known.has(categoryOf(partner)));
  if (others.length) groups.push({ key: "autres", label: "Autres", items: others });

  return (
    <section className="partners reveal" aria-labelledby="trusted-title">
      <p className="eyebrow">Ils nous font confiance</p>
      <h2 id="trusted-title">Déjà présents sur NovaTour</h2>
      <p className="partners__lead">
        Un seul endroit pour : restaurants, locations saisonnières, commerces, entreprises et tourisme.
      </p>
      {groups.map((group) => (
        <div className="partners__group" key={group.key}>
          <h3 className="partners__cat">
            <span>{group.label}</span>
          </h3>
          <ul className="partners__grid">
            {group.items.map((partner) => (
              <li key={partner.id}>
                <a href={partner.href} target="_blank" rel="noreferrer" title={partner.name}>
                  <img src={partner.logo} alt={partner.alt} loading="lazy" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
