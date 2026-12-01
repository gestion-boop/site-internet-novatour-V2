import { useEffect, useState } from "react";
import { Globe, MoreVertical, Share, SquarePlus, ArrowUpRight, Smartphone } from "lucide-react";
import { APP_URL } from "./data";

type Os = "ios" | "android" | "other";

const GUIDE: Record<Os, { label: string; steps: { icon: typeof Globe; html: string }[] }> = {
  ios: {
    label: "iPhone / iPad",
    steps: [
      { icon: Globe, html: "<b>Ouvrez NovaTour</b> dans Safari." },
      { icon: Share, html: "<b>Touchez « Partager »</b> (carré avec une flèche)." },
      { icon: SquarePlus, html: "<b>« Sur l’écran d’accueil »</b> : l’icône apparaît." },
    ],
  },
  android: {
    label: "Android",
    steps: [
      { icon: Globe, html: "<b>Ouvrez NovaTour</b> dans Chrome." },
      { icon: MoreVertical, html: "<b>Touchez le menu ⋮</b> en haut à droite." },
      { icon: SquarePlus, html: "<b>« Ajouter à l’écran d’accueil »</b> ou « Installer »." },
    ],
  },
  other: {
    label: "Ordinateur",
    steps: [
      { icon: Smartphone, html: "<b>Scannez le QR code</b> avec votre téléphone." },
      { icon: Globe, html: "<b>Ouvrez NovaTour</b> dans le navigateur du téléphone." },
      {
        icon: SquarePlus,
        html: "<b>Ajoutez-le à l’écran d’accueil</b> (Partager sur iPhone, menu ⋮ sur Android).",
      },
    ],
  },
};

function detectOs(): Os {
  const ua = navigator.userAgent;
  const iPadOs = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  if (/iPhone|iPad|iPod/i.test(ua) || iPadOs) return "ios";
  if (/Android/i.test(ua)) return "android";
  return "other";
}

/** « NovaTour dans votre poche » : smartphone animé, QR code et consignes adaptées au téléphone. */
export function AppInstall() {
  const [os, setOs] = useState<Os>("other");
  useEffect(() => setOs(detectOs()), []);
  const guide = GUIDE[os];

  return (
    <section className="section app reveal" id="application" aria-labelledby="app-title">
      <div className="app__copy">
        <p className="eyebrow">L’application web</p>
        <h2 id="app-title">
          NovaTour dans votre <em>poche</em>
        </h2>
        <p>
          Aucun téléchargement depuis une boutique d’applications : ajoutez NovaTour à l’écran
          d’accueil et lancez les visites en un geste.
        </p>
        <div className="app__tabs" role="tablist" aria-label="Votre appareil">
          {(Object.keys(GUIDE) as Os[]).map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={key === os}
              onClick={() => setOs(key)}
            >
              {GUIDE[key].label}
            </button>
          ))}
        </div>
        <ol className="app__steps" key={os}>
          {guide.steps.map((step, index) => (
            <li key={index}>
              <step.icon aria-hidden="true" />
              <span dangerouslySetInnerHTML={{ __html: step.html }} />
            </li>
          ))}
        </ol>
        <div className="app__cta">
          <a className="btn btn--primary" href={APP_URL} target="_blank" rel="noreferrer">
            Ouvrir NovaTour <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="app__visual">
        <div className="phone phone--small" aria-hidden="true">
          <span className="phone__notch" />
          <div className="phone__screen phone__screen--home">
            <div className="homegrid">
              {Array.from({ length: 8 }).map((_, index) => (
                <i key={index} />
              ))}
              <img
                className="homegrid__icon"
                src="/novatour-logo.png"
                alt=""
                width="48"
                height="48"
              />
            </div>
            <img
              className="phone__app"
              src="/app-home.webp"
              alt=""
              loading="lazy"
              decoding="async"
              width="764"
              height="1536"
            />
          </div>
        </div>
        <a
          className="app__qr"
          href={APP_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Ouvrir NovaTour"
        >
          <img
            alt="QR code vers NovaTour"
            height="150"
            width="150"
            src="/novatour-app-qr.png"
            loading="lazy"
          />
          <strong>Scannez pour ouvrir</strong>
          <span>Fonctionne sur iOS et Android.</span>
        </a>
      </div>
    </section>
  );
}
