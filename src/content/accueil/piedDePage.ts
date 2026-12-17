import type { Lang } from '../../i18n/config';

// Pied de page complet (demande de Sasha du 2026-12-09) : logo, présentation, réseaux, liens du site,
// locations, contact, puis barre du bas (mention + langue). Remplace la ligne unique qui reprenait
// l'emplacement du crédit « Made with ♥ by Arbo Studio » de l'ancien prestataire.
// E-mail : contact@maisonbleuecr.com (donné par Sasha le 2026-12-09). Pages légales pas encore créées :
// leurs liens seront ajoutés dans la barre du bas quand elles existeront.

export interface ContenuPiedDePage {
  presentation: string;
  titres: { site: string; locations: string; contact: string };
  locations: { vacances: string; longueDuree: string; partenaires: string };
  adresse: string;
  aria: { pied: string; reseaux: string; choisirLangue: string };
  mention: string;
}

export const email = 'contact@maisonbleuecr.com';
const mention = '© 2026 Maison Bleue';
const adresse = 'Sámara, Guanacaste, Costa Rica';

export const piedDePage: Record<Lang, ContenuPiedDePage> = {
  fr: {
    presentation: 'Conciergerie et gestion locative à Sámara, sur la côte pacifique du Costa Rica.',
    titres: { site: 'Maison Bleue', locations: 'Nos locations', contact: 'Contact' },
    locations: { vacances: 'Locations de vacances', longueDuree: 'Location longue durée', partenaires: 'Propriétés partenaires' },
    adresse,
    aria: { pied: 'Pied de page', reseaux: 'Réseaux sociaux', choisirLangue: 'Choisir la langue' },
    mention,
  },
  en: {
    presentation: 'Concierge and property management in Sámara, on the Pacific coast of Costa Rica.',
    titres: { site: 'Maison Bleue', locations: 'Our rentals', contact: 'Contact' },
    locations: { vacances: 'Vacation rentals', longueDuree: 'Long-term rentals', partenaires: 'Partner properties' },
    adresse,
    aria: { pied: 'Footer', reseaux: 'Social media', choisirLangue: 'Choose a language' },
    mention,
  },
  es: {
    presentation: 'Conserjería y gestión de alquileres en Sámara, en la costa pacífica de Costa Rica.',
    titres: { site: 'Maison Bleue', locations: 'Nuestros alquileres', contact: 'Contacto' },
    locations: { vacances: 'Alquileres vacacionales', longueDuree: 'Alquiler a largo plazo', partenaires: 'Propiedades asociadas' },
    adresse,
    aria: { pied: 'Pie de página', reseaux: 'Redes sociales', choisirLangue: 'Elegir idioma' },
    mention,
  },
};
