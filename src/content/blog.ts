import type { Lang } from '../i18n/config';
import { requeteSanity } from './sanity';

// Blog : articles du CMS Sanity, lus une seule fois par build (toutes les pages partagent la même requête).
// Migration du WordPress le 2026-12-09 (Web/migration/blog/migrer.py) : un article par série de doublons.
// Le français est toujours publié ; l'anglais et l'espagnol seulement quand la langue est cochée dans
// « Langues réellement traduites » (pas de page en double avec le texte français).

export interface Marque {
  _key: string;
  _type: string;
  href?: string;
}
export interface Span {
  _key: string;
  text: string;
  marks?: string[];
}
export interface Bloc {
  _key: string;
  _type: string;
  style?: string;
  listItem?: 'bullet' | 'number';
  level?: number;
  children?: Span[];
  markDefs?: Marque[];
}

export interface Categorie {
  slug: string;
  nom: Record<Lang, string>;
}

export interface Article {
  slug: string;
  date: string;
  langues: Lang[];
  titre: Partial<Record<Lang, string>>;
  extrait: Partial<Record<Lang, string>>;
  corps: Partial<Record<Lang, Bloc[]>>;
  seoTitre: Partial<Record<Lang, string>>;
  seoDescription: Partial<Record<Lang, string>>;
  categorie: Categorie | null;
}

type TexteL = Partial<Record<Lang, string>> | null;
interface DocArticle {
  slug: string;
  date: string;
  traduit: string[] | null;
  titre: TexteL;
  extrait: TexteL;
  corps: Partial<Record<Lang, Bloc[]>> | null;
  seoTitre: TexteL;
  seoDescription: TexteL;
  categorie: { slug: string; nom: Record<Lang, string> } | null;
}

const REQUETE = `*[_type == "article" && defined(slug.current) && !(_id in path("drafts.**"))] | order(datePublication desc) {
  "slug": slug.current, "date": datePublication, traduit, titre, extrait, corps, seoTitre, seoDescription,
  "categorie": categorie->{ "slug": slug.current, nom }
}`;

const REQUETE_CATEGORIES = `*[_type == "categorie" && !(_id in path("drafts.**"))] | order(nom.fr asc) { "slug": slug.current, nom }`;

let cache: Promise<{ articles: Article[]; categories: Categorie[] }> | null = null;

const charger = async () => {
  const [docs, categories] = await Promise.all([requeteSanity<DocArticle[]>(REQUETE), requeteSanity<Categorie[]>(REQUETE_CATEGORIES)]);
  const articles = (docs ?? [])
    .filter((d) => d.titre?.fr && d.corps?.fr?.length)
    .map(
      (d): Article => ({
        slug: d.slug,
        date: d.date,
        langues: ['fr', ...(['en', 'es'] as const).filter((l) => d.traduit?.includes(l) && d.titre?.[l] && d.corps?.[l]?.length)],
        titre: d.titre ?? {},
        extrait: d.extrait ?? {},
        corps: d.corps ?? {},
        seoTitre: d.seoTitre ?? {},
        seoDescription: d.seoDescription ?? {},
        categorie: d.categorie?.slug ? d.categorie : null,
      }),
    );
  // Catégories vides masquées (aucun lien vers une page sans article).
  const utilisees = new Set(articles.map((a) => a.categorie?.slug));
  return { articles, categories: (categories ?? []).filter((c) => utilisees.has(c.slug)) };
};

const donnees = () => (cache ??= charger());

/** Articles publiés dans une langue, du plus récent au plus ancien. */
export const articlesBlog = async (lang: Lang) => (await donnees()).articles.filter((a) => a.langues.includes(lang));

/** Catégories qui ont au moins un article dans la langue. */
export const categoriesBlog = async (lang: Lang) => {
  const { categories } = await donnees();
  const articles = await articlesBlog(lang);
  // Les plus fournies d'abord (Investissement, Gestion locative…).
  const nombre = (c: Categorie) => articles.filter((a) => a.categorie?.slug === c.slug).length;
  return categories.filter((c) => nombre(c) > 0).sort((x, y) => nombre(y) - nombre(x));
};

/** Texte brut d'un corps d'article. */
export const texteBrut = (blocs: Bloc[] = []) =>
  blocs.map((b) => (b.children ?? []).map((c) => c.text).join('')).join(' ');

/** Temps de lecture en minutes (230 mots par minute). */
export const tempsLecture = (blocs: Bloc[] = []) => Math.max(1, Math.round(texteBrut(blocs).split(/\s+/).filter(Boolean).length / 230));

/** Date lisible dans la langue (« 8 décembre 2026 »). */
export const dateLisible = (iso: string, lang: Lang) =>
  new Intl.DateTimeFormat({ fr: 'fr-FR', en: 'en-US', es: 'es-CR' }[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Costa_Rica' }).format(new Date(iso));

/** Description courte pour Google : description SEO, sinon extrait, coupée à 160 caractères. */
export const descriptionArticle = (a: Article, lang: Lang) => {
  const texte = a.seoDescription[lang] || a.extrait[lang] || texteBrut(a.corps[lang]).slice(0, 300);
  return texte.length > 160 ? `${texte.slice(0, 157).replace(/\s+\S*$/, '')}…` : texte;
};

export const ARTICLES_PAR_PAGE = 12;
