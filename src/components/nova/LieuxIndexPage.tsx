import { Link } from "@tanstack/react-router";
import { BedDouble, House, Luggage, MapPin, Play, ShoppingBag, Utensils } from "lucide-react";
import { MobileMenu } from "./MobileMenu";
import { MotionEffects } from "./MotionEffects";
import { FacebookIcon, InstagramIcon, LinkedinIcon } from "./SocialIcons";
import type { Place } from "@/lib/novatour-places";
import { CATALOG_CATEGORIES, type CatalogCategory } from "@/lib/catalog-categories";
import "./catalog-places.css";

const familyIcons = {
  pro: House,
  restaurant: Utensils,
  shop: ShoppingBag,
  stay: BedDouble,
} as const;

const filters = [
  { key: undefined, label: "Tous", Icon: null },
  { key: "restaurants", label: CATALOG_CATEGORIES.restaurants.label, Icon: Utensils },
  { key: "hebergements", label: CATALOG_CATEGORIES.hebergements.label, Icon: BedDouble },
  { key: "commerces", label: CATALOG_CATEGORIES.commerces.label, Icon: ShoppingBag },
  { key: "professionnels", label: CATALOG_CATEGORIES.professionnels.label, Icon: House },
  { key: "tourismes", label: CATALOG_CATEGORIES.tourismes.label, Icon: Luggage },
] as const;

