import { inferRemoteSize } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/config';
import { donneesLodgify, tauxEurParUsd, type ReglesSejour } from './lodgifyApi';
import type { Montants } from './lodgify';
import { traductionsDescriptions } from './proprietes/traductions';
import { aSavoirLodgify, type LigneASavoir } from './proprietes/aSavoir';
import { proprietesSanity } from './sanity';

// Propriétés des trois catalogues, au format commun des composants.
// Deux sources (décision du 2026-12-09) :
//   - les locations de vacances Lodgify, saisies ici (numéro Lodgify, ordre, mise en avant) ;
//   - le CMS Sanity (src/content/sanity.ts) : longue durée, partenaires, et Casa Iscaja par exception
//     (son propre compte Lodgify, hors de portée de notre API).
//
// Logements Lodgify (lodgifyId) : photos, capacité, chambres, salles de bain, surface, description et
// équipements sont lus dans l'API Lodgify au build (src/content/lodgifyApi.ts), dans les 3 langues.
// Une valeur saisie ici a priorité sur Lodgify. Autres propriétés : en attente de Martin.
// Règle : on ne devine rien. Un champ inconnu reste à null et l'interface affiche un emplacement marqué.

export type Catalogue = 'vacances' | 'longue-duree' | 'partenaire';
export type Localise<T = string> = Record<Lang, T>;

export interface Photo {
  /** Image du projet (astro:assets) ou URL distante (photos Lodgify, optimisées au build). */
  src: ImageMetadata | string;
  alt: Localise;
  /** Dimensions d'une photo distante, lues une seule fois au build (voir dimensionsDistantes). */
  largeur?: number;
  hauteur?: number;
}

export interface Propriete {
  /** Nom saisi ici ou dans le CMS ; pour l'affichage, utiliser nomDe (nom Lodgify par langue s'il existe). */
  nom: string;
  /** Logements Lodgify : nom saisi dans Lodgify, par langue (2026-12-11 : Lodgify fait foi pour le nom). */
  noms?: Localise | null;
  slug: string;
  catalogue: Catalogue;
  /** Numéro du logement dans Lodgify : ses données sont lues dans l'API au build. */
  lodgifyId?: number;
  /** Vacances : fiche sur le portail Lodgify (ou casaiscaja.com), par langue. */
  lienExterne?: Localise<string | null>;
  /** Vrai pour Casa Iscaja : autre compte Lodgify (sa réservation ne passe pas par notre barre de recherche). */
  compteExterne?: boolean;
  /** Vacances : fiche sur notre site (CMS) au lieu d'un lien vers le portail. Casa Iscaja (RDV du 2026-12-07). */
  ficheSurSite?: boolean;
  lieu: string | null;
  capacite: number | null;
  chambres: number | null;
  sallesDeBain: number | null;
  surface?: number | null;
  /** Longue durée : disponibilité ou durée minimale. */
  disponibilite?: Localise | null;
  accroche: Localise | null;
  /** Paragraphes de description de la fiche. */
  description: Localise<string[]> | null;
  /** Prix minimum par nuit, en USD et en EUR (logements Lodgify, lu au build ; Casa Iscaja : prixMinEur converti). */
  prixMin?: Montants | null;
  /** Prix minimum par nuit saisi en euros dans le CMS (logement hors de notre compte Lodgify). */
  prixMinEur?: number | null;
  /** Position sur la carte du catalogue vacances (Lodgify, approximative si l'adresse est masquée). */
  position?: { lat: number; lng: number; approximative: boolean } | null;
  equipements: Localise<string[]> | null;
  photos: Photo[];
  /** Point focal de la photo de carte (CSS object-position), quand le recadrage 3/2 centré tombe mal :
   *  photo en portrait par exemple. */
  cadrageCarte?: string;
  misEnAvant: boolean;
  ordre: number;
  actif: boolean;
  seo?: { title: Localise; description: Localise } | null;
  /** Longue durée : loyer mensuel en USD (CMS). Null : « Prix sur demande ». */
  loyer?: number | null;
  /** Partenaires : type de séjour (CMS), affiché sur la carte. */
  typeSejour?: 'court' | 'court-long' | 'long' | null;
  /** Longue durée : ce qui est inclus dans le loyer (CMS). */
  inclus?: Localise<string[]> | null;
  /** Conditions et infos pratiques (CMS). */
  aSavoir?: Localise<LigneASavoir[]> | null;
  /** Règles du séjour qui priment sur celles de Lodgify pour le bloc « À savoir » (voir proprietes/aSavoir.ts). */
  regles?: Partial<ReglesSejour>;
}

