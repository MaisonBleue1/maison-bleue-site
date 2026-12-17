import { langs, type Lang } from '../../i18n/config';
import { segmentCategorie } from '../../i18n/routes';
import { ARTICLES_PAR_PAGE, articlesBlog, categoriesBlog, type Article } from '../../content/blog';

// Pages statiques du blog pour une langue. Fichiers : src/pages/[lang/]blog/[...chemin].astro et
// src/pages/[lang/][slug].astro (les articles restent à la racine, comme sur WordPress).

const nbPages = (n: number) => Math.max(1, Math.ceil(n / ARTICLES_PAR_PAGE));

/** Liste : /blog/, /blog/page/n/, /blog/<categorie>/x/, /blog/<categorie>/x/page/n/. */
export const cheminsListe = async (lang: Lang) => {
  const articles = await articlesBlog(lang);
  const categories = await categoriesBlog(lang);
  // Nombre de pages de chaque liste dans chaque langue, pour les liens hreflang.
  const pagesAutres = Object.fromEntries(
    await Promise.all(
      langs.map(async (l) => {
        const a = await articlesBlog(l);
        const compte = (cat?: string) => (cat ? a.filter((x) => x.categorie?.slug === cat).length : a.length);
        return [l, compte] as const;
      }),
    ),
  ) as Record<Lang, (cat?: string) => number>;

  const groupes = [undefined, ...categories];
  return groupes.flatMap((categorie) => {
    const liste = categorie ? articles.filter((a) => a.categorie?.slug === categorie.slug) : articles;
    const total = nbPages(liste.length);
    return Array.from({ length: total }, (_, i) => {
      const page = i + 1;
      const morceaux = [...(categorie ? [segmentCategorie[lang], categorie.slug] : []), ...(page > 1 ? ['page', String(page)] : [])];
      const langues = langs.filter((l) => l === lang || (pagesAutres[l](categorie?.slug) > 0 && nbPages(pagesAutres[l](categorie?.slug)) >= page));
      return {
        params: { chemin: morceaux.length ? morceaux.join('/') : undefined },
        props: { lang, articles: liste.slice(i * ARTICLES_PAR_PAGE, page * ARTICLES_PAR_PAGE), categories, categorie, page, total, langues },
      };
    });
  });
};

/** Articles : un par slug ; « similaires » = 3 articles récents de la même catégorie (sinon les plus récents). */
export const cheminsArticles = async (lang: Lang) => {
  const articles = await articlesBlog(lang);
  return articles.map((article) => {
    const autres = articles.filter((a) => a.slug !== article.slug);
    const memeCategorie = autres.filter((a) => a.categorie?.slug === article.categorie?.slug);
    const similaires: Article[] = [...memeCategorie, ...autres.filter((a) => !memeCategorie.includes(a))].slice(0, 3);
    return { params: { slug: article.slug }, props: { lang, article, similaires } };
  });
};
