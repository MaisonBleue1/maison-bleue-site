import type { Lang } from '../i18n/config';
import type { Montants } from './lodgify';

// Lecture de l'API publique Lodgify (v2), au build uniquement. La clé (LODGIFY_API_KEY, fichier .env
// en local, variables d'environnement Vercel en production) n'est jamais envoyée au navigateur.
// Une seule requête par logement et par langue, mise en cache pour toute la durée du build.
// En cas d'absence de clé ou d'erreur, on renvoie null : le site se construit avec les données locales.
//
// Langue : l'API renvoie la traduction saisie dans Lodgify selon l'en-tête Accept-Language
// (vérifié le 2026-12-07 : la description de Samara Vista Lodge existe en français).

const API = 'https://api.lodgify.com/v2';
const acceptLanguage: Record<Lang, string> = { fr: 'fr-FR', en: 'en-US', es: 'es-ES' };

export interface DonneesLodgify {
  capacite: number | null;
  chambres: number | null;
  sallesDeBain: number | null;
  surface: number | null;
  /** Prix minimum par nuit en USD (saisi) et en EUR (converti par Lodgify), arrondis à l'unité. */
  prixMin: Montants | null;
  /** Position pour la carte du catalogue (approximative si l'adresse est masquée dans Lodgify). */
  position: { lat: number; lng: number; approximative: boolean } | null;
  /** Nom du logement dans Lodgify, par langue (null si illisible). */
  nom: Record<Lang, string | null>;
  /** URL absolues des photos, photo de couverture Lodgify en tête, puis l'ordre choisi dans Lodgify. */
  photos: string[];
  /** Paragraphes de la description, texte brut, par langue. */
  description: Record<Lang, string[]>;
  /** Équipements (libellés Lodgify), par langue. */
  equipements: Record<Lang, string[]>;
  /** Règles du séjour saisies dans Lodgify, pour le bloc « À savoir » de la fiche (voir proprietes/aSavoir.ts). */
  regles: ReglesSejour | null;
}

export interface ReglesSejour {
  /** Heure d'arrivée minimale et heure de départ maximale (0 à 23). */
  arrivee: number | null;
  depart: number | null;
  animaux: boolean | null;
  /** Enfants acceptés (case « adultes uniquement » de Lodgify décochée). */
  enfants: boolean | null;
  /** Délai minimum de réservation avant l'arrivée, en jours (0 : réservable le jour même). */
  delaiJours: number | null;
  /** Frais de ménage par séjour et frais par animal, en USD et en EUR, arrondis à l'unité. */
  menage: Montants | null;
  fraisAnimal: Montants | null;
  /** Réductions générales selon la durée (sans code ni dates) : « 10 % dès 7 nuits ». */
  reductions: { nuits: number; pourcent: number }[];
}

interface Piece {
  max_people?: number;
  bedrooms?: number;
  bathrooms?: number;
  area?: number;
  description?: string | null;
  images?: ({ url?: string | null; text?: string } | null)[];
  amenities?: Record<string, { text: string }[]>;
  pets_allowed?: boolean;
  adults_only?: boolean;
}

const cle = import.meta.env.LODGIFY_API_KEY as string | undefined;
const cache = new Map<string, Promise<Piece[] | null>>();

// Fiabilité (2026-12-07 : un build a perdu les données de 4 logements sur une coupure réseau,
// « fetch failed », et a publié des cartes « Photo à venir » et des fiches vides) :
// - au plus 3 requêtes à la fois, 4 essais par requête (attente croissante), 15 s maximum par essai ;
// - sur Vercel (variable VERCEL), un logement illisible fait échouer le build : la version en ligne
//   reste alors celle d'avant, plutôt qu'un site aux fiches vides. En local, simple avertissement.
const EN_PARALLELE = 3;
const ESSAIS = 4;
let enCours = 0;
const file: (() => void)[] = [];
const tour = async <T>(tache: () => Promise<T>): Promise<T> => {
  if (enCours >= EN_PARALLELE) await new Promise<void>((r) => file.push(r));
  enCours++;
  try {
    return await tache();
  } finally {
    enCours--;
    file.shift()?.();
  }
};
const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));