const inconnu = { lieu: null, capacite: null, chambres: null, sallesDeBain: null, accroche: null, description: null, equipements: null, photos: [] };

const saisies: Propriete[] = [
  // — Locations de vacances, compte Lodgify Maison Bleue (site Lodgify n° 670939) —
  // Numéros Lodgify : Domaine #866203, Cabina Ocean #866202, Cabina Jungle #866204, Studio Nalu #871350.
  // Liens null tant que le portail n'est pas republié avec tous les logements (voir lodgify.ts).
  // Accueil (RDV du 2026-12-07) : 3 maisons mises en avant, dans cet ordre : Domaine Casa Suave,
  // Samara Vista Lodge, Casa Iscaja (ordreAccueil, en bas du fichier) ; Casa Oasis en 4e depuis le 2026-12-18.
  // Ordre du catalogue des vacances (demande de Martin transmise par Sasha le 2026-12-16) : Domaine 1,
  // Casa Iscaja 2 (champ « ordre » dans Sanity), Samara Vista Lodge 3, Casa Oasis 4, Cabina Ocean 5,
  // Cabina Jungle 6, Studio Nalu 7, Solara 8, puis les suivants.
  // Domaine : photo principale en portrait, même prise de vue que celles des cabinas (paysage, cadrées sur
  // la piscine) ; cadrageCarte aligne la carte sur les leurs (demande de Sasha du 2026-12-07).
  // regles : délais de réservation et accueil des enfants confirmés par Martin (transmis par Sasha le 2026-12-09) :
  // Casa Suave (Domaine et cabinas) 3 jours avant l'arrivée, Samara Vista Lodge et Studio Nalu le jour même ;
  // adultes et enfants partout. Ils priment sur Lodgify, qui n'est pas encore à jour (voir etat-projet.md).
  { nom: 'Casa Suave · Domaine', slug: 'casa-suave-domaine', catalogue: 'vacances', lodgifyId: 866203, lienExterne: { fr: null, en: null, es: null }, ...inconnu, regles: { delaiJours: 3, enfants: true }, cadrageCarte: '50% 87%', misEnAvant: true, ordre: 1, actif: true },
  // Lodgify #835800. Lien vers le portail Lodgify retiré le 2026-12-11 (aucun renvoi vers le portail).
  {
    nom: 'Samara Vista Lodge',
    slug: 'samara-vista-lodge',
    catalogue: 'vacances',
    lodgifyId: 835800,
    lienExterne: { fr: null, en: null, es: null },
    ...inconnu,
    regles: { delaiJours: 0, enfants: true },
    misEnAvant: true,
    ordre: 3,
    actif: true,
  },
  // Photo de carte et nom : ceux de Lodgify (photo de couverture, nom du logement), depuis le 2026-12-11.
  // Le nom saisi ici ne sert que si Lodgify est illisible.
  { nom: 'Casa Suave · Cabina Ocean', slug: 'casa-suave-cabina-ocean', catalogue: 'vacances', lodgifyId: 866202, lienExterne: { fr: null, en: null, es: null }, ...inconnu, regles: { delaiJours: 3, enfants: true }, misEnAvant: false, ordre: 5, actif: true },
  { nom: 'Casa Suave · Cabina Jungle', slug: 'casa-suave-cabina-jungle', catalogue: 'vacances', lodgifyId: 866204, lienExterne: { fr: null, en: null, es: null }, ...inconnu, regles: { delaiJours: 3, enfants: true }, misEnAvant: false, ordre: 6, actif: true },
  // Solara (#874999) et Casa Oasis (#877526) : mis en ligne le 2026-12-12 (demande de Sasha). Règles du séjour
  // lues dans Lodgify (« adultes uniquement » coché pour les deux : « Enfants bienvenus » non affiché).
  { nom: 'Solara', slug: 'solara', catalogue: 'vacances', lodgifyId: 874999, lienExterne: { fr: null, en: null, es: null }, ...inconnu, misEnAvant: false, ordre: 8, actif: true },
  { nom: 'Casa Oasis', slug: 'casa-oasis', catalogue: 'vacances', lodgifyId: 877526, lienExterne: { fr: null, en: null, es: null }, ...inconnu, misEnAvant: true, ordre: 4, actif: true },
  { nom: 'Studio Nalu', slug: 'studio-nalu', catalogue: 'vacances', lodgifyId: 871350, lienExterne: { fr: null, en: null, es: null }, ...inconnu, regles: { delaiJours: 0, enfants: true }, misEnAvant: false, ordre: 7, actif: true },
  // Casa Iscaja, longue durée et partenaires : dans le CMS Sanity (src/content/sanity.ts).
];

