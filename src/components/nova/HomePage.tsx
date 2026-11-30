import {
  Compass,
  Eye,
  MousePointerClick,
  ShieldCheck,
  ClipboardList,
  Smartphone,
  Globe,
  Share,
  SquarePlus,
} from "lucide-react";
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

export function HomePage() {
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
          preload="auto"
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
            <a className="btn btn--primary" href={APP_URL} target="_blank" rel="noreferrer">
              Découvrir NovaTour
            </a>
            <a className="btn btn--ghost" href="/offres">
              Vous êtes un professionnel ?
            </a>
          </div>
          <ul className="chips">
            <li>
              <Smartphone aria-hidden="true" /> Sans téléchargement
            </li>
            <li>
              <Compass aria-hidden="true" /> Immersion 360°
            </li>
            <li>
              <Eye aria-hidden="true" /> Gratuit
            </li>
          </ul>
        </div>
        <span className="hero__scroll" aria-hidden="true" />
      </section>

      <section className="section reveal" id="concept">
        <p className="eyebrow">Comment ça marche</p>
        <h2>Tout réuni au même endroit</h2>
        <div className="grid3">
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
              <ShieldCheck aria-hidden="true" /> Zéro mauvaise surprise
            </li>
            <li>
              <ClipboardList aria-hidden="true" /> Coordonnées, avis et réservation au même endroit
            </li>
          </ul>
          <div className="platforms" aria-label="Plateformes de réservation">
            <img src="/stays/airbnb-logo.png" alt="Airbnb" height="24" loading="lazy" />
            <img src="/stays/booking-logo.png" alt="Booking.com" height="30" loading="lazy" />
            <img src="/stays/expedia-logo.png" alt="Expedia" height="22" loading="lazy" />
            <img src="/stays/abritel-logo.png" alt="Abritel" height="22" loading="lazy" />
          </div>
          <a className="btn btn--primary" href={STAYS_URL} target="_blank" rel="noreferrer">
            Voir les locations
          </a>
        </div>
      </section>

      <TrustedPartners />

      <section className="section reveal app">
        <div className="app__copy">
          <p className="eyebrow">L’application web</p>
          <h2>
            NovaTour dans votre <em>poche</em>
          </h2>
          <p>
            Aucun téléchargement : ajoutez NovaTour à l’écran d’accueil de votre téléphone et lancez
            les visites en un geste.
          </p>
          <ol className="app__steps">
            <li>
              <Globe aria-hidden="true" />
              <span>
                <strong>Ouvrez NovaTour</strong> dans Safari ou Chrome.
              </span>
            </li>
            <li>
              <Share aria-hidden="true" />
              <span>
                <strong>Appuyez sur « Partager »</strong> dans votre navigateur.
              </span>
            </li>
            <li>
              <SquarePlus aria-hidden="true" />
              <span>
                <strong>Ajoutez à l’écran d’accueil</strong> : l’icône apparaît.
              </span>
            </li>
          </ol>
          <a className="btn btn--dark" href={APP_URL} target="_blank" rel="noreferrer">
            Ouvrir NovaTour
          </a>
        </div>
        <a
          className="app__qr"
          href={APP_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Ouvrir l’application NovaTour"
        >
          <img
            alt="QR code pour ouvrir l’application NovaTour"
            height="220"
            src="/novatour-app-qr.png"
            width="220"
            loading="lazy"
          />
          <strong>Scannez pour ouvrir NovaTour</strong>
          <span>Le lien s’ouvre directement sur iOS et Android.</span>
        </a>
      </section>

      <section className="cta reveal">
        <p className="eyebrow">Vous avez un lieu à faire découvrir ?</p>
        <h2>Devenez visible en immersion 360°.</h2>
        <p>Une visite créée par NovaVisio, diffusée gratuitement sur NovaTour.</p>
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
