import type { Lang } from '../../i18n/config';
import type { MorceauTitre } from '../accueil/pourquoi';

// Textes d'interface du blog (2026-12-09). Écrits par nous : à faire valider par Martin.

export interface TextesBlog {
  seo: { title: string; description: string };
  entete: { surtitre: string; titre: MorceauTitre[]; intro: string };
  filtres: { aria: string; tous: string };
  titreListe: string;
  /** Titre d'une page de catégorie (« Investissement : nos articles »). */
  titreCategorie: (nom: string) => string;
  page: (n: number) => string;
  lire: string;
  lecture: (minutes: number) => string;
  pagination: { aria: string; precedente: string; suivante: string; page: (n: number) => string };
  vide: { titre: string; texte: string; lien: string };
  filAriane: { aria: string; accueil: string; blog: string };
  similaires: string;
  publieLe: string;
  retour: string;
  auteur: string;
  /** Section « Le blog » en fin d'accueil. */
  accueil: { surtitre: string; titre: MorceauTitre[]; bouton: string; enFrancais: string };
}

export const textesBlog: Record<Lang, TextesBlog> = {
  fr: {
    seo: {
      title: 'Blog : investir et vivre à Sámara, Costa Rica | Maison Bleue',
      description: 'Conseils de Maison Bleue pour investir, louer et gérer un bien à Sámara et dans le Guanacaste, et pour profiter du Costa Rica.',
    },
    entete: {
      surtitre: 'Le blog',
      titre: [{ texte: 'Investir et vivre ' }, { texte: 'à Sámara', accent: true }],
      intro: 'Nos conseils pour louer, gérer et rentabiliser un bien dans le Guanacaste, et pour profiter du Costa Rica.',
    },
    filtres: { aria: 'Catégories du blog', tous: 'Tous les articles' },
    titreListe: 'Nos articles',
    titreCategorie: (nom) => `${nom} : nos articles`,
    page: (n) => `page ${n}`,
    lire: 'Lire l’article',
    lecture: (m) => `${m} min de lecture`,
    pagination: { aria: 'Pages du blog', precedente: 'Page précédente', suivante: 'Page suivante', page: (n) => `Page ${n}` },
    vide: { titre: 'Aucun article pour l’instant', texte: 'Revenez bientôt.', lien: 'Retour à l’accueil' },
    filAriane: { aria: 'Fil d’Ariane', accueil: 'Accueil', blog: 'Blog' },
    similaires: 'À lire aussi',
    publieLe: 'Publié le',
    retour: 'Tous les articles',
    auteur: 'Maison Bleue',
    accueil: { surtitre: 'Le blog', titre: [{ texte: 'Nos derniers ' }, { texte: 'articles', accent: true }], bouton: 'Voir tous les articles', enFrancais: '' },
  },
  en: {
    seo: {
      title: 'Blog: investing and living in Sámara, Costa Rica | Maison Bleue',
      description: 'Maison Bleue’s advice on investing in, renting and managing a property in Sámara and Guanacaste, and on enjoying Costa Rica.',
    },
    entete: {
      surtitre: 'The blog',
      titre: [{ texte: 'Investing and living ' }, { texte: 'in Sámara', accent: true }],
      intro: 'Our advice on renting, managing and earning from a property in Guanacaste, and on enjoying Costa Rica.',
    },
    filtres: { aria: 'Blog categories', tous: 'All articles' },
    titreListe: 'Our articles',
    titreCategorie: (nom) => `${nom}: our articles`,
    page: (n) => `page ${n}`,
    lire: 'Read the article',
    lecture: (m) => `${m} min read`,
    pagination: { aria: 'Blog pages', precedente: 'Previous page', suivante: 'Next page', page: (n) => `Page ${n}` },
    vide: {
      titre: 'Our articles are being translated',
      texte: 'In the meantime, all our articles are available in French.',
      lien: 'Read the blog in French',
    },
    filAriane: { aria: 'Breadcrumb', accueil: 'Home', blog: 'Blog' },
    similaires: 'Read next',
    publieLe: 'Published on',
    retour: 'All articles',
    auteur: 'Maison Bleue',
    accueil: { surtitre: 'The blog', titre: [{ texte: 'Our latest ' }, { texte: 'articles', accent: true }], bouton: 'See all articles', enFrancais: 'Articles in French, English translation coming soon.' },
  },
  es: {
    seo: {
      title: 'Blog: invertir y vivir en Sámara, Costa Rica | Maison Bleue',
      description: 'Consejos de Maison Bleue para invertir, alquilar y gestionar una propiedad en Sámara y Guanacaste, y para disfrutar de Costa Rica.',
    },
    entete: {
      surtitre: 'El blog',
      titre: [{ texte: 'Invertir y vivir ' }, { texte: 'en Sámara', accent: true }],
      intro: 'Nuestros consejos para alquilar, gestionar y rentabilizar una propiedad en Guanacaste, y para disfrutar de Costa Rica.',
    },
    filtres: { aria: 'Categorías del blog', tous: 'Todos los artículos' },
    titreListe: 'Nuestros artículos',
    titreCategorie: (nom) => `${nom}: nuestros artículos`,
    page: (n) => `página ${n}`,
    lire: 'Leer el artículo',
    lecture: (m) => `${m} min de lectura`,
    pagination: { aria: 'Páginas del blog', precedente: 'Página anterior', suivante: 'Página siguiente', page: (n) => `Página ${n}` },
    vide: {
      titre: 'Estamos traduciendo nuestros artículos',
      texte: 'Mientras tanto, todos nuestros artículos están disponibles en francés.',
      lien: 'Leer el blog en francés',
    },
    filAriane: { aria: 'Ruta de navegación', accueil: 'Inicio', blog: 'Blog' },
    similaires: 'Para seguir leyendo',
    publieLe: 'Publicado el',
    retour: 'Todos los artículos',
    auteur: 'Maison Bleue',
    accueil: { surtitre: 'El blog', titre: [{ texte: 'Nuestros últimos ' }, { texte: 'artículos', accent: true }], bouton: 'Ver todos los artículos', enFrancais: 'Artículos en francés, traducción al español próximamente.' },
  },
};
