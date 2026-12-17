import type { Lang } from '../../i18n/config';

// Pied de page complet (demande de Sasha du 2026-12-09) : logo, présentation, réseaux, liens du site,
// locations, contact, puis barre du bas (mention + langue). Remplace la ligne unique qui reprenait
// l'emplacement du crédit « Made with ♥ by Arbo Studio » de l'ancien prestataire.
// E-mail : contact@maisonbleuecr.com (donné par Sasha le 2026-12-09). Pages légales créées le 2026-12-16 :
// liens dans la barre du bas, à côté de la mention.

export interface ContenuPiedDePage {
  presentation: string;
  titres: { site: string; locations: string; contact: string };
  locations: { vacances: string; longueDuree: string; partenaires: string };
  adresse: string;
  aria: { pied: string; reseaux: string; choisirLangue: string };
  mention: string;
  /** Mesure d'audience : bouton d'opposition à Google Analytics (pas de bandeau depuis le 2026-12-16). */
  legal: { mentions: string; confidentialite: string; desactiverMesure: string; reactiverMesure: string };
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
    legal: { mentions: 'Mentions légales', confidentialite: 'Politique de confidentialité', desactiverMesure: 'Désactiver la mesure d’audience', reactiverMesure: 'Réactiver la mesure d’audience' },
  },
  en: {
    presentation: 'Concierge and property management in Sámara, on the Pacific coast of Costa Rica.',
    titres: { site: 'Maison Bleue', locations: 'Our rentals', contact: 'Contact' },
    locations: { vacances: 'Vacation rentals', longueDuree: 'Long-term rentals', partenaires: 'Partner properties' },
    adresse,
    aria: { pied: 'Footer', reseaux: 'Social media', choisirLangue: 'Choose a language' },
    mention,
    legal: { mentions: 'Legal notice', confidentialite: 'Privacy policy', desactiverMesure: 'Turn off site analytics', reactiverMesure: 'Turn on site analytics' },
  },
  es: {
    presentation: 'Conserjería y gestión de alquileres en Sámara, en la costa pacífica de Costa Rica.',
    titres: { site: 'Maison Bleue', locations: 'Nuestros alquileres', contact: 'Contacto' },
    locations: { vacances: 'Alquileres vacacionales', longueDuree: 'Alquiler a largo plazo', partenaires: 'Propiedades asociadas' },
    adresse,
    aria: { pied: 'Pie de página', reseaux: 'Redes sociales', choisirLangue: 'Elegir idioma' },
    mention,
    legal: { mentions: 'Aviso legal', confidentialite: 'Política de privacidad', desactiverMesure: 'Desactivar la medición de audiencia', reactiverMesure: 'Reactivar la medición de audiencia' },
  },
};
