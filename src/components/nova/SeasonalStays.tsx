type FeaturedVisit = {
  alt: string;
  category: string;
  city: string;
  href: string;
  id: string;
  screenshot: string;
  title: string;
};

/** Fiches actuellement publiées, avec les couvertures officielles NovaTour. */
const featuredVisits: FeaturedVisit[] = [
  {
    alt: "Vue de Le Wigwam & spa",
    category: "Hébergement insolite",
    city: "Bizanet",
    href: "https://app.novatour.fr/place/le-wigwam-spa?id=01be85ad-cffd-4346-9f4a-97726eb493dc",
    id: "01be85ad-cffd-4346-9f4a-97726eb493dc",
    screenshot: "https://novatour.s3.fr-par.scw.cloud/production/place/cover/01be85ad-cffd-4346-9f4a-97726eb493dc.jpg",
    title: "Le Wigwam & spa",
  },
  {
    alt: "Vue de La Mezzanine de Julie",
    category: "Hébergement",
    city: "Narbonne",
    href: "https://app.novatour.fr/place/la-mezzanine-de-julie?id=d6d3efcd-6cf4-48d9-be98-6c5a500ff769",
    id: "d6d3efcd-6cf4-48d9-be98-6c5a500ff769",
    screenshot: "https://novatour.s3.fr-par.scw.cloud/production/place/cover/d6d3efcd-6cf4-48d9-be98-6c5a500ff769.jpg",
    title: "La Mezzanine de Julie",
  },
];

export function SeasonalStays() {
  return (
    <div className="stay-phones" aria-label="Locations saisonnières à visiter en immersion">
      {featuredVisits.map((visit, index) => (
        <a
          className={`stay-phone${index % 2 === 1 ? " stay-phone--offset" : ""}`}
          href={visit.href}
          key={visit.id}
          target="_blank"
          rel="noreferrer"
        >
          <span className="stay-phone__frame">
            <span className="stay-phone__notch" aria-hidden="true" />
            <img
              alt={visit.alt}
              className="stay-phone__screen"
              loading="lazy"
              src={visit.screenshot}
            />
          </span>
          <span className="stay-phone__caption">
            <small>
              {visit.category} · {visit.city}
            </small>
            <strong>{visit.title}</strong>
            <em>Visiter en 360° →</em>
          </span>
        </a>
      ))}
    </div>
  );
}
