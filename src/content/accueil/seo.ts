import type { Lang } from '../../i18n/config';

// Title et meta description de l'accueil, repris du snippet WPCode 6200 du site actuel.
// À valider avec Martin (le title FR actuel servi par Yoast est en anglais).
// Image de partage : celle par défaut de BaseLayout (piscine du Domaine + logo, 2026-12-16). L'ancienne
// (wmremove-transformed) n'est pas reprise : droits à vérifier.
export const seo: Record<Lang, { title: string; description: string }> = {
  fr: {
    title: 'Maison Bleue | Gestion locative clé en main au Costa Rica',
    description:
      'Conciergerie française au Costa Rica. Gestion locative clé en main à Sámara, Nosara, Tamarindo : Airbnb, accueil, entretien, reporting.',
  },
  en: {
    title: 'Maison Bleue - Turnkey Property Management in Costa Rica',
    description:
      'French concierge service in Costa Rica. We manage your villa on Airbnb and Booking.com: listings, guest welcome, maintenance and reporting. Let us handle everything.',
  },
  es: {
    title: 'Maison Bleue - Gestión de Propiedades Llave en Mano en Costa Rica',
    description:
      'Conserje francés en Costa Rica. Gestionamos tu villa en Airbnb y Booking.com: anuncios, bienvenida, mantenimiento e informes. Nosotros nos encargamos de todo.',
  },
};
