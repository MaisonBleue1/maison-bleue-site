import type { Lang } from '../../i18n/config';
import type { ReglesSejour } from '../lodgifyApi';
import { formaterMontants, type TexteParDevise } from '../devises';
import type { Montants } from '../lodgify';

// Bloc « À savoir » des logements Lodgify, généré au build à partir des règles saisies dans Lodgify
// (demande de Sasha du 2026-12-09) : si Martin change une heure d'arrivée dans Lodgify, la fiche suit.
// « Adultes uniquement » jamais affiché : Martin a confirmé adultes et enfants partout (2026-12-09) ;
// « Enfants bienvenus » s'affiche quand les enfants sont acceptés.
// Frais de ménage et d'animaux : phrase en dollars et en euros (devise choisie par le visiteur, 2026-12-12),
// euros convertis comme le fait Lodgify (voir lodgifyApi.ts). Frais « court séjour » (≤ 2 nuits) non affichés.
// Une valeur saisie dans proprietes.ts (aSavoir) reste prioritaire.

const heureLocale: Record<Lang, (h: number) => string> = {
  fr: (h) => `${h} h`,
  en: (h) => `${h % 12 || 12} ${h < 12 ? 'am' : 'pm'}`,
  es: (h) => `${String(h).padStart(2, '0')}:00`,
};

const textes: Record<
  Lang,
  {
    arrivee: (h: string) => string;
    depart: (h: string) => string;
    animauxOui: string;
    animauxFrais: (m: string) => string;
    animauxNon: string;
    enfants: string;
    memeJour: string;
    veille: string;
    delai: (j: number) => string;
    menage: (m: string) => string;
    reduction: (r: string) => string;
    palier: (p: number, n: number) => string;
  }
> = {
  fr: {
    arrivee: (h) => `Arrivée à partir de ${h}`,
    depart: (h) => `Départ avant ${h}`,
    animauxOui: 'Animaux acceptés',
    animauxFrais: (m) => `Animaux acceptés (${m} par animal et par séjour)`,
    animauxNon: 'Animaux non acceptés',
    enfants: 'Enfants bienvenus',
    memeJour: 'Réservation possible le jour même, selon disponibilité',
    veille: 'Réservation au plus tard la veille de l’arrivée',
    delai: (j) => `Réservation au moins ${j} jours avant l’arrivée`,
    menage: (m) => `Frais de ménage : ${m} par séjour`,
    reduction: (r) => `Réduction ${r}`,
    palier: (p, n) => `de ${p} % dès ${n} nuits`,
  },
  en: {
    arrivee: (h) => `Check-in from ${h}`,
    depart: (h) => `Check-out by ${h}`,
    animauxOui: 'Pets allowed',
    animauxFrais: (m) => `Pets allowed (${m} per pet, per stay)`,
    animauxNon: 'No pets allowed',
    enfants: 'Children welcome',
    memeJour: 'Same-day booking possible, subject to availability',
    veille: 'Book by the day before arrival',
    delai: (j) => `Book at least ${j} days before arrival`,
    menage: (m) => `Cleaning fee: ${m} per stay`,
    reduction: (r) => `Discount: ${r}`,
    palier: (p, n) => `${p}% for ${n}+ nights`,
  },
  es: {
    arrivee: (h) => `Llegada a partir de las ${h}`,
    depart: (h) => `Salida antes de las ${h}`,
    animauxOui: 'Se admiten mascotas',
    animauxFrais: (m) => `Se admiten mascotas (${m} por mascota y estancia)`,
    animauxNon: 'No se admiten mascotas',
    enfants: 'Niños bienvenidos',
    memeJour: 'Reserva posible el mismo día, según disponibilidad',
    veille: 'Reserva como muy tarde la víspera de la llegada',
    delai: (j) => `Reserva con al menos ${j} días de antelación`,
    menage: (m) => `Gastos de limpieza: ${m} por estancia`,
    reduction: (r) => `Descuento ${r}`,
    palier: (p, n) => `del ${p} % a partir de ${n} noches`,
  },
};

/** Ligne du bloc « À savoir » : texte simple, ou une version par devise quand elle contient un montant. */
export type LigneASavoir = string | TexteParDevise;

const avecMontant = (m: Montants, lang: Lang, phrase: (m: string) => string): TexteParDevise => {
  const f = formaterMontants(m, lang);
  return { USD: phrase(f.USD), EUR: phrase(f.EUR) };
};
const ou: Record<Lang, string> = { fr: ', ', en: ', ', es: ', ' };

const liste = (r: ReglesSejour, lang: Lang) => {
  const t = textes[lang];
  const h = heureLocale[lang];
  return [
    r.arrivee != null && t.arrivee(h(r.arrivee)),
    r.depart != null && t.depart(h(r.depart)),
    r.animaux != null && (r.animaux ? (r.fraisAnimal ? avecMontant(r.fraisAnimal, lang, t.animauxFrais) : t.animauxOui) : t.animauxNon),
    r.enfants === true && t.enfants,
    r.menage != null && avecMontant(r.menage, lang, t.menage),
    r.reductions.length > 0 && t.reduction(r.reductions.map((x) => t.palier(x.pourcent, x.nuits)).join(ou[lang])),
    r.delaiJours === 0 ? t.memeJour : r.delaiJours === 1 ? t.veille : r.delaiJours != null && r.delaiJours > 1 && t.delai(r.delaiJours),
  ].filter((x): x is LigneASavoir => Boolean(x));
};

/** « À savoir » dans les 3 langues, ou null si Lodgify n'a rien renvoyé d'utile. */
export const aSavoirLodgify = (r: ReglesSejour | null): Record<Lang, LigneASavoir[]> | null => {
  if (!r) return null;
  const fr = liste(r, 'fr');
  return fr.length ? { fr, en: liste(r, 'en'), es: liste(r, 'es') } : null;
};
