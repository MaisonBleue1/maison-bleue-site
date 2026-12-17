import type { Lang } from '../i18n/config';

// Réglages Lodgify du compte Maison Bleue. Deviendra le document Sanity « reglagesLodgify ».
// Relevé le 2026-12-07 dans le compte de Martin (Site web → Widgets externes → Encadré de recherche).
// Site Lodgify n° 670939 (sous-domaine maisonbleuecr depuis le 2026-12-14, avant samaravistalodge-maisonbleue). 2026-12-11, décision de Sasha :
// le site ne renvoie JAMAIS vers ce portail Lodgify (ancien, anglais seulement, un seul logement).
// La recherche « Vos dates » revient sur notre page Locations de vacances (filtrée par
// /api/disponibilites/), chaque logement a sa fiche sur notre site. Seul le paiement, après « Réserver »
// dans l'encadré de réservation d'une fiche, se fait chez Lodgify (page de paiement, pas le portail).

/** Devises du site. Décision de Sasha du 2026-12-14 : tout en dollars (« on ne veut pas d'euro sur le
 * site »). Du 2026-12-12 au 2026-12-14, les visiteurs européens voyaient les euros : les montants EUR sont
 * toujours calculés au build (taux Lodgify), mais `devises` ne contient plus que USD, donc ui/Montant.astro
 * n'affiche que les dollars. Pour rétablir l'euro : remettre 'EUR' ici et l'ancien script de BaseLayout. */
export type Devise = 'USD' | 'EUR';
export const devises: Devise[] = ['USD'];
export const deviseParDefaut: Devise = 'USD';
/** Un montant dans chaque devise, arrondi à l'unité. */
export type Montants = Record<Devise, number>;

export const lodgify: {
  websiteId: string | null;
  /** Sous-domaine Lodgify du site (data-slug de l'encadré de réservation). */
  slug: string;
  /** Identifiants des devises chez Lodgify : l'encadré de réservation lit sa devise dans le cookie
   * « _ldgfy_c6y » (relevé le 2026-12-12 dans renderBookNowBox.js), que le script de BaseLayout règle. */
  idDevise: Record<Devise, number>;
} = {
  websiteId: '670939',
  slug: 'maisonbleuecr',
  idDevise: { USD: 50, EUR: 92 },
};

/** Codes de langue attendus par le widget Lodgify. */
export const lodgifyLangue: Record<Lang, string> = { fr: 'fr', en: 'en', es: 'es' };