const telecharger = async <T>(chemin: string, lang: Lang): Promise<T> => {
  let derniere: unknown;
  for (let essai = 1; essai <= ESSAIS; essai++) {
    try {
      const r = await tour(() =>
        fetch(`${API}${chemin}`, {
          headers: { 'X-ApiKey': cle!, Accept: 'application/json', 'Accept-Language': acceptLanguage[lang] },
          signal: AbortSignal.timeout(15_000),
        }),
      );
      if (r.ok) return (await r.json()) as T;
      derniere = new Error(`HTTP ${r.status}`);
      if (r.status >= 400 && r.status < 500 && r.status !== 429) break; // clé ou logement refusé : inutile d'insister
    } catch (e) {
      derniere = e;
    }
    if (essai < ESSAIS) await pause(1000 * essai);
  }
  throw derniere;
};

const lire = (id: number, lang: Lang) => {
  const k = `${id}:${lang}`;
  if (!cache.has(k)) {
    cache.set(
      k,
      telecharger<Piece[]>(`/properties/${id}/rooms`, lang).catch((e: Error) => {
        const message = `[lodgify] logement ${id} (${lang}) illisible après ${ESSAIS} essais : ${e.message}.`;
        if (process.env.VERCEL) throw new Error(`${message} Build arrêté pour ne pas publier de fiche vide.`);
        console.warn(`${message} Données locales conservées.`);
        return null;
      }),
    );
  }
  return cache.get(k)!;
};

// Nom et photo de couverture du logement (/v2/properties/{id}, une requête par langue).
// Non bloquant : en cas d'erreur, le nom saisi dans proprietes.ts et l'ordre des photos de Lodgify restent.
interface Fiche {
  name?: string | null;
  image_url?: string | null;
}
const cacheFiches = new Map<string, Promise<Fiche | null>>();
const lireFiche = (id: number, lang: Lang) => {
  const k = `${id}:${lang}`;
  if (!cacheFiches.has(k)) {
    cacheFiches.set(
      k,
      telecharger<Fiche>(`/properties/${id}`, lang).catch((e: Error) => {
        console.warn(`[lodgify] nom et couverture du logement ${id} (${lang}) illisibles : ${e.message}.`);
        return null;
      }),
    );
  }
  return cacheFiches.get(k)!;
};
const absolue = (u?: string | null) => (typeof u === 'string' ? (u.startsWith('//') ? `https:${u}` : u) : null);

// Prix minimum par nuit de chaque logement (liste des propriétés, une seule requête par build).
// min_price : prix converti dans la devise du site de réservation Lodgify (EUR) ; original_min_price :
// prix saisi, dans la devise du compte (USD). Les deux sont gardés (devise choisie par le visiteur).
interface ProprieteListe {
  id: number;
  min_price?: number;
  original_min_price?: number;
  latitude?: number;
  longitude?: number;
  hide_address?: boolean;
}

// Position sur la carte du catalogue. Adresse masquée dans Lodgify (hide_address, cas de tous les
// logements au 2026-12-07) : position arrondie à une grille d'environ 550 m, calculée ici au build,
// pour que les coordonnées exactes n'arrivent jamais dans le navigateur (même principe qu'Airbnb).
const PAS_APPROXIMATIF = 0.005;
const positionDe = (l?: ProprieteListe) => {
  if (typeof l?.latitude !== 'number' || typeof l?.longitude !== 'number' || (!l.latitude && !l.longitude)) return null;
  const approximative = l.hide_address !== false;
  const arrondir = (x: number) => (approximative ? Math.round(x / PAS_APPROXIMATIF) * PAS_APPROXIMATIF : x);
  return { lat: Number(arrondir(l.latitude).toFixed(4)), lng: Number(arrondir(l.longitude).toFixed(4)), approximative };
};
let listePrix: Promise<Map<number, ProprieteListe> | null> | null = null;
const lirePrix = () =>
  (listePrix ??= telecharger<{ items?: ProprieteListe[] } | ProprieteListe[]>('/properties?page=1&size=50', 'en')
    .then((d) => new Map((Array.isArray(d) ? d : (d.items ?? [])).map((p) => [p.id, p])))
    .catch((e: Error) => {
      const message = `[lodgify] liste des prix illisible après ${ESSAIS} essais : ${e.message}.`;
      if (process.env.VERCEL) throw new Error(`${message} Build arrêté.`);
      console.warn(`${message} Cartes sans prix.`);
      return null;
    }));

