import type { Lang } from '../../i18n/config';

// Title et meta description de l'accueil, repris du snippet WPCode 6200 du site actuel.
// À valider avec Martin (le title FR actuel servi par Yoast est en anglais).
// Image de partage : celle par défaut de BaseLayout (piscine du Domaine + logo, 2026-12-16). L'ancienne
// (wmremove-transformed) n'est pas reprise : droits à vérifier.
export const seo: Record<Lang, { title: string; description: string }> = {
  fr: {
    // Titre et description FR fournis par Sasha le 2026-12-16.
    title: 'Maison Bleue | Property manager et locations de vacances au Costa Rica',
    description:
      'Property manager à Sámara : gestion locative clé en main pour les propriétaires, villas et locations de vacances d’exception pour les voyageurs.',
  },
  en: {
    // Traduction du titre et de la description FR (2026-12-16).
    title: 'Maison Bleue | Property Manager & Vacation Rentals in Costa Rica',
    description:
      'Property manager in Sámara: turnkey rental management for homeowners, and exceptional villas and vacation rentals for travelers.',
  },
  es: {
    // Traducción del título y la descripción FR (2026-12-16).
    title: 'Maison Bleue | Gestión de propiedades y alquileres vacacionales en Costa Rica',
    description:
      'Administración de propiedades en Sámara: gestión de alquileres llave en mano para propietarios, y villas y alquileres vacacionales excepcionales para viajeros.',
  },
};
