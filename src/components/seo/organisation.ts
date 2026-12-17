import type { Lang } from '../../i18n/config';
import { route } from '../../i18n/routes';
import { email } from '../../content/accueil/piedDePage';

// Données structurées de l'entreprise (2026-12-16), sur l'accueil des 3 langues. Uniquement des
// informations vraies et visibles sur le site : nom, contact (WhatsApp, e-mail, Instagram du pied de page),
// zone servie et langues reprises de l'ancien site. Pas de note ni d'avis : Google ignore (et sanctionne)
// les avis qu'une entreprise publie sur elle-même. Adresse limitée à Sámara : pas d'adresse postale publiée.

const descriptions: Record<Lang, string> = {
  fr: 'Conciergerie française au Costa Rica : gestion locative clé en main et locations de vacances à Sámara, Guanacaste.',
  en: 'French concierge in Costa Rica: turnkey property management and vacation rentals in Sámara, Guanacaste.',
  es: 'Conserjería francesa en Costa Rica: gestión de propiedades llave en mano y alquileres vacacionales en Sámara, Guanacaste.',
};

export const idOrganisation = (site: URL) => new URL('/#organisation', site).href;

export const organisation = (lang: Lang, site: URL) => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': idOrganisation(site),
  name: 'Maison Bleue Property Management',
  alternateName: 'Maison Bleue',
  url: new URL(route('accueil', lang), site).href,
  logo: new URL('/logo-maison-bleue.png', site).href,
  image: new URL('/logo-maison-bleue.png', site).href,
  description: descriptions[lang],
  telephone: '+50686115941',
  email,
  address: { '@type': 'PostalAddress', addressLocality: 'Sámara', addressRegion: 'Guanacaste', addressCountry: 'CR' },
  geo: { '@type': 'GeoCoordinates', latitude: 9.883, longitude: -85.5313 },
  areaServed: ['Sámara', 'Nosara', 'Tamarindo', 'Playa Carrillo', 'Guanacaste'].map((name) => ({ '@type': 'Place', name })),
  knowsLanguage: ['fr', 'en', 'es'],
  sameAs: ['https://www.instagram.com/maisonbleue_propertymanagement/'],
});

export const siteWeb = (lang: Lang, site: URL) => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': new URL(`${route('accueil', lang)}#site`, site).href,
  name: 'Maison Bleue',
  url: new URL(route('accueil', lang), site).href,
  inLanguage: lang,
  publisher: { '@id': idOrganisation(site) },
});
