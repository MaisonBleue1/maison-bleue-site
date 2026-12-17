import type { ImageMetadata } from 'astro';
import type { Lang } from '../../i18n/config';
import type { TitreAccent } from './services';
import captureDashboard from '../../assets/accueil/image-15-1.png';

// Bloc bleu nuit « Espace propriétaire · Dashboard propriétaire pour vous accompagner ».
// Le site actuel duplique le titre (une version desktop avec retour à la ligne, une version mobile
// restée en français sur /en/ et /es/) : ici un seul h2, avec un retour à la ligne desktop
// avant `titre.apres`. Le bouton « En savoir plus » mène à #contact, comme sur le site actuel.

export interface DashboardContenu {
  surtitre: string;
  titre: TitreAccent;
  paragraphes: string[];
  bouton: { libelle: string; href: string };
  image: { src: ImageMetadata; alt: string };
}

export const dashboard: Record<Lang, DashboardContenu> = {
  fr: {
    surtitre: 'Espace propriétaire',
    titre: { avant: 'Dashboard ', accent: 'propriétaire', apres: 'pour vous accompagner.' },
    paragraphes: [
      'Gardez le contrôle total sur votre bien, en toute simplicité. Accédez à votre espace sécurisé à tout moment pour suivre en temps réel vos revenus, votre taux d’occupation et vos réservations.',
      'Analysez facilement l’historique des séjours, les avis clients et les performances de votre logement, puis prenez les bonnes décisions grâce à un reporting mensuel clair, structuré et directement exploitable.',
    ],
    bouton: { libelle: 'En savoir plus', href: '#contact' },
    image: {
      src: captureDashboard,
      alt: 'Dashboard propriétaire Maison Bleue — suivi des revenus locatifs en temps réel',
    },
  },
  en: {
    surtitre: 'Owner dashboard',
    titre: { avant: 'Owner ', accent: 'dashboard', apres: 'to support you.' },
    paragraphes: [
      'Keep full control of your property, simply. Access your secure space at any time to track your income, occupancy rate and bookings in real time.',
      'Easily analyze your stay history, guest reviews and your property’s performance, then make the right decisions thanks to clear, structured and directly actionable monthly reporting.',
    ],
    bouton: { libelle: 'Learn more', href: '#contact' },
    // Traduction ajoutée : l'alt est en français sur /en/.
    image: { src: captureDashboard, alt: 'Maison Bleue owner dashboard — real-time tracking of rental income' },
  },
  es: {
    surtitre: 'Espacio propietario',
    titre: { avant: 'Panel de ', accent: 'propietario', apres: 'para acompañarle.' },
    paragraphes: [
      'Mantenga el control total de su propiedad con total simplicidad. Acceda a su espacio seguro en cualquier momento para seguir en tiempo real sus ingresos, su tasa de ocupación y sus reservas.',
      'Analice fácilmente el historial de estancias, las opiniones de los clientes y el rendimiento de su alojamiento, y tome las decisiones adecuadas gracias a informes mensuales claros, estructurados y directamente utilizables.',
    ],
    bouton: { libelle: 'Saber más', href: '#contact' },
    // Traduction ajoutée : l'alt est en français sur /es/.
    image: {
      src: captureDashboard,
      alt: 'Panel de propietario de Maison Bleue — seguimiento de los ingresos por alquiler en tiempo real',
    },
  },
};
