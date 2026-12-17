import type { Lang } from '../../i18n/config';
import { nomDe, type Propriete } from '../../content/proprietes';
import { lienCarte } from './outils';

// Données structurées (JSON-LD) des catalogues et des fiches. Uniquement les informations réellement
// présentes : nom, et adresse de la page de destination quand elle existe. Pas de prix, pas de note.

const absolue = (chemin: string, site: URL) => new URL(chemin, site).href;

/** ItemList d'un catalogue. Une propriété sans lien (Lodgify à venir) n'a que son nom. */
export const listeProprietes = (proprietes: Propriete[], lang: Lang, nom: string, chemin: string, site: URL) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: nom,
  url: absolue(chemin, site),
  numberOfItems: proprietes.length,
  itemListElement: proprietes.map((p, i) => {
    const lien = lienCarte(p, lang);
    return {
      '@type': 'ListItem',
      position: i + 1,
      name: nomDe(p, lang),
      ...(lien.type !== 'a-venir' && { url: absolue(lien.href, site) }),
    };
  }),
});

/** BreadcrumbList d'une fiche. */
export const filAriane = (etapes: { nom: string; chemin: string }[], site: URL) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: etapes.map((e, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: e.nom,
    item: absolue(e.chemin, site),
  })),
});