export function LieuxIndexPage({ places, category }: { places: Place[]; category?: CatalogCategory }) {
  const visiblePlaces = category ? places.filter(place => place.catalogCategory === category) : places;
  return (
    <main className="lieux-page">
      <MotionEffects />
      <header className="site-header">
        <a className="brand" href="/#accueil" aria-label="NovaTour — accueil">
          <img src="/novatour-logo.png" alt="" width="58" height="58" />
          <span>NovaTour</span>
        </a>
        <nav className="desktop-nav" aria-label="Navigation principale">
          <a href="/#accueil">Accueil</a>
          <a href="https://app.novatour.fr" target="_blank" rel="noreferrer">
            Découvrir NovaTour
          </a>
          <a className="active" href="/lieux">
            Tous les lieux
          </a>
          <a href="/contact">Contact</a>
        </nav>
        <div className="header-actions">
          <a className="header-cta" href="/offres">
            Espace professionnels
          </a>
        </div>
        <MobileMenu />
      </header>

      <div className="lieux-hero">
        <div className="lieux-hero__inner">
          <p className="eyebrow">NovaTour</p>
          <h1>Tous les lieux à visiter en 360°</h1>
          <p className="lieux-hero__lead">
            Choisissez un univers, puis entrez dans les lieux en 360°.
          </p>
        </div>
      </div>

      <div className="lieux-body catalog-places">
        <nav className="catalog-filters" aria-label="Filtrer les lieux par catégorie">
          {filters.map(({ key, label, Icon }) => (
            <Link key={key ?? "all"} to="/lieux" search={key ? { categorie: key } : {}} resetScroll={false}
              className="catalog-filter" aria-current={category === key ? "true" : undefined}>
              {Icon && <Icon aria-hidden="true" size={17} />}{label}
            </Link>
          ))}
        </nav>
        {places.length > 0 && (
          <p className="catalog-results" role="status">
            {visiblePlaces.length} {visiblePlaces.length === 1 ? "lieu" : "lieux"}{category ? ` · ${CATALOG_CATEGORIES[category].label}` : ""}
          </p>
        )}
        {visiblePlaces.length > 1 && <p className="catalog-swipe-hint">Balayez pour voir les autres lieux <span aria-hidden="true">→</span></p>}
        {visiblePlaces.length > 0 ? (
          <div className="lieux-grid">
            {visiblePlaces.map((place) => {
              const FamilyIcon = place.catalogCategory === "tourismes" ? Luggage : place.family ? familyIcons[place.family] : null;
              return (
                <a className="place-card" href={place.tourHref} key={place.id} target="_blank" rel="noreferrer">
                  <figure className="place-card__media">
                    {place.coverUrl ? (
                      <img
                        alt=""
                        className="place-card__cover"
                        loading="lazy"
                        src={place.coverUrl}
                      />
                    ) : (
                      <span
                        className="place-card__cover place-card__cover--empty"
                        aria-hidden="true"
                      />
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
                    <span className="place-card__type">
                      {FamilyIcon ? <FamilyIcon aria-hidden="true" /> : null}
                      {place.category}
                    </span>
                  </figure>
                  <div className="place-card__body">
                    <h2 className="place-card__title">{place.title}</h2>
                    <div className="place-card__footer">
                      <span className="place-card__cta">
                        <Play aria-hidden="true" /> Visiter en 360°
                      </span>
                      <span className="place-card__location">
                        <MapPin aria-hidden="true" />
                        <span>{place.city}</span>
                      </span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        ) : places.length > 0 ? (
          <p className="lieux-empty">
            Aucun lieu publié dans cette catégorie pour le moment.{" "}
            <Link to="/lieux" search={{}} resetScroll={false}>Voir tous les lieux</Link>
          </p>
        ) : (
          <p className="lieux-empty">
            Les lieux publiés sont momentanément indisponibles. Revenez bientôt, ou explorez-les
            directement sur{" "}
            <a href="https://app.novatour.fr" target="_blank" rel="noreferrer">
              NovaTour
            </a>
            .
          </p>
        )}
      </div>

      <footer id="contact">
        <div className="footer-brand">
          <a className="brand brand--footer" href="/#accueil">
            <img src="/novatour-logo.png" alt="" width="54" height="54" />
            <span>NovaTour</span>
          </a>
          <p>
            NovaTour est la plateforme gratuite de découverte imaginée et développée par{" "}
            <span className="novavisio-accent">NovaVisio</span>.
          </p>
        </div>
        <div>
          <h3>Pour les visiteurs</h3>
          <a href="/#accueil">Accueil</a>
          <a href="https://app.novatour.fr" target="_blank" rel="noreferrer">
            Découvrir
          </a>
          <a href="/lieux">Tous les lieux</a>
        </div>
        <div>
          <h3>Pour les professionnels</h3>
          <a href="/offres">Nos offres</a>
          <a href="/offres#taille-lieu">Devenir partenaire</a>
        </div>
        <div>
          <h3>Contact</h3>
          <p>
            19 Rue du Luxembourg
            <br />
            11100 Narbonne, France
          </p>
          <a href="mailto:natacha.jaillet@novavisio.fr">natacha.jaillet@novavisio.fr</a>
        </div>
        <div>
          <h3>Informations légales</h3>
          <a href="https://app.novatour.fr/legal" target="_blank" rel="noreferrer">
            Mentions légales
          </a>
          <a href="https://app.novatour.fr/cgu" target="_blank" rel="noreferrer">
            Conditions générales d’utilisation
          </a>
          <a href="https://app.novatour.fr/privacy" target="_blank" rel="noreferrer">
            Politique de confidentialité
          </a>
        </div>
        <div>
          <h3>Suivez-nous</h3>
          <div className="footer-social">
            <a
              className="footer-social__link"
              href="https://www.instagram.com/novatour.fr/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <InstagramIcon />
            </a>
            <a
              className="footer-social__link"
              href="https://www.facebook.com/p/NovaTour-61587281682477/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <FacebookIcon />
            </a>
            <a
              className="footer-social__link"
              href="https://fr.linkedin.com/showcase/novatournarbonne/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <LinkedinIcon />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="copyright">© 2026 NovaTour. Tous droits réservés.</p>
          <a
            className="footer-village"
            href="https://www.villagebyca.com/"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src="/partners/village-by-ca.png"
              alt="Le Village by CA — 1er accélérateur en Europe"
              width="77"
              height="30"
            />
          </a>
        </div>
      </footer>
    </main>
  );
}
