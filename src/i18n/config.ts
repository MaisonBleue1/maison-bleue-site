// Langues du site. Le français est servi à la racine, l'anglais sous /en/, l'espagnol sous /es/,
// comme sur le WordPress actuel (TranslatePress), pour garder les mêmes URL.
export const langs = ['fr', 'en', 'es'] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = 'fr';

export const htmlLang: Record<Lang, string> = { fr: 'fr-FR', en: 'en-US', es: 'es-CR' };
export const langLabel: Record<Lang, string> = { fr: 'Français', en: 'English', es: 'Español' };

/** Préfixe d'URL d'une langue : '' pour le français, '/en', '/es'. */
export const prefix = (lang: Lang) => (lang === defaultLang ? '' : `/${lang}`);

/** Construit un chemin localisé à partir d'un chemin français ("/", "/proprietes/"…). */
export const localize = (path: string, lang: Lang) => `${prefix(lang)}${path}`;

/** Textes d'interface communs à toutes les pages (menu, boutons, mentions). */
export const ui = {
  fr: {
    skip: 'Aller au contenu',
    menu: 'Menu',
    close: 'Fermer',
    langue: 'Langue',
  },
  en: {
    skip: 'Skip to content',
    menu: 'Menu',
    close: 'Close',
    langue: 'Language',
  },
  es: {
    skip: 'Saltar al contenido',
    menu: 'Menú',
    close: 'Cerrar',
    langue: 'Idioma',
  },
} satisfies Record<Lang, Record<string, string>>;