// Règles du séjour (heures d'arrivée et de départ, délai de réservation) : /v2/rates/settings, une
// requête par logement et par build. Non bloquant : en cas d'erreur, la fiche s'affiche sans « À savoir ».
interface Frais {
  fee_type?: string;
  applied_for_nights?: number;
  frequency?: string;
  price?: { rate_type?: string; amount?: number | null };
}
interface Promotion {
  price?: { rate_type?: string; percentage?: number | null };
  minimum_stay_days?: number | null;
  early_booker_days?: number | null;
  last_minute_days?: number | null;
  booking_dates?: unknown[];
  stay_dates?: unknown[];
  codes?: unknown[];
}
interface ReglagesTarifs {
  check_in_hour?: number | null;
  check_out_hour?: number | null;
  advance_notice_days?: number | null;
  fees?: Frais[];
  promotions?: Promotion[];
  advance_notice_hours?: number | null;
}
// Frais saisis en USD (devise du compte). Conversion en EUR au taux qu'applique Lodgify, déduit de la liste
// des propriétés (min_price en EUR / original_min_price en USD) : vérifié le 2026-12-09 sur le site de
// réservation, arrondi à l'euro (ménage 138 € au Domaine, 55 € à Samara Vista Lodge, 42 € par cabina,
// 18 € au Studio Nalu ; animal 18 €).
const fraisFixe = (frais: Frais[] | undefined, type: string) => {
  const f = frais?.find((x) => x.fee_type === type && !x.applied_for_nights && x.frequency === 'PerStay' && x.price?.rate_type === 'Fixed');
  return typeof f?.price?.amount === 'number' && f.price.amount > 0 ? f.price.amount : null;
};
const tauxDe = (l?: ProprieteListe) => (l?.min_price && l?.original_min_price ? l.min_price / l.original_min_price : null);
const enDevises = (usd: number | null, taux: number | null): Montants | null =>
  usd == null || !taux ? null : { USD: Math.round(usd), EUR: Math.round(usd * taux) };

/** Taux EUR par USD appliqué par Lodgify (médiane des logements), ou null. Sert aux prix saisis en euros
 * hors Lodgify (Casa Iscaja, CMS) pour en déduire le montant en dollars. */
export const tauxEurParUsd = async () => {
  const taux = [...((await lirePrix())?.values() ?? [])].map(tauxDe).filter((t): t is number => !!t).sort((a, b) => a - b);
  return taux.length ? taux[Math.floor(taux.length / 2)] : null;
};
const reductionsDe = (promos: Promotion[] = []) =>
  promos
    .filter(
      (p) =>
        p.price?.rate_type === 'Percentage' &&
        typeof p.price.percentage === 'number' &&
        p.price.percentage > 0 &&
        typeof p.minimum_stay_days === 'number' &&
        p.minimum_stay_days > 1 &&
        !p.early_booker_days &&
        !p.last_minute_days &&
        !p.booking_dates?.length &&
        !p.stay_dates?.length &&
        !p.codes?.length,
    )
    .map((p) => ({ nuits: p.minimum_stay_days!, pourcent: p.price!.percentage! }))
    .sort((a, b) => a.nuits - b.nuits);
const heure = (h?: number | null) => (typeof h === 'number' && h >= 0 && h <= 23 ? h : null);
const lireReglages = (id: number) =>
  telecharger<ReglagesTarifs>(`/rates/settings?houseId=${id}`, 'en').catch((e: Error) => {
    console.warn(`[lodgify] règles du logement ${id} illisibles : ${e.message}. Fiche sans « À savoir ».`);
    return null;
  });

