// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { readFileSync } from 'node:fs';

// Anciennes adresses du WordPress → nouveau site, en 301 (2026-12-16). Fichier produit par
// Web/migration/construire-redirections.py (733 adresses : doublons EN/ES non traduits, séries d'articles,
// catégories, étiquettes). L'adaptateur Vercel en fait de vraies redirections serveur.
/** @type {Record<string, string>} */
const anciennes = JSON.parse(readFileSync(new URL('./src/redirections.json', import.meta.url), 'utf8'));
// Sitemaps Yoast de l'ancien WordPress, encore connus de Google (Search Console) : vers le sitemap Astro.
const anciensSitemaps = ['sitemap_index', 'post-sitemap', 'page-sitemap', 'e-floating-buttons-sitemap',
  'category-sitemap', 'post_tag-sitemap', 'author-sitemap'];
const redirects = Object.fromEntries([
  ...Object.entries(anciennes),
  ...anciensSitemaps.map((nom) => [`/${nom}.xml`, '/sitemap-index.xml']),
].map(([de, vers]) => [de, { status: /** @type {301} */ (301), destination: vers }]));

// Une page qui porte <meta name="robots" content="noindex"> (fiche sans description, par exemple)
// n'a rien à faire dans le sitemap. On lit le HTML généré : la règle reste vraie quand les données
// viendront de Sanity. Le filtre s'exécute en fin de build, quand dist/ est écrit.
/** @param {string} url */
const estIndexable = (url) => {
  try {
    const chemin = new URL(url).pathname;
    // Avec l'adaptateur Vercel, les pages statiques sont écrites dans dist/client/.
    for (const dossier of ['./dist/client', './dist']) {
      try {
        const html = readFileSync(new URL(`${dossier}${chemin}index.html`, import.meta.url), 'utf8');
        return !/<meta name="robots" content="noindex"/.test(html);
      } catch {}
    }
    return true;
  } catch {
    return true;
  }
};

// https://astro.build/config
export default defineConfig({
  site: 'https://maisonbleuecr.com',
  // Site statique ; seule la route /api/contact/ (formulaires → Resend) tourne en fonction Vercel
  // (`prerender = false` dans src/pages/api/contact.ts). Ajouté le 2026-12-09.
  output: 'static',
  adapter: vercel(),
  trailingSlash: 'always',
  redirects,
  // Photos des logements, lues dans l'API Lodgify et optimisées au build (src/content/lodgifyApi.ts).
  image: { domains: ['l.icdbcdn.com', 'cdn.sanity.io'] },
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      filter: estIndexable,
      i18n: {
        defaultLocale: 'fr',
        locales: { fr: 'fr-FR', en: 'en-US', es: 'es-CR' },
      },
    }),
  ],
});
