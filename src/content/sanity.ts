import type { Lang } from '../i18n/config';
import type { Localise, Photo, Propriete } from './proprietes';

// Lecture du CMS Sanity au build (projet de Martin e4n8da5v, dataset public en lecture : pas de clé).
// Périmètre du CMS (décision du 2026-12-09) : blog, longue durée, partenaires, et Casa Iscaja par
// exception (son propre compte Lodgify). Les locations de vacances Lodgify ne passent jamais par ici.
// Pas de dépendance : l'API HTTP de requêtes GROQ suffit pour un site statique.
//
// Fiabilité, comme pour Lodgify : 4 essais. Sur Vercel, un CMS illisible fait échouer le build (la
// version en ligne reste en place) ; en local, on continue sans le contenu du CMS, avec un avertissement.

const PROJET = 'e4n8da5v';
const DATASET = 'production';
const VERSION = '2025-02-19';

export const requeteSanity = async <T>(requete: string, params: Record<string, unknown> = {}): Promise<T | null> => {
  const url = new URL(`https://${PROJET}.apicdn.sanity.io/v${VERSION}/data/query/${DATASET}`);
  url.searchParams.set('query', requete);
  for (const [cle, valeur] of Object.entries(params)) url.searchParams.set(`$${cle}`, JSON.stringify(valeur));
  let derniere: unknown;
  for (let essai = 1; essai <= 4; essai++) {
    try {
      const reponse = await fetch(url, { signal: AbortSignal.timeout(15000) });
      if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
      return ((await reponse.json()) as { result: T }).result;
    } catch (e) {
      derniere = e;
      await new Promise((r) => setTimeout(r, 500 * essai));
    }
  }
  const message = `[sanity] lecture impossible après 4 essais (${String(derniere)})`;
  if (process.env.VERCEL) throw new Error(message);
  console.warn(`${message} : le site est construit sans le contenu du CMS.`);
  return null;
};

type Blocs = { _type: string; children?: { text?: string }[] }[];
type ListeL = Partial<Record<Lang, string[]>>;
type TexteL = Partial<Record<Lang, string>>;

interface DocPropriete {
  nom: string;
  slug: string;
  catalogue: 'longue-duree' | 'partenaire' | 'vacances-externe';
  lienReservation?: TexteL | null;
  misEnAvant?: boolean | null;
  loyer?: number | null;
  prixNuitMin?: number | null;
  typeSejour?: 'court' | 'court-long' | 'long' | null;
  lieu?: string | null;
  capacite?: number | null;
  chambres?: number | null;
  sallesDeBain?: number | null;
  surface?: number | null;
  disponibilite?: TexteL | null;
  accroche?: TexteL | null;
  description?: Partial<Record<Lang, Blocs>> | null;
  equipements?: ListeL | null;
  inclus?: ListeL | null;
  aSavoir?: ListeL | null;
  photos?: { url: string; largeur: number; hauteur: number; hotspot?: { x: number; y: number } | null; alt?: TexteL | null }[] | null;
  ordre?: number | null;
  actif?: boolean | null;
  seo?: { title?: TexteL | null; description?: TexteL | null } | null;
}

const REQUETE = `*[_type == "propriete" && defined(slug.current)] | order(ordre asc) {
  nom, "slug": slug.current, catalogue, lienReservation, misEnAvant, loyer, prixNuitMin, typeSejour, lieu, capacite,
  chambres, sallesDeBain, surface, disponibilite, accroche, description, equipements, inclus, aSavoir,
  "photos": photos[defined(asset)] {
    "url": asset->url,
    "largeur": asset->metadata.dimensions.width,
    "hauteur": asset->metadata.dimensions.height,
    hotspot, alt
  },
  ordre, actif, seo
}`;

const langues: Lang[] = ['fr', 'en', 'es'];

