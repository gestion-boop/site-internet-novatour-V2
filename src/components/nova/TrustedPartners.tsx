import { partners, type Partner } from "./data";

/** Catégories (celles de l'application NovaTour), dans l'ordre d'affichage. */
const CATEGORIES: { key: string; label: string }[] = [
  { key: "se restaurer", label: "Restaurants" },
  { key: "hébergements", label: "Locations & hébergements (Airbnb, gîtes)" },
  { key: "commerces", label: "Commerces" },
  { key: "professionnels", label: "Entreprises & services" },
  { key: "tourisme", label: "Tourisme" },
];

/** Classements décidés à la main (priment sur la catégorie de l'application). */
const OVERRIDES: Record<string, string> = { jonquieres: "hébergements" };

/** La catégorie vient du lien de la fiche dans l'application (paramètre `category`). */
function categoryOf(partner: Partner): string {
  if (OVERRIDES[partner.id]) return OVERRIDES[partner.id];
  try {
    const value = (new URL(partner.href).searchParams.get("category") ?? "").toLowerCase();
    return value === "tourismes" ? "tourisme" : value;
  } catch {
    return "";
  }
}

function Logo({ partner }: { partner: Partner }) {
  return (
    <a
      href={partner.href}
      target="_blank"
      rel="noreferrer"
      title={`${partner.name} — voir la fiche`}
    >
      <img
        src={partner.logo}
        alt={partner.alt}
        loading="lazy"
        decoding="async"
        width="64"
        height="64"
      />
      <span>{partner.name}</span>
    </a>
  );
}

/** Bandeaux horizontaux animés, un par segment. Les bandeaux longs défilent (sens alterné), les courts restent fixes. */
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
      <div className="bands">
        {groups.map((group, index) => {
          const moving = group.items.length >= 4;
          return (
            <div className="band-row" key={group.key}>
              <h3 className="band-row__cat">{group.label}</h3>
              <div
                className={`marquee${moving ? " is-moving" : ""}${index % 2 ? " is-reverse" : ""}`}
              >
                <ul className="marquee__track">
                  {(moving ? [...group.items, ...group.items] : group.items).map((partner, i) => (
                    <li
                      key={partner.id + i}
                      aria-hidden={i >= group.items.length ? true : undefined}
                    >
                      {i >= group.items.length ? (
                        <a href={partner.href} tabIndex={-1} target="_blank" rel="noreferrer">
                          <img
                            src={partner.logo}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            width="64"
                            height="64"
                          />
                          <span>{partner.name}</span>
                        </a>
                      ) : (
                        <Logo partner={partner} />
                      )}
                    </li>
                  ))}
                </ul>
                {moving ? (
                  <ul className="marquee__track" aria-hidden="true">
                    {[...group.items, ...group.items].map((partner, i) => (
                      <li key={partner.id + i}>
                        <a href={partner.href} tabIndex={-1} target="_blank" rel="noreferrer">
                          <img
                            src={partner.logo}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            width="64"
                            height="64"
                          />
                          <span>{partner.name}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