/** Nombre de photos Lodgify gardées par logement (galerie de fiche). */
const PHOTOS_MAX = 20;
const motPhoto: Localise = { fr: 'photo', en: 'photo', es: 'foto' };

/** Nom affiché d'une propriété dans une langue : nom Lodgify s'il existe, sinon nom saisi. */
export const nomDe = (p: Pick<Propriete, 'nom' | 'noms'>, lang: Lang) => p.noms?.[lang] ?? p.nom;

// Une langue compte comme « pas traduite dans Lodgify » si son texte est vide, identique à l'anglais de
// Lodgify, ou identique à notre texte anglais de référence (Casa Oasis : anglais saisi dans la case
// française de Lodgify, cases anglaise et espagnole vides au 2026-12-12).
const descriptionDe = (lodgify: Record<Lang, string[]>, traduction: Partial<Record<Lang, string[]>> = {}): Record<Lang, string[]> => {
  const texte = (t?: string[]) => (t ?? []).join(' ').replace(/\s+/g, ' ').trim();
  const pasTraduite = (lang: Lang) =>
    !texte(lodgify[lang]) || (lang !== 'en' && texte(lodgify[lang]) === texte(lodgify.en)) || (lang !== 'en' && !!traduction.en && texte(lodgify[lang]) === texte(traduction.en));
  const choisir = (lang: Lang) => (pasTraduite(lang) && traduction[lang]?.length ? traduction[lang]! : lodgify[lang]);
  return { fr: choisir('fr'), en: choisir('en'), es: choisir('es') };
};

/** Complète une propriété avec ses données Lodgify (les valeurs saisies ici ont priorité). */
const completer = async (p: Propriete): Promise<Propriete> => {
  if (!p.lodgifyId) return p;
  const l = await donneesLodgify(p.lodgifyId);
  if (!l) return p;
  const avecTexte = (r: Record<Lang, string[]>) => (r.fr.length || r.en.length || r.es.length ? r : null);
  // Nom par langue ; une langue non traduite dans Lodgify prend le nom anglais, puis français.
  const nomLodgify = (lang: Lang) => l.nom[lang] ?? l.nom.en ?? l.nom.fr ?? l.nom.es;
  const noms = nomLodgify('fr') ? { fr: nomLodgify('fr')!, en: nomLodgify('en')!, es: nomLodgify('es')! } : null;
  return {
    ...p,
    noms: p.noms ?? noms,
    capacite: p.capacite ?? l.capacite,
    chambres: p.chambres ?? l.chambres,
    sallesDeBain: p.sallesDeBain ?? l.sallesDeBain,
    surface: p.surface ?? l.surface,
    prixMin: p.prixMin ?? l.prixMin,
    position: p.position ?? positionsManuelles[p.slug] ?? l.position,
    // Description : saisie locale, sinon Lodgify. Une langue que Lodgify renvoie en anglais (pas encore
    // traduite par Martin) prend notre traduction (proprietes/traductions.ts) ; dès que Martin saisit le
    // texte dans Lodgify, c'est le sien qui s'affiche (2026-12-12 : Cabina Ocean et Jungle traduites).
    description: p.description ?? avecTexte(descriptionDe(l.description, traductionsDescriptions[p.slug])),
    equipements: p.equipements ?? avecTexte(l.equipements),
    aSavoir: p.aSavoir ?? aSavoirLodgify(l.regles && { ...l.regles, ...p.regles }),
    photos: p.photos.length
      ? p.photos
      : l.photos.slice(0, PHOTOS_MAX).map((src, i) => ({
          src,
          alt: {
            fr: `${noms?.fr ?? p.nom}, ${motPhoto.fr} ${i + 1}`,
            en: `${noms?.en ?? p.nom}, ${motPhoto.en} ${i + 1}`,
            es: `${noms?.es ?? p.nom}, ${motPhoto.es} ${i + 1}`,
          },
        })),
  };
};

/**
 * Dimensions des photos distantes, lues une fois par build et par photo, avec 3 essais.
 * Sans cela, astro:assets (inferSize) relit chaque photo à chaque page qui l'affiche : des centaines
 * de requêtes simultanées vers le CDN de Lodgify, dont une échouait au hasard et cassait le build
 * (constaté le 2026-12-07). Une photo illisible après 3 essais est retirée, avec un avertissement.
 */
