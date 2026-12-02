import { useEffect, useRef, useState, type ReactNode } from "react";
import { FacebookIcon, InstagramIcon, LinkedinIcon } from "./SocialIcons";
import { APP_URL, CONTACT_EMAIL } from "./data";

type NavKey = "home" | "lieux" | "contact" | "offres";

const NAV: { key: NavKey; label: string; href: string; external?: boolean }[] = [
  { key: "home", label: "Accueil", href: "/" },
  { key: "lieux", label: "Tous les lieux", href: "/lieux" },
  { key: "offres", label: "Espace professionnels", href: "/offres" },
  { key: "contact", label: "Contact", href: "/contact" },
];

/** Révèle les éléments `.reveal` au défilement (apparition douce, une seule fois). */
export function useReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const items = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    root.classList.add("js");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export function SiteHeader({ active, overHero = false }: { active?: NavKey; overHero?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setCompact(window.scrollY > 120);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty(
        "--progress",
        max > 0 ? String(window.scrollY / max) : "0",
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.body.classList.add("menu-open");
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || !overHero || open;
  return (
    <header
      className={`site-header${solid ? " is-solid" : ""}${compact && !open ? " is-compact" : ""}`}
    >
      <a className="brand" href="/" aria-label="NovaTour — accueil">
        <img src="/novatour-logo.png" alt="" width="44" height="44" />
        <span>NovaTour</span>
      </a>
      <nav className="site-nav" aria-label="Navigation principale">
        {NAV.map((item) => (
          <a
            key={item.key}
            href={item.href}
            className={active === item.key ? "is-active" : undefined}
            aria-current={active === item.key ? "page" : undefined}
            {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <a className="btn btn--primary header-cta" href={APP_URL} target="_blank" rel="noreferrer">
        Accéder à la plateforme
      </a>
      <a className="header-app" href={APP_URL} target="_blank" rel="noreferrer">
        Plateforme
      </a>
      <span className="scroll-progress" aria-hidden="true" />
      <button
        ref={toggleRef}
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="menu-mobile"
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        onClick={() => setOpen((value) => !value)}
      >
        <span aria-hidden="true" />
      </button>
      <div className={`menu-mobile${open ? " is-open" : ""}`} id="menu-mobile" hidden={!open}>
        {NAV.map((item) => (
          <a
            key={item.key}
            href={item.href}
            onClick={() => setOpen(false)}
            {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            {item.label}
          </a>
        ))}
        <a
          className="btn btn--primary"
          href={APP_URL}
          target="_blank"
          rel="noreferrer"
          onClick={() => setOpen(false)}
        >
          Accéder à la plateforme
        </a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="site-footer__grid">
        <div className="site-footer__brand">
          <a className="brand" href="/" aria-label="NovaTour — accueil">
            <img src="/novatour-logo.png" alt="" width="44" height="44" />
            <span>NovaTour</span>
          </a>
          <p>
            La plateforme gratuite de découverte imaginée et développée par{" "}
            <b className="accent-text">NovaVisio</b>.
          </p>
          <div className="social">
            <a
              href="https://www.instagram.com/novatour.fr/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <InstagramIcon />
            </a>
            <a
              href="https://www.facebook.com/p/NovaTour-61587281682477/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              <FacebookIcon />
            </a>
            <a
              href="https://fr.linkedin.com/showcase/novatournarbonne/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <LinkedinIcon />
            </a>
          </div>
        </div>
        <div>
          <h3>Visiteurs</h3>
          <a href="/">Accueil</a>
          <a href={APP_URL} target="_blank" rel="noreferrer">
            Découvrir
          </a>
          <a href="/lieux">Tous les lieux</a>
        </div>
        <div>
          <h3>Professionnels</h3>
          <a href="/offres">Nos offres</a>
          <a href="/offres#taille-lieu">Devenir partenaire</a>
          <a href="/contact">Contact</a>
        </div>
        <div>
          <h3>Contact</h3>
          <p>
            19 Rue du Luxembourg
            <br />
            11100 Narbonne, France
          </p>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
        <div>
          <h3>Légal</h3>
          <a href="https://app.novatour.fr/legal" target="_blank" rel="noreferrer">
            Mentions légales
          </a>
          <a href="https://app.novatour.fr/cgu" target="_blank" rel="noreferrer">
            CGU
          </a>
          <a href="https://app.novatour.fr/privacy" target="_blank" rel="noreferrer">
            Confidentialité
          </a>
        </div>
      </div>
      <div className="site-footer__bottom">
        <p>© 2026 NovaTour. Tous droits réservés.</p>
        <a href="https://www.villagebyca.com/" target="_blank" rel="noreferrer">
          <img
            src="/partners/village-by-ca.png"
            alt="Le Village by CA — 1er accélérateur en Europe"
            width="77"
            height="30"
          />
        </a>
      </div>
    </footer>
  );
}

export function Page({ children, className = "" }: { children: ReactNode; className?: string }) {
  useReveal();
  return <main className={["nova-page", className].filter(Boolean).join(" ")}>{children}</main>;
}
