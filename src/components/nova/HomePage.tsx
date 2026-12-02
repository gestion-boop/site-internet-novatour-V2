import {
  Compass,
  Eye,
  MousePointerClick,
  ShieldCheck,
  ClipboardList,
  Smartphone,
  Gift,
  Orbit,
  Building2,
  Video,
} from "lucide-react";
import { useEffect } from "react";
import { PlatformShowcase } from "./PlatformShowcase";
import { Demo360 } from "./Demo360";
import { AppInstall } from "./AppInstall";
import { LatestPlaces } from "./LatestPlaces";
import { Page, SiteFooter, SiteHeader } from "./Layout";
import { TrustedPartners } from "./TrustedPartners";
import { APP_URL, STAYS_URL } from "./data";

const steps = [
  {
    n: "01",
    label: "Découvrir",
    text: "Visitez un lieu en immersion à 360°, depuis votre canapé ou en chemin.",
    icon: Compass,
  },
  {
    n: "02",
    label: "S’informer",
    text: "Coordonnées, menus, réseaux sociaux, vidéos : tout est sur la même interface.",
    icon: ClipboardList,
  },
  {
    n: "03",
    label: "Choisir",
    text: "Explorez avant de choisir, et réservez ou venez en toute confiance.",
    icon: MousePointerClick,
  },
];

/** Parallaxe légère du fond d'accueil (désactivée si l'utilisateur limite les animations). */
function useHeroParallax() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (hover: none), (max-width: 760px)").matches) return;
    const hero = document.querySelector<HTMLElement>(".hero");
    if (!hero) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = Math.min(window.scrollY, window.innerHeight);
      hero.style.setProperty("--py", `${(y * 0.18).toFixed(1)}px`);
      hero.style.setProperty("--pc", `${(y * -0.08).toFixed(1)}px`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
}

export function HomePage() {
  useHeroParallax();
  return (
    <Page className="home">
      <SiteHeader active="home" overHero />

      <section className="hero" id="accueil">
        <video
          className="hero__video"
          src="/novatour-hero.mp4"
          poster="/novatour-hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
        <div className="hero__veil" aria-hidden="true" />
        <div className="hero__content">
          <p className="eyebrow">Visites immersives 360° · Occitanie</p>
          <h1>
            Un seul <em>endroit</em> pour <em>explorer</em> tous les autres.
          </h1>
          <p className="hero__lead">
            Découvrez des lieux, des expériences et des adresses en visites immersives et
            interactives, avec toutes les informations utiles au même endroit.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href={APP_URL}>
              Explorer les lieux en 360°
            </a>
            <a className="btn btn--ghost" href="/offres">
              Vous êtes un professionnel ?
            </a>
          </div>
          <ul className="chips chips--key">
            <li>
              <Gift aria-hidden="true" /> <b>100 % gratuit</b>
            </li>
            <li>
              <Orbit aria-hidden="true" /> <b>Immersion 360°</b>
            </li>
            <li>
              <Smartphone aria-hidden="true" /> <b>Aucun téléchargement</b> depuis une boutique
              d’applications
            </li>
          </ul>
        </div>
        <span className="hero__scroll" aria-hidden="true" />
      </section>

      <Demo360 />

      <section className="section reveal" id="concept">
        <p className="eyebrow">Comment ça marche</p>
        <h2>Tout réuni au même endroit</h2>
        <div className="steps3">
          {steps.map((step) => (
            <article className="card step" key={step.n}>
              <span className="step__n">{step.n}</span>
              <span className="step__icon">
                <step.icon aria-hidden="true" />
              </span>
              <h3>{step.label}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <PlatformShowcase />

      <section className="section section--tint reveal" aria-labelledby="latest-title">
        <div className="section__head">
          <div>
            <p className="eyebrow">Les dernières découvertes</p>
            <h2 id="latest-title">Ils viennent de rejoindre NovaTour</h2>
          </div>
          <a className="link" href="/lieux">
            Voir tous les lieux →
          </a>
        </div>
        <LatestPlaces />
      </section>

      <section className="band reveal" id="partenaire">
        <img className="band__bg" src="/stays/le-cosy-cuisine.webp" alt="" loading="lazy" />
        <div className="band__veil" aria-hidden="true" />
        <div className="band__inner">
          <p className="eyebrow">Locations saisonnières</p>
          <h2>Visitez en immersion 360° avant de réserver.</h2>
          <p>
            Explorez gîtes, maisons et appartements pièce par pièce. Réservez en toute confiance sur
            vos plateformes préférées ou en direct.
          </p>
          <ul className="ticks">
            <li>
              <Eye aria-hidden="true" /> Une visite virtuelle fidèle au lieu
            </li>
            <li>
              <ShieldCheck aria-hidden="true" /> Réservez en toute confiance
            </li>
            <li>
              <ClipboardList aria-hidden="true" /> Coordonnées, avis et réservation au même endroit
            </li>
          </ul>
          <div className="platforms" aria-label="Plateformes de réservation">
            <span>
              <img
                src="/stays/airbnb-logo.png"
                alt="Airbnb"
                height="28"
                width="90"
                loading="lazy"
              />
            </span>
            <span>
              <img
                src="/stays/booking-logo.png"
                alt="Booking.com"
                height="28"
                width="110"
                loading="lazy"
              />
            </span>
            <span>
              <img
                src="/stays/expedia-logo.png"
                alt="Expedia"
                height="28"
                width="100"
                loading="lazy"
              />
            </span>
            <span>
              <img
                src="/stays/abritel-logo.png"
                alt="Abritel"
                height="28"
                width="100"
                loading="lazy"
              />
            </span>
          </div>
          <a className="btn btn--primary" href={STAYS_URL} target="_blank" rel="noreferrer">
            Voir les locations
          </a>
        </div>
      </section>

      <TrustedPartners />

      <AppInstall />

      <section className="cta pro reveal" id="professionnels">
        <p className="eyebrow">Espace professionnels</p>
        <h2>Devenez visible en immersion 360°.</h2>
        <p className="pro__lead">
          Un duo complet pour votre établissement : <b>NovaVisio réalise</b> votre visite immersive,{" "}
          <b>NovaTour la diffuse</b> gratuitement auprès de milliers de visiteurs.
        </p>
        <div className="duo">
          <div className="duo__item">
            <span className="duo__ico">
              <Video aria-hidden="true" />
            </span>
            <strong>NovaVisio réalise</strong>
            <small>Captation et création de votre visite 360° sur mesure.</small>
          </div>
          <span className="duo__plus" aria-hidden="true">
            +
          </span>
          <div className="duo__item">
            <span className="duo__ico">
              <Building2 aria-hidden="true" />
            </span>
            <strong>NovaTour diffuse</strong>
            <small>Votre lieu publié sur la plateforme, visible gratuitement.</small>
          </div>
        </div>
        <div className="hero__actions">
          <a className="btn btn--primary" href="/offres">
            Découvrir nos offres
          </a>
          <a className="btn btn--ghost" href="/contact">
            Être rappelé
          </a>
        </div>
      </section>

      <SiteFooter />
    </Page>
  );
}
