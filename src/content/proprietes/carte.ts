import type { Lang } from '../../i18n/config';

// Libellés des cartes de propriété et de l'emplacement photo (2026-12-02, à valider).
// Les chiffres viennent de src/content/proprietes.ts : un champ null ne s'affiche pas.

/** Singulier / pluriel. */
export type Accord = { un: string; plusieurs: string };

export interface ContenuCarte {
  capacite: Accord;
  chambres: Accord;
  sallesDeBain: Accord;
  /** Surface : « {n} m² ». */
  surface: string;
  /** Carte vacances dont le lien Lodgify n'est pas encore connu : carte non cliquable. */
  lienAVenir: string;
  /** Carte vacances Lodgify : action vers la fiche du portail. */
  reserver: string;
  /** Casa Iscaja : mention du site de destination (suivie du nom de domaine). */
  siteProprietaires: string;
  /** Longue durée : action vers la fiche sur notre site. */
  voirFiche: string;
  /** Lu par les lecteurs d'écran après un lien qui ouvre un nouvel onglet. */
  nouvelOnglet: string;
  /** Emplacement tant qu'aucune photo n'est fournie. */
  photoAVenir: string;
  /** Prix minimum par nuit des logements Lodgify (2026-12-07, demande de Sasha) : « À partir de 479 € / nuit ». */
  prix: { avant: string; apres: string };
  /** Longue durée : loyer mensuel (« 1 350 $ / mois ») ; « Prix sur demande » sur toute carte sans prix ni loyer. */
  loyer: { apres: string; surDemande: string };
  /** Partenaires (2026-12-09) : type de séjour affiché sur la carte. */
  typeSejour: { court: string; 'court-long': string; long: string };
  /** Partenaires : action de la carte et message WhatsApp pré-rempli ({nom}). */
  whatsapp: { action: string; message: string };
}

export const carte: Record<Lang, ContenuCarte> = {
  fr: {
    capacite: { un: '{n} voyageur', plusieurs: '{n} voyageurs' },
    chambres: { un: '{n} chambre', plusieurs: '{n} chambres' },
    sallesDeBain: { un: '{n} salle de bain', plusieurs: '{n} salles de bain' },
    surface: '{n} m²',
    lienAVenir: 'Lien de réservation à venir',
    reserver: 'Voir les disponibilités',
    siteProprietaires: 'Site des propriétaires',
    voirFiche: 'Découvrir la propriété',
    nouvelOnglet: '(s’ouvre dans un nouvel onglet)',
    photoAVenir: 'Photo à venir',
    prix: { avant: 'À partir de', apres: '/ nuit' },
    loyer: { apres: '/ mois', surDemande: 'Prix sur demande' },
    typeSejour: { court: 'Court terme', 'court-long': 'Court ou long terme', long: 'Long terme' },
    whatsapp: { action: 'Prix et disponibilités sur WhatsApp', message: 'Bonjour, je souhaite connaître les prix et les disponibilités de {nom}.' },
  },
  en: {
    capacite: { un: '{n} guest', plusieurs: '{n} guests' },
    chambres: { un: '{n} bedroom', plusieurs: '{n} bedrooms' },
    sallesDeBain: { un: '{n} bathroom', plusieurs: '{n} bathrooms' },
    surface: '{n} m²',
    lienAVenir: 'Booking link coming soon',
    reserver: 'Check availability',
    siteProprietaires: 'Owners’ website',
    voirFiche: 'Discover the property',
    nouvelOnglet: '(opens in a new tab)',
    photoAVenir: 'Photo coming soon',
    prix: { avant: 'From', apres: '/ night' },
    loyer: { apres: '/ month', surDemande: 'Price on request' },
    typeSejour: { court: 'Short stays', 'court-long': 'Short or long stays', long: 'Long stays' },
    whatsapp: { action: 'Prices and availability on WhatsApp', message: 'Hello, I would like to know the prices and availability of {nom}.' },
  },
  es: {
    capacite: { un: '{n} huésped', plusieurs: '{n} huéspedes' },
    chambres: { un: '{n} habitación', plusieurs: '{n} habitaciones' },
    sallesDeBain: { un: '{n} baño', plusieurs: '{n} baños' },
    surface: '{n} m²',
    lienAVenir: 'Enlace de reserva próximamente',
    reserver: 'Ver disponibilidad',
    siteProprietaires: 'Sitio de los propietarios',
    voirFiche: 'Descubrir la propiedad',
    nouvelOnglet: '(se abre en una pestaña nueva)',
    photoAVenir: 'Foto próximamente',
    prix: { avant: 'Desde', apres: '/ noche' },
    loyer: { apres: '/ mes', surDemande: 'Precio a consultar' },
    typeSejour: { court: 'Corta estancia', 'court-long': 'Corta o larga estancia', long: 'Larga estancia' },
    whatsapp: { action: 'Precios y disponibilidad por WhatsApp', message: 'Hola, me gustaría conocer los precios y la disponibilidad de {nom}.' },
  },
};
