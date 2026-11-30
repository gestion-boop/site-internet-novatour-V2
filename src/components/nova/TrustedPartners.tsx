import { partners } from "./data";

/** Bandeau de logos des établissements déjà présents sur NovaTour. */
export function TrustedPartners() {
  return (
    <section className="partners reveal" aria-labelledby="trusted-title">
      <p className="eyebrow">Ils nous font confiance</p>
      <h2 id="trusted-title">Déjà présents sur NovaTour</h2>
      <ul className="partners__grid">
        {partners.map((partner) => (
          <li key={partner.id}>
            <a href={partner.href} target="_blank" rel="noreferrer" title={partner.name}>
              <img src={partner.logo} alt={partner.alt} loading="lazy" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