/** HTML Lodgify → paragraphes de texte brut (balises retirées, entités courantes décodées). */
// Texte vide renvoyé à null par Lodgify (Casa Oasis en anglais et en espagnol au 2026-12-12).
const paragraphes = (html?: string | null) =>
  (html ?? '')
    .split(/<\/p>|<br\s*\/?>\s*<br\s*\/?>/i)
    .map((p) =>
      p
        .replace(/<[^>]+>/g, '')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&#39;|&rsquo;/g, '’')
        .replace(/&quot;/g, '"')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    .filter(Boolean);

// Catégories d'équipements Lodgify, des plus recherchées aux moins recherchées (les 10 premières
// sont affichées d'office sur la fiche). « room » (composition des pièces : « 7 Chambre ») est écartée :
// chambres et salles de bain sont déjà dans la ligne de chiffres.
const ORDRE_CATEGORIES = ['entertainment', 'heating', 'outside', 'parking', 'cooking', 'laundry', 'livingroom', 'sleeping', 'sanitary', 'miscellaneous', 'further-info'];
const rang = (c: string) => (ORDRE_CATEGORIES.includes(c) ? ORDRE_CATEGORIES.indexOf(c) : ORDRE_CATEGORIES.length);

const equipementsDe = (piece: Piece) =>
  Object.entries(piece.amenities ?? {})
    .filter(([categorie]) => categorie !== 'room')
    .sort(([a], [b]) => rang(a) - rang(b))
    .flatMap(([, liste]) => liste)
    .map((a) => a.text?.trim())
    .filter((t): t is string => Boolean(t));

// Photo de couverture choisie dans Lodgify placée en tête (2026-12-11, demande de Sasha : elle sert de
// photo de carte). Repérée par son nom de fichier, l'URL pouvant changer de paramètres (?f=…) ; ajoutée
// si elle n'est pas dans la galerie.
const fichier = (u: string) => u.split('?')[0].split('/').pop() ?? u;
const avecCouverture = (photos: string[], couverture: string | null) => {
  if (!couverture?.startsWith('https://')) return photos;
  const reste = photos.filter((u) => fichier(u) !== fichier(couverture));
  return [photos.find((u) => fichier(u) === fichier(couverture)) ?? couverture, ...reste];
};

const nombre = (n?: number) => (typeof n === 'number' && n > 0 ? n : null);

/** Données d'un logement Lodgify dans les 3 langues, ou null (pas de clé, erreur réseau). */
export const donneesLodgify = async (id: number): Promise<DonneesLodgify | null> => {
  if (!cle) return null;
  const [fr, en, es, prix, reglages, ficheFr, ficheEn, ficheEs] = await Promise.all([
    lire(id, 'fr'),
    lire(id, 'en'),
    lire(id, 'es'),
    lirePrix(),
    lireReglages(id),
    lireFiche(id, 'fr'),
    lireFiche(id, 'en'),
    lireFiche(id, 'es'),
  ]);
  const ligne = prix?.get(id);
  const prixMin =
    typeof ligne?.original_min_price === 'number' && ligne.original_min_price > 0 && typeof ligne.min_price === 'number' && ligne.min_price > 0
      ? { USD: Math.round(ligne.original_min_price), EUR: Math.round(ligne.min_price) }
      : null;
  const base = en?.[0] ?? fr?.[0] ?? es?.[0];
  if (!base) return null;
  const parLangue = { fr: fr?.[0] ?? base, en: en?.[0] ?? base, es: es?.[0] ?? base };
  return {
    capacite: nombre(base.max_people),
    chambres: nombre(base.bedrooms),
    sallesDeBain: nombre(base.bathrooms),
    surface: nombre(base.area),
    prixMin,
    position: positionDe(ligne),
    nom: { fr: ficheFr?.name?.trim() || null, en: ficheEn?.name?.trim() || null, es: ficheEs?.name?.trim() || null },
    photos: avecCouverture(
      (base.images ?? []).map((i) => absolue(i?.url)).filter((u): u is string => !!u && u.startsWith('https://')),
      absolue(ficheEn?.image_url ?? ficheFr?.image_url ?? ficheEs?.image_url),
    ),
    description: {
      fr: paragraphes(parLangue.fr.description),
      en: paragraphes(parLangue.en.description),
      es: paragraphes(parLangue.es.description),
    },
    equipements: {
      fr: equipementsDe(parLangue.fr),
      en: equipementsDe(parLangue.en),
      es: equipementsDe(parLangue.es),
    },
    regles: reglages
      ? {
          arrivee: heure(reglages.check_in_hour),
          depart: heure(reglages.check_out_hour),
          animaux: typeof base.pets_allowed === 'boolean' ? base.pets_allowed : null,
          enfants: typeof base.adults_only === 'boolean' ? !base.adults_only : null,
          // Délai retenu seulement si jours et heures concordent (cabinas au 2026-12-09 : « 1 jour » mais
          // « 14 heures », réglage ambigu, donc pas affiché).
          delaiJours:
            typeof reglages.advance_notice_days === 'number' && reglages.advance_notice_hours === reglages.advance_notice_days * 24
              ? reglages.advance_notice_days
              : null,
          menage: enDevises(fraisFixe(reglages.fees, 'CleaningFee'), tauxDe(ligne)),
          fraisAnimal: base.pets_allowed ? enDevises(fraisFixe(reglages.fees, 'PetFee'), tauxDe(ligne)) : null,
          reductions: reductionsDe(reglages.promotions),
        }
      : null,
  };
};