/** Texte traduit : une langue vide reprend le français (jamais de champ vide à l'écran). */
const texte = (t?: TexteL | null): Localise | null => {
  if (!t?.fr && !t?.en && !t?.es) return null;
  const repli = t.fr ?? t.en ?? t.es ?? '';
  return { fr: t.fr || repli, en: t.en || repli, es: t.es || repli };
};

const listeL = (l?: ListeL | null): Localise<string[]> | null => {
  if (!l || !langues.some((lang) => l[lang]?.length)) return null;
  const repli = l.fr ?? l.en ?? l.es ?? [];
  return { fr: l.fr?.length ? l.fr : repli, en: l.en?.length ? l.en : repli, es: l.es?.length ? l.es : repli };
};

/** Texte riche → paragraphes (le gabarit de fiche affiche des paragraphes simples). */
const paragraphes = (d?: Partial<Record<Lang, Blocs>> | null): Localise<string[]> | null => {
  if (!d) return null;
  const versTexte = (b?: Blocs) => (b ?? []).filter((x) => x._type === 'block').map((x) => (x.children ?? []).map((c) => c.text ?? '').join('').trim()).filter(Boolean);
  return listeL({ fr: versTexte(d.fr), en: versTexte(d.en), es: versTexte(d.es) });
};

const lien = (t?: TexteL | null): Localise<string | null> | undefined => (t ? { fr: t.fr ?? null, en: t.en ?? t.fr ?? null, es: t.es ?? t.fr ?? null } : undefined);

const versPropriete = (d: DocPropriete): Propriete => {
  const photos: Photo[] = (d.photos ?? []).map((p, i) => ({
    src: p.url,
    largeur: p.largeur,
    hauteur: p.hauteur,
    alt: texte(p.alt) ?? { fr: `${d.nom}, photo ${i + 1}`, en: `${d.nom}, photo ${i + 1}`, es: `${d.nom}, foto ${i + 1}` },
  }));
  const point = d.photos?.[0]?.hotspot;
  const seoTitre = texte(d.seo?.title);
  const seoDescription = texte(d.seo?.description);
  const externe = d.catalogue === 'vacances-externe';
  return {
    nom: d.nom,
    slug: d.slug,
    catalogue: d.catalogue === 'vacances-externe' ? 'vacances' : d.catalogue,
    ...(externe && { compteExterne: true, ficheSurSite: true, lienExterne: lien(d.lienReservation) }),
    lieu: d.lieu ?? null,
    capacite: d.capacite ?? null,
    chambres: d.chambres ?? null,
    sallesDeBain: d.sallesDeBain ?? null,
    surface: d.surface ?? null,
    disponibilite: texte(d.disponibilite),
    accroche: texte(d.accroche),
    description: paragraphes(d.description),
    equipements: listeL(d.equipements),
    inclus: listeL(d.inclus),
    aSavoir: listeL(d.aSavoir),
    loyer: d.loyer ?? null,
    // Casa Iscaja : prix minimum par nuit saisi en euros dans le Studio (son compte Lodgify n'est pas lu par
    // notre API). Converti en dollars au taux de Lodgify dans proprietes.ts (prixMinEur → prixMin).
    prixMinEur: externe && d.prixNuitMin != null ? d.prixNuitMin : undefined,
    typeSejour: d.typeSejour ?? null,
    photos,
    // Point focal choisi dans le Studio (hotspot de la 1re photo) : cadrage de la carte.
    cadrageCarte: point ? `${Math.round(point.x * 100)}% ${Math.round(point.y * 100)}%` : undefined,
    misEnAvant: externe ? Boolean(d.misEnAvant) : false,
    ordre: d.ordre ?? 10,
    actif: d.actif !== false,
    seo: seoTitre && seoDescription ? { title: seoTitre, description: seoDescription } : null,
  };
};

/** Propriétés gérées dans le CMS, au format commun des catalogues. */
export const proprietesSanity = async (): Promise<Propriete[]> => ((await requeteSanity<DocPropriete[]>(REQUETE)) ?? []).map(versPropriete);
