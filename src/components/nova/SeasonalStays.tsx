import { WILLS_APPART } from "@/lib/vitrine-place-visibility";
import { ArrowUpRight, Compass } from "lucide-react";
import "./seasonal-stays.css";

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
    alt: WILLS_APPART.imageAlt,
    category: WILLS_APPART.category,
    city: WILLS_APPART.city,
    href: WILLS_APPART.href,
    id: WILLS_APPART.id,
    screenshot: WILLS_APPART.image,
    title: WILLS_APPART.title,
  },
];

export function SeasonalStays() {
  return (
    <div className="seasonal-visit-gallery" role="group" aria-label="Locations saisonnières à visiter en immersion">
      {featuredVisits.map(visit => (
        <a
          className="seasonal-visit"
          href={visit.href}
          key={visit.id}
          target="_blank"
          rel="noreferrer"
        >
          <span className="seasonal-visit__photo">
            <img alt={visit.alt} loading="lazy" decoding="async" src={visit.screenshot} />
            <span className="seasonal-visit__badge"><Compass size={14} aria-hidden="true" /> 360°</span>
          </span>
          <span className="seasonal-visit__caption">
            <small>{visit.category} · {visit.city}</small>
            <strong>{visit.title}</strong>
            <span className="seasonal-visit__link">Visiter en 360° <ArrowUpRight size={16} aria-hidden="true" /></span>
          </span>
        </a>
      ))}
    </div>
  );
}