const cacheDimensions = new Map<string, Promise<{ width: number; height: number } | null>>();
const dimensions = (url: string) => {
  if (!cacheDimensions.has(url)) {
    cacheDimensions.set(
      url,
      (async () => {
        for (let essai = 1; essai <= 3; essai++) {
          try {
            const { width, height } = await inferRemoteSize(url);
            if (width && height) return { width, height };
          } catch {
            await new Promise((r) => setTimeout(r, 400 * essai));
          }
        }
        console.warn(`[photos] dimensions illisibles, photo retirée : ${url}`);
        return null;
      })(),
    );
  }
  return cacheDimensions.get(url)!;
};

const dimensionsDistantes = async (p: Propriete): Promise<Propriete> => {
  const photos: Photo[] = [];
  for (const photo of p.photos) {
    if (typeof photo.src !== 'string' || (photo.largeur && photo.hauteur)) {
      photos.push(photo);
      continue;
    }
    const d = await dimensions(photo.src);
    if (d) photos.push({ ...photo, largeur: d.width, hauteur: d.height });
  }
  return { ...p, photos };
};

// Positions sur la carte saisies ici (priorité sur Lodgify). Vérifiées le 2026-12-16 sur les liens Google
// Maps de Martin : les positions Lodgify sont justes à 40 m près (Domaine, Cabinas, Casa Oasis, Nalu,
// Solara) et Casa Iscaja tombe au même point. Nalu et Solara sont au même endroit (centre de Sámara, pin
// « Samara Adventures » 9,88302 ; -85,52766), mais l'arrondi de leurs deux positions Lodgify les plaçait à
// 550 m l'un de l'autre : même position pour les deux, donnée ici.
// Positions des propriétés hors de notre compte Lodgify. Casa Iscaja : code Plus
// « VG3J+Q3 Puerto Carrillo » donné par Sasha le 2026-12-11 (9,85444 ; -85,46981), arrondi comme les
// logements Lodgify à adresse masquée (grille d'environ 550 m) : l'emplacement exact n'est jamais publié.
const PAS_APPROXIMATIF = 0.005;
const approximative = (lat: number, lng: number) => ({
  lat: Number((Math.round(lat / PAS_APPROXIMATIF) * PAS_APPROXIMATIF).toFixed(4)),
  lng: Number((Math.round(lng / PAS_APPROXIMATIF) * PAS_APPROXIMATIF).toFixed(4)),
  approximative: true,
});
const centreSamara = approximative(9.8830182, -85.5276599);
const positionsManuelles: Record<string, Propriete['position']> = {
  'studio-nalu': centreSamara,
  solara: centreSamara,
  'casa-iscaja': approximative(9.8544375, -85.4698125),
  // Casa Hippie (longue durée, Barrio Los Monos) : 9°54'28.1"N 85°31'49.4"W, donné par Sasha le 2026-12-12.
  'casa-hippie': approximative(9.907806, -85.530389),
};

// Prix saisi en euros dans le CMS (Casa Iscaja) : montant en dollars déduit au taux de Lodgify. Sans taux
// (API Lodgify illisible), pas de prix plutôt qu'un montant faux dans l'une des devises.
const tauxEur = await tauxEurParUsd();
const prixDepuisEuros = (eur: number | null | undefined): Montants | null =>
  eur != null && tauxEur ? { EUR: Math.round(eur), USD: Math.round(eur / tauxEur) } : null;

export const proprietes: Propriete[] = [
  ...(await Promise.all(saisies.map(async (s) => dimensionsDistantes(await completer(s))))),
  // Photos Sanity : dimensions déjà connues (métadonnées de l'image), rien à relire.
  ...(await proprietesSanity()).map((p) => ({
    ...p,
    position: p.position ?? positionsManuelles[p.slug] ?? p.position,
    prixMin: p.prixMin ?? prixDepuisEuros(p.prixMinEur),
  })),
];

export const parCatalogue = (c: Catalogue) =>
  proprietes.filter((p) => p.actif && p.catalogue === c).sort((a, b) => a.ordre - b.ordre);

// L'accueil garde son ordre (RDV du 2026-12-07), indépendant de celui du catalogue.
// 2026-12-18 (demande de Sasha) : Casa Oasis ajoutée en 4e carte.
const ordreAccueil = ['casa-suave-domaine', 'samara-vista-lodge', 'casa-iscaja', 'casa-oasis'];
const rangAccueil = (p: Propriete) => {
  const i = ordreAccueil.indexOf(p.slug);
  return i < 0 ? ordreAccueil.length + p.ordre : i;
};
export const misesEnAvant = () =>
  proprietes
    .filter((p) => p.actif && p.catalogue === 'vacances' && p.misEnAvant)
    .sort((a, b) => rangAccueil(a) - rangAccueil(b));
