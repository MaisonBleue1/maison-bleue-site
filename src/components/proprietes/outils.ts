import type { Lang } from '../../i18n/config';
import { routesFiche } from '../../i18n/routes';
import { formaterMontants } from '../../content/devises';
import { contact } from '../../content/accueil/contact';
import { parCatalogue, type Catalogue, type Photo, type Propriete } from '../../content/proprietes';
import { carte, type Accord } from '../../content/proprietes/carte';

/** Remplace les marqueurs {nom}, {n}, {total}… d'un modèle de texte. */
export const remplir = (modele: string, valeurs: Record<string, string | number>) =>
  modele.replace(/\{(\w+)\}/g, (tout, cle: string) => (cle in valeurs ? String(valeurs[cle]) : tout));

/** Singulier ou pluriel selon n. */
export const accord = (a: Accord, n: number) => remplir(n === 1 ? a.un : a.plusieurs, { n });

/** Lien WhatsApp avec un message pré-rempli (numéro repris du bloc contact de l'accueil). */
export const lienWhatsapp = (message: string) => `${contact.fr.whatsapp.href}?text=${encodeURIComponent(message)}`;

/** Clé de route des fiches d'un catalogue. */
const cleFiche = { vacances: 'vacances', 'longue-duree': 'longueDuree', partenaire: 'partenaires' } as const;

/**
 * La propriété a une fiche sur notre site : longue durée, partenaires (contact WhatsApp Business),
 * logements Lodgify (encadré de réservation) et Casa Iscaja.
 */
export const aUneFiche = (p: Propriete) =>
  p.catalogue !== 'vacances' || Boolean(p.ficheSurSite || p.lodgifyId);

/** Chemins de la fiche d'une propriété dans les 3 langues, ou null si elle n'en a pas. */
export const cheminsFiche = (p: Propriete) => (aUneFiche(p) ? routesFiche(cleFiche[p.catalogue], p.slug) : null);

/** Paramètres de mesure ajoutés aux liens vers le site des propriétaires (Casa Iscaja). */
const utm = { utm_source: 'maisonbleuecr.com', utm_medium: 'referral', utm_campaign: 'catalogue-vacances' };

export type LienCarte =
  | { type: 'interne'; href: string }
  | { type: 'lodgify'; href: string }
  | { type: 'proprietaires'; href: string; domaine: string }
  /** Lien Lodgify pas encore fourni : la carte n'est pas cliquable. */
  | { type: 'a-venir' };

/** Destination du clic sur une carte. */
export const lienCarte = (p: Propriete, lang: Lang): LienCarte => {
  const fiche = cheminsFiche(p);
  if (fiche) return { type: 'interne', href: fiche[lang] };
  const externe = p.lienExterne?.[lang] ?? null;
  if (!externe) return { type: 'a-venir' };
  if (!p.compteExterne) return { type: 'lodgify', href: externe };
  const url = new URL(externe);
  for (const [cle, valeur] of Object.entries(utm)) url.searchParams.set(cle, valeur);
  url.searchParams.set('utm_content', p.slug);
  return { type: 'proprietaires', href: url.href, domaine: url.hostname.replace(/^www\./, '') };
};

/** Infos chiffrées réellement connues (jamais de valeur devinée : un champ null est omis). */
export const faits = (p: Propriete, lang: Lang) => {
  const t = carte[lang];
  return [
    p.capacite != null && accord(t.capacite, p.capacite),
    p.chambres != null && accord(t.chambres, p.chambres),
    p.sallesDeBain != null && accord(t.sallesDeBain, p.sallesDeBain),
    // Surface retirée des cartes le 2026-12-12 (demande de Sasha) : voyageurs, chambres, salles de bain.
    // Elle reste sur la fiche.
  ].filter((f): f is string => Boolean(f));
};

/** Chemins statiques des fiches d'un catalogue (getStaticPaths des pages [slug].astro). */
export const cheminsStatiques = (catalogue: Catalogue) =>
  parCatalogue(catalogue).filter(aUneFiche).map((propriete) => ({ params: { slug: propriete.slug }, props: { propriete } }));

/**
 * Source d'une photo pour <Image> : image du projet, ou URL distante (Lodgify) dont astro:assets
 * lit les dimensions au build (inferSize).
 */
export const sourceImage = (photo: Photo) =>
  typeof photo.src !== 'string'
    ? ({ src: photo.src } as const)
    : photo.largeur && photo.hauteur
      ? ({ src: photo.src, width: photo.largeur, height: photo.hauteur } as const)
      : ({ src: photo.src, inferSize: true } as const);

/** Prix minimum par nuit formaté dans la langue, dans les deux devises ({ USD: « $520 », EUR: « €479 » }),
 * ou null. À afficher avec ui/Montant.astro. */
export const prixFormate = (p: Propriete, lang: Lang) => (p.prixMin ? formaterMontants(p.prixMin, lang) : null);

/** Loyer mensuel formaté dans la langue (« 1 350 $ », « $1,350 »), ou null. */
export const loyerFormate = (p: Propriete, lang: Lang) =>
  p.loyer != null
    ? new Intl.NumberFormat({ fr: 'fr-FR', en: 'en-US', es: 'es-ES' }[lang], { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 }).format(p.loyer)
    : null;
