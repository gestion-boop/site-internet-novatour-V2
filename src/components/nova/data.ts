export const APP_URL = "https://app.novatour.fr";
export const STAYS_URL = "https://app.novatour.fr/?category=h%C3%A9bergements";
/** Visite immersive réelle (Ariya, publiée via NovaVisio) utilisée pour la démonstration 360°. */
export const DEMO_TOUR_URL =
  "https://novavisio-studio.vercel.app/share.html?t=e1220a2cec634f1983342767c69fecde1fc217b8b89247afb451aae94cdfdcc1";
export const DEMO_TOUR_NAME = "Ariya — Institut de bien-être, Narbonne";
export const DEMO_TOUR_PAGE =
  "https://app.novatour.fr/place/ariya-bien-etre-et-tradition?category=commerces&id=bcaf93c6-4286-4434-811e-862c09d70265";

export const CONTACT_EMAIL = "natacha.jaillet@novavisio.fr";
export const PHONE = "06 30 31 00 65";
export const PHONE_HREF = "tel:+33630310065";

export type Partner = {
  alt: string;
  href: string;
  id: string;
  logo: string;
  name: string;
};

/** Établissements déjà présents sur NovaTour. */
export const partners: Partner[] = [
  {
    alt: "Ariya — Bien-être et tradition",
    href: "https://app.novatour.fr/place/ariya-bien-etre-et-tradition?category=commerces&id=bcaf93c6-4286-4434-811e-862c09d70265",
    id: "ariya",
    logo: "/partners/ariya.webp",
    name: "Ariya",
  },
  {
    alt: "Mioza",
    href: "https://app.novatour.fr/place/mioza?category=se+restaurer&id=0dc5f97b-a944-4f40-8a0e-13168091e15e",
    id: "mioza",
    logo: "/partners/mioza.webp",
    name: "Mioza",
  },
  {
    alt: "Groupe Alternance Narbonne — L’école supérieure de l’alternance",
    href: "https://app.novatour.fr/place/groupe-alternance?category=professionnels&id=52dc7e95-3fc0-41b2-ba7f-39b89aba3cd2",
    id: "groupe-alternance",
    logo: "/partners/groupe-alternance.webp",
    name: "Groupe Alternance Narbonne",
  },
  {
    alt: "Le Fauteuil by Sylvie",
    href: "https://app.novatour.fr/place/le-fauteuil-by-sylvie?category=commerces&id=91ea043a-16b1-4174-9a85-182ad291a142",
    id: "le-fauteuil",
    logo: "/partners/le-fauteuil.webp",
    name: "Le Fauteuil by Sylvie",
  },
  {
    alt: "Gaïa",
    href: "https://app.novatour.fr/place/gaia?category=se+restaurer&id=a092f0f6-e198-4c1a-a8da-25173fd67f66",
    id: "gaia",
    logo: "/partners/gaia.webp",
    name: "Gaïa",
  },
  {
    alt: "ImmoSphera — Visitez autrement",
    href: "https://app.novatour.fr/place/agence-immosphera?category=professionnels&id=36246b5e-be3e-41a8-8de5-13823d06ac94",
    id: "immosphera",
    logo: "/partners/immosphera.webp",
    name: "ImmoSphera",
  },
  {
    alt: "Arc en Ciel — Mobilier & décoration",
    href: "https://app.novatour.fr/place/arc-en-ciel?category=commerces&id=21fe6bb0-7524-48f9-9d35-2c26f4617003",
    id: "arc-en-ciel",
    logo: "/partners/arc-en-ciel.webp",
    name: "Arc en Ciel",
  },
  {
    alt: "Indian Flame",
    href: "https://app.novatour.fr/place/indian-flame?category=se+restaurer&id=8e8a87ee-50f6-47a1-9f29-c7d99714d04e",
    id: "indian-flame",
    logo: "/partners/indian-flame.webp",
    name: "Indian Flame",
  },
  {
    alt: "WAW! — Work Another Way",
    href: "https://app.novatour.fr/place/le-waw-coworking?category=professionnels&id=cee17d8b-1274-4ef9-9251-d781539a820c",
    id: "waw",
    logo: "/partners/waw.webp",
    name: "WAW!",
  },
  {
    alt: "Le Cosy",
    href: "https://app.novatour.fr/place/le-cosy?category=h%C3%A9bergements&search=cosy&id=1d274a97-8e90-42c6-897f-a0928301562c",
    id: "le-cosy",
    logo: "/partners/le-cosy.webp",
    name: "Le Cosy",
  },
  {
    alt: "Le Bali",
    href: "https://app.novatour.fr/place/le-bali?category=h%C3%A9bergements&id=67290063-bf83-4a4f-874d-c1730203eff4",
    id: "le-bali",
    logo: "/partners/le-bali.webp",
    name: "Le Bali",
  },
  {
    alt: "Château de Jonquières — Hospitalité & Événementiel",
    href: "https://app.novatour.fr/place/chateau-de-jonquieres?category=professionnels&id=7ff876e1-2608-417a-a862-9f883238dd1e",
    id: "jonquieres",
    logo: "/partners/jonquieres.webp",
    name: "Château de Jonquières",
  },
  {
    alt: "Côte du Midi — Office de Tourisme",
    href: "https://app.novatour.fr/place/office-de-tourisme-port-la-nouvelle?category=tourismes&id=a989d2aa-1f3a-475d-8198-6fbb37e52b15",
    id: "cote-du-midi",
    logo: "/partners/cote-du-midi.webp",
    name: "Côte du Midi — Office de Tourisme",
  },
  {
    alt: "La Cascade de Moussan — Cuisine et tradition familiale",
    href: "https://app.novatour.fr/place/la-cascade-de-moussan?category=se+restaurer&id=84f25fd1-8892-498e-aeda-d0c7f3480753",
    id: "cascade-de-moussan",
    logo: "/partners/cascade-de-moussan.webp",
    name: "La Cascade de Moussan",
  },
  {
    alt: "Art Pub Déco — Agence de publicité, impression & enseigne",
    href: "https://app.novatour.fr/place/art-pub-deco?category=professionnels&id=0dfb4094-fd87-4766-9f37-18ad5a08cdc2",
    id: "art-pub-deco",
    logo: "/partners/art-pub-deco.webp",
    name: "Art Pub Déco",
  },
  {
    alt: "BunnyTech — Agence de communication",
    href: "https://app.novatour.fr/place/bunnytech?category=professionnels&id=daf31ee4-b096-4e8d-9033-49affaf1dcf8",
    id: "bunnytech",
    logo: "/partners/bunnytech.webp",
    name: "BunnyTech",
  },
];
