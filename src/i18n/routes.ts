import type { Lang } from './config';

// Chemins traduits des pages qui ne sont pas l'accueil. La clé est stable, le chemin dépend de la langue.
// Voir Web/specs/catalogues.md.
export const routes = {
  accueil: { fr: '/', en: '/en/', es: '/es/' },
  vacances: { fr: '/locations-vacances/', en: '/en/vacation-rentals/', es: '/es/alquileres-vacacionales/' },
  longueDuree: { fr: '/location-longue-duree/', en: '/en/long-term-rentals/', es: '/es/alquiler-largo-plazo/' },
  partenaires: { fr: '/proprietes-partenaires/', en: '/en/partner-properties/', es: '/es/propiedades-asociadas/' },
  blog: { fr: '/blog/', en: '/en/blog/', es: '/es/blog/' },
  mentionsLegales: { fr: '/mentions-legales/', en: '/en/legal-notice/', es: '/es/aviso-legal/' },
  confidentialite: { fr: '/politique-de-confidentialite/', en: '/en/privacy-policy/', es: '/es/politica-de-privacidad/' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteCle = keyof typeof routes;

/** Chemin d'une page dans une langue. */
export const route = (cle: RouteCle, lang: Lang) => routes[cle][lang];

/** Chemins d'une fiche (vacances sur notre site, longue durée ou partenaire) dans les 3 langues. */
export const routesFiche = (cle: 'vacances' | 'longueDuree' | 'partenaires', slug: string): Record<Lang, string> => ({
  fr: `${routes[cle].fr}${slug}/`,
  en: `${routes[cle].en}${slug}/`,
  es: `${routes[cle].es}${slug}/`,
});

/** Segment des pages de catégorie du blog (/blog/categorie/x/, /en/blog/category/x/, /es/blog/categoria/x/). */
export const segmentCategorie: Record<Lang, string> = { fr: 'categorie', en: 'category', es: 'categoria' };

/** Page n (1 = première) de la liste du blog, toutes catégories ou une seule. */
export const routeBlog = (lang: Lang, categorie?: string, page = 1) =>
  `${routes.blog[lang]}${categorie ? `${segmentCategorie[lang]}/${categorie}/` : ''}${page > 1 ? `page/${page}/` : ''}`;

/** Article : à la racine de la langue, comme sur WordPress (/slug/, /en/slug/, /es/slug/). */
export const routeArticle = (lang: Lang, slug: string) => `${routes.accueil[lang]}${slug}/`;
