import { Camera, Globe, MapPin, Orbit, Sparkles, Users } from "lucide-react";
import { OffersSelector } from "./OffersSelector";
import { Page, SiteFooter, SiteHeader } from "./Layout";

const steps = [
  {
    title: "Vous nous présentez votre lieu",
    detail:
      "Hôtel, restaurant, domaine, commerce, activité touristique, lieu culturel, hébergement… Présentez-nous votre établissement et ce que vous souhaitez mettre en valeur.",
  },
  {
    title: "NovaVisio crée votre visite",
    detail:
      "Notre équipe réalise la captation et crée une visite immersive 360° pensée pour mettre en valeur vos espaces et votre univers.",
  },
  {
    title: "Votre visite rejoint NovaTour",
    detail:
      "Votre expérience immersive est intégrée à NovaTour et associée aux informations utiles de votre établissement.",
  },
  {
    title: "Vos visiteurs découvrent votre univers",
    detail:
      "Vos futurs visiteurs peuvent explorer votre lieu à distance, se projeter et retrouver les informations nécessaires pour préparer leur venue.",
  },
];

const features = [
  {
    icon: Camera,
    title: "Captation 360° professionnelle",
    detail:
      "Des images immersives de haute qualité pour restituer fidèlement l’atmosphère et les espaces de votre établissement.",
  },
  {
    icon: Orbit,
    title: "Visite interactive",
    detail:
      "Points d’intérêt, navigation intuitive et informations contextualisées pour permettre aux visiteurs de découvrir votre lieu comme s’ils y étaient.",
  },
  {
    icon: Sparkles,
    title: "Mise en valeur de votre établissement",
    detail:
      "Nous ne nous contentons pas de photographier un espace : nous construisons une expérience qui permet de comprendre, d’explorer et de se projeter.",
  },
  {
    icon: Globe,
    title: "Intégration sur NovaTour",
    detail: "Votre visite devient une véritable vitrine immersive au sein de notre plateforme.",
  },
];

const audiences = [
  "Hôtels & hébergements",
  "Restaurants",
  "Domaines & propriétés",
  "Sites touristiques",
  "Activités de loisirs",
  "Commerces",
  "Lieux culturels",
  "Producteurs & savoir-faire locaux",
  "Offices et acteurs du tourisme",
];

export function OffersPage() {
  return (
    <Page className="offres">
      <SiteHeader active="offres" />

      <section className="pagehead pagehead--split">
        <div>
          <p className="eyebrow">Visites immersives 360° par NovaVisio</p>
          <h1>
            Votre établissement, votre lieu, votre savoir-faire… <em>en immersion</em>
          </h1>
          <p>
            NovaVisio crée pour vous une visite immersive 360° professionnelle et interactive, puis
            votre établissement est valorisé sur NovaTour. Faites découvrir votre univers avant même
            que vos visiteurs franchissent la porte.
          </p>
          <p className="badge">
            <strong>Certifié Google Street View</strong> · des visites fiables et de haute qualité
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#taille-lieu">
              Faites découvrir votre établissement
            </a>
            <a className="btn btn--ghost-dark" href="#devis">
              Être rappelé par NovaVisio
            </a>
          </div>
        </div>
        <div className="pagehead__visual">
          <img src="/stays/cascade-de-moussan-terrasse.webp" alt="" loading="eager" />
          <span className="pagehead__tag">
            <MapPin aria-hidden="true" /> La Cascade de Moussan
          </span>
        </div>
      </section>

      <section className="section reveal" aria-labelledby="steps-title">
        <p className="eyebrow">Comment ça marche</p>
        <h2 id="steps-title">De votre lieu à l’expérience immersive</h2>
        <div className="grid4">
          {steps.map((step, index) => (
            <article className="card step" key={step.title}>
              <span className="step__n">{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--tint reveal" aria-labelledby="features-title">
        <p className="eyebrow">Notre savoir-faire</p>
        <h2 id="features-title">Notre savoir-faire au service de votre visibilité</h2>
        <div className="grid2">
          {features.map((feature) => (
            <article className="card feature" key={feature.title}>
              <span className="step__icon">
                <feature.icon aria-hidden="true" />
              </span>
              <div>
                <h3>{feature.title}</h3>
                <p>{feature.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section reveal flow" aria-labelledby="flow-title">
        <p className="eyebrow">Le parcours de votre lieu</p>
        <h2 id="flow-title">Deux savoir-faire complémentaires, une seule expérience</h2>
        <ol className="flow__chain">
          <li>
            <span className="flow__icon">
              <MapPin aria-hidden="true" />
            </span>
            <strong>Votre lieu</strong>
          </li>
          <li>
            <img src="/novavisio-logo.png" alt="" />
            <strong>NovaVisio</strong>
            <small>Création de votre visite 360°</small>
          </li>
          <li>
            <img src="/novatour-logo.png" alt="" />
            <strong>NovaTour</strong>
            <small>Diffusion et découverte</small>
          </li>
          <li>
            <span className="flow__icon">
              <Users aria-hidden="true" />
            </span>
            <strong>Vos futurs visiteurs</strong>
          </li>
        </ol>
        <p className="tagline">
          « Nous créons l’expérience, <b className="teal">NovaTour</b> la fait découvrir. »
        </p>
      </section>

      <section className="section section--tint reveal" aria-labelledby="audience-title">
        <p className="eyebrow">Pour qui ?</p>
        <h2 id="audience-title">Tous les lieux qui méritent d’être découverts</h2>
        <ul className="tags">
          {audiences.map((audience) => (
            <li key={audience}>{audience}</li>
          ))}
        </ul>
        <p className="note">
          Professionnel ou particulier, si vous possédez un lieu ou une activité à faire découvrir,
          votre projet a sa place sur NovaTour.
        </p>
      </section>

      <OffersSelector />

      <SiteFooter />
    </Page>
  );
}
