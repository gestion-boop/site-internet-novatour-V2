import { useEffect, useState } from "react";
import { Page, SiteFooter, SiteHeader } from "./Layout";
import { CONTACT_EMAIL, PHONE, PHONE_HREF } from "./data";

const FORM_SUBMIT_ACTION = `https://formsubmit.co/${CONTACT_EMAIL}`;

type Fields = "fullName" | "company" | "phone" | "email" | "project" | "consent";

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    company: "",
    phone: "",
    email: "",
    project: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.has("envoye")) {
      setSubmitted(true);
      window.history.replaceState({}, "", window.location.pathname);
    }
  }, []);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!formData.fullName.trim()) next.fullName = "Veuillez indiquer votre nom complet.";
    if (!formData.company.trim()) next.company = "Veuillez indiquer le nom de votre établissement.";
    if (!formData.phone.trim()) {
      next.phone = "Veuillez indiquer votre numéro de téléphone.";
    } else if (!/^\+?[\d\s\-]{8,20}$/.test(formData.phone.replace(/\s/g, ""))) {
      next.phone = "Veuillez saisir un numéro de téléphone valide.";
    }
    if (!formData.email.trim()) {
      next.email = "Veuillez indiquer votre adresse email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      next.email = "Veuillez saisir une adresse email valide.";
    }
    if (!formData.consent) next.consent = "Veuillez accepter d’être recontacté(e).";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    e.currentTarget.submit();
  };

  const updateField = (field: Fields, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const error = (key: string) =>
    errors[key] ? (
      <span id={`error-${key}`} className="form__error" role="alert">
        {errors[key]}
      </span>
    ) : null;

  return (
    <Page className="contact">
      <SiteHeader active="contact" />

      <section className="pagehead">
        <p className="eyebrow">Une question, un projet, un lieu à valoriser ?</p>
        <h1>Besoin d’une information ? On vous rappelle.</h1>
        <p>
          Remplissez le formulaire ci-dessous. L’équipe NovaVisio vous recontacte sous 24h ouvrées
          pour échanger sur votre besoin et vous guider vers la solution adaptée.
        </p>
      </section>

      <section className="section section--flush contact__layout">
        <div className="card">
          {submitted ? (
            <div className="success">
              <span className="success__icon">✓</span>
              <h2>Message bien envoyé</h2>
              <p>
                Merci {formData.fullName.trim()}, l’équipe NovaVisio a bien reçu votre demande. Nous
                vous rappellerons très prochainement.
              </p>
              <a className="btn btn--dark" href="/offres">
                Découvrir nos offres
              </a>
            </div>
          ) : (
            <form
              className="form"
              onSubmit={handleSubmit}
              action={FORM_SUBMIT_ACTION}
              method="POST"
              noValidate
            >
              <input type="hidden" name="_subject" value="Demande de contact — NovaTour" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_next" value="https://novatour.fr/contact?envoye=1" />
              <input
                className="honeypot"
                type="text"
                name="_honey"
                tabIndex={-1}
                autoComplete="off"
              />
              <label>
                <span>Nom complet *</span>
                <input
                  type="text"
                  name="Nom complet"
                  placeholder="Marie Dupont"
                  value={formData.fullName}
                  required
                  onChange={(e) => updateField("fullName", e.target.value)}
                  aria-invalid={!!errors.fullName}
                  aria-describedby={errors.fullName ? "error-fullName" : undefined}
                />
                {error("fullName")}
              </label>
              <label>
                <span>Entreprise *</span>
                <input
                  type="text"
                  name="Entreprise"
                  placeholder="Nom de votre établissement"
                  value={formData.company}
                  required
                  onChange={(e) => updateField("company", e.target.value)}
                  aria-invalid={!!errors.company}
                  aria-describedby={errors.company ? "error-company" : undefined}
                />
                {error("company")}
              </label>
              <label>
                <span>Téléphone *</span>
                <input
                  type="tel"
                  name="Téléphone"
                  placeholder="06 12 34 56 78"
                  value={formData.phone}
                  required
                  onChange={(e) => updateField("phone", e.target.value)}
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "error-phone" : undefined}
                />
                {error("phone")}
              </label>
              <label>
                <span>Email *</span>
                <input
                  type="email"
                  name="email"
                  placeholder="marie@exemple.fr"
                  value={formData.email}
                  required
                  onChange={(e) => updateField("email", e.target.value)}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "error-email" : undefined}
                />
                {error("email")}
              </label>
              <label className="form__wide">
                <span>Votre projet</span>
                <textarea
                  name="Projet"
                  placeholder="Parlez-nous brièvement de votre lieu..."
                  value={formData.project}
                  onChange={(e) => updateField("project", e.target.value)}
                  rows={4}
                />
              </label>
              <div className={`consent form__wide${errors.consent ? " is-error" : ""}`}>
                <input
                  type="checkbox"
                  id="contact-consent"
                  name="Consentement"
                  value="Accepté"
                  checked={formData.consent}
                  required
                  onChange={(e) => updateField("consent", e.target.checked)}
                  aria-invalid={!!errors.consent}
                  aria-describedby={errors.consent ? "error-consent" : undefined}
                />
                <label htmlFor="contact-consent">
                  J’accepte d’être recontacté(e) par l’équipe{" "}
                  <b className="accent-text">NovaVisio</b> au sujet de ma demande.
                  {error("consent")}
                </label>
              </div>
              <button className="btn btn--primary form__wide" type="submit">
                Envoyer ma demande
              </button>
            </form>
          )}
        </div>

        <aside className="contact__side">
          <div className="card info">
            <small>Commercial</small>
            <a href={PHONE_HREF}>{PHONE}</a>
          </div>
          <div className="card info">
            <small>Email</small>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
          <div className="card info">
            <small>Adresse</small>
            <span>19 Rue du Luxembourg, 11100 Narbonne</span>
          </div>
          <div className="card info">
            <small>Réseaux</small>
            <span>@novatour.fr sur Instagram, Facebook et LinkedIn</span>
          </div>
        </aside>
      </section>

      <SiteFooter />
    </Page>
  );
}
