import { useState } from "react";
import { Building2, Hotel, Store } from "lucide-react";
import { CONTACT_EMAIL, PHONE, PHONE_HREF } from "./data";

const plans = ["Statique", "Dynamique", "Premium"];

const sizes = [
  { id: "0–25 m²", icon: Store, detail: "Bar, kiosque, boutique ou petit salon." },
  { id: "25–50 m²", icon: Building2, detail: "Restaurant, salon, salle de sport ou espace moyen." },
  { id: "+ de 50 m²", icon: Hotel, detail: "Hôtel, domaine, réception ou espace événementiel." },
];

export function OffersSelector() {
  const [plan, setPlan] = useState("Dynamique");
  const [size, setSize] = useState("25–50 m²");

  const chooseSize = (name: string) => {
    setSize(name);
    document.getElementById("devis")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section className="section reveal" id="taille-lieu" aria-labelledby="venue-title">
        <p className="eyebrow">Créer votre visite virtuelle</p>
        <h2 id="venue-title">Quelle est la taille de votre lieu ?</h2>
        <p className="lead">
          <b className="accent-text">
            La visite 360° est réalisée par NovaVisio directement chez vous.
          </b>{" "}
          La taille détermine la formule adaptée.
        </p>
        <div className="grid3">
          {sizes.map((item) => (
            <button
              className={`card size${size === item.id ? " is-selected" : ""}`}
              type="button"
              key={item.id}
              onClick={() => chooseSize(item.id)}
            >
              <span className="step__icon">
                <item.icon aria-hidden="true" />
              </span>
              <h3>{item.id}</h3>
              <p>{item.detail}</p>
              <b>Choisir cette formule →</b>
            </button>
          ))}
        </div>
        <p className="note">
          ⓘ <b className="accent-text">Créée par NovaVisio,</b> votre fiche est ensuite diffusée sur
          NovaTour sous 48h.
        </p>
      </section>

      <section
        className="section section--tint reveal quote"
        id="devis"
        aria-labelledby="quote-title"
      >
        <div>
          <p className="eyebrow">Votre projet commence ici</p>
          <h2 id="quote-title">Natacha vous rappelle</h2>
          <p>
            Indiquez vos coordonnées. <b className="accent-text">Natacha, de l’équipe NovaVisio,</b>{" "}
            vous contactera pour comprendre votre activité, confirmer la solution et organiser la
            prise de vue.
          </p>
          <p className="quote__summary">
            Votre sélection : <strong>{plan}</strong> · <strong>{size}</strong>
          </p>
          <div className="pick" role="group" aria-label="Offre choisie">
            <span>Offre choisie</span>
            {plans.map((name) => (
              <button
                type="button"
                key={name}
                className={plan === name ? "is-active" : ""}
                aria-pressed={plan === name}
                onClick={() => setPlan(name)}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="pick" role="group" aria-label="Taille du lieu">
            <span>Taille du lieu</span>
            {sizes.map((item) => (
              <button
                type="button"
                key={item.id}
                className={size === item.id ? "is-active" : ""}
                aria-pressed={size === item.id}
                onClick={() => setSize(item.id)}
              >
                {item.id}
              </button>
            ))}
          </div>
          <a className="link" href={PHONE_HREF}>
            Ou appelez directement le {PHONE}
          </a>
        </div>
        <form className="form card" action={`https://formsubmit.co/${CONTACT_EMAIL}`} method="POST">
          <input
            type="hidden"
            name="_subject"
            value="Demande de devis NovaVisio — diffusion NovaTour"
          />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="Offre sélectionnée" value={plan} />
          <input type="hidden" name="Taille du lieu" value={size} />
          <input
            type="hidden"
            name="_next"
            value="https://novatour.fr/offres?demande=envoyee#devis"
          />
          <input className="honeypot" type="text" name="_honey" tabIndex={-1} autoComplete="off" />
          <label>
            <span>Nom complet *</span>
            <input name="Nom complet" required autoComplete="name" placeholder="Marie Dupont" />
          </label>
          <label>
            <span>Entreprise *</span>
            <input
              name="Entreprise"
              required
              autoComplete="organization"
              placeholder="Nom de votre établissement"
            />
          </label>
          <label>
            <span>Téléphone *</span>
            <input
              name="Téléphone"
              required
              type="tel"
              autoComplete="tel"
              placeholder="06 12 34 56 78"
            />
          </label>
          <label>
            <span>Email *</span>
            <input
              name="email"
              required
              type="email"
              autoComplete="email"
              placeholder="marie@exemple.fr"
            />
          </label>
          <label className="form__wide">
            <span>Votre projet</span>
            <textarea name="Projet" rows={3} placeholder="Parlez-nous brièvement de votre lieu…" />
          </label>
          <label className="consent form__wide">
            <input type="checkbox" required name="Consentement" value="Accepté" />
            <span>
              J’accepte d’être recontacté(e) par l’équipe <b className="accent-text">NovaVisio</b>{" "}
              au sujet de ma demande.
            </span>
          </label>
          <button className="btn btn--primary form__wide" type="submit">
            Demander à être rappelé(e)
          </button>
        </form>
      </section>
    </>
  );
}
