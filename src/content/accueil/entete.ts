import type { Lang } from '../../i18n/config';
import type { RouteCle } from '../../i18n/routes';

// En-tête flottant + menu mobile (modèles Elementor 45 et 5870). Textes repris du site en ligne (FR, /en/, /es/).
// Sur /en/ et /es/, le menu mobile affiche encore « L’équipe » en français : on reprend le libellé
// traduit du menu desktop (« The team », « El equipo »).
// 2026-12-02 : entrée « Nos locations » ajoutée (vers la page Locations de vacances, voir specs/catalogues.md).
// Sur les autres pages que l'accueil, l'en-tête fait pointer les ancres vers l'accueil de la langue (/#services).

export interface LienAncre {
  libelle: string;
  /** Ancre d'une section de l'accueil (#services, #pourquoi, #histoire). */
  href: `#${string}`;
}

/** Lien vers une autre page du site, par sa clé de route (src/i18n/routes.ts). */
export interface LienPage {
  libelle: string;
  page: RouteCle;
}

export type LienMenu = LienAncre | LienPage;

export interface ContenuEntete {
  menu: LienMenu[];
  /** Bouton crème « Contactez nous » : mène au formulaire de contact. */
  contact: LienAncre;
  /** Bouton ciel « Guide du propriétaire » : ouvre la popup ebook (PopupEbook). */
  guide: string;
  /** Alt du logo, repris du site actuel (traduit en EN / ES : à valider). */
  logoAlt: string;
  /** Libellés d'accessibilité (ajoutés : à valider). */
  aria: {
    navigation: string;
    ouvrirMenu: string;
    fermerMenu: string;
    menuMobile: string;
    choisirLangue: string;
  };
}

// « Pourquoi nous choisir ? » retiré du menu (Sasha, 2026-12-09 : trop de liens).
// « Blog » ajouté en dernière entrée (demande de Sasha du 2026-12-09), menu et pied de page.
// « Nos locations » avant « Nos services » (demande de Sasha du 2026-12-09), menu et pied de page.
const menuFr: LienMenu[] = [
  { libelle: 'Nos locations', page: 'vacances' },
  { libelle: 'Nos services', href: '#services' },
  { libelle: 'Notre histoire', href: '#histoire' },
  { libelle: 'Blog', page: 'blog' },
];

export const entete: Record<Lang, ContenuEntete> = {
  fr: {
    menu: menuFr,
    contact: { libelle: 'Contactez nous', href: '#contact' },
    guide: 'Guide du propriétaire',
    logoAlt: 'Maison Bleue Property Management - Conciergerie au Costa Rica',
    aria: {
      navigation: 'Menu principal',
      ouvrirMenu: 'Ouvrir le menu',
      fermerMenu: 'Fermer le menu',
      menuMobile: 'Menu',
      choisirLangue: 'Choisir la langue',
    },
  },
  en: {
    menu: [
      { libelle: 'Our rentals', page: 'vacances' },
      { libelle: 'Our services', href: '#services' },
      { libelle: 'Our story', href: '#histoire' },
      { libelle: 'Blog', page: 'blog' },
    ],
    contact: { libelle: 'Contact us', href: '#contact' },
    guide: 'Owner’s guide',
    logoAlt: 'Maison Bleue Property Management - Concierge service in Costa Rica',
    aria: {
      navigation: 'Main menu',
      ouvrirMenu: 'Open the menu',
      fermerMenu: 'Close the menu',
      menuMobile: 'Menu',
      choisirLangue: 'Choose a language',
    },
  },
  es: {
    menu: [
      // « Nuestros alquileres » rétabli le 2026-12-09 (place libérée par le retrait de « ¿Por qué elegirnos? »).
      { libelle: 'Nuestros alquileres', page: 'vacances' },
      { libelle: 'Nuestros servicios', href: '#services' },
      { libelle: 'Nuestra historia', href: '#histoire' },
      { libelle: 'Blog', page: 'blog' },
    ],
    contact: { libelle: 'Contáctanos', href: '#contact' },
    guide: 'Guía del propietario',
    logoAlt: 'Maison Bleue Property Management - Conserjería en Costa Rica',
    aria: {
      navigation: 'Menú principal',
      ouvrirMenu: 'Abrir el menú',
      fermerMenu: 'Cerrar el menú',
      menuMobile: 'Menú',
      choisirLangue: 'Elegir el idioma',
    },
  },
};
