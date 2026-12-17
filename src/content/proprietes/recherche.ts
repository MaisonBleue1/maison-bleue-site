import type { Lang } from '../../i18n/config';

// Libellés de la barre de recherche Lodgify (Portable Search Bar), passés en attributs data-*-label.
// Liste des attributs reprise de l'intégration de rentnosara.com (même widget). Les marqueurs
// {{NumberOfGuests}}, {minStay}, {minAge}, {maxAge} sont remplacés par Lodgify : ne pas les traduire.
// Les libellés au pluriel sont des objets JSON { one, other } attendus tels quels par le widget.
// Traductions FR et ES ajoutées le 2026-12-02 : à valider.

export interface LibellesRecherche {
  datesArrivee: string;
  datesDepart: string;
  voyageursCompteur: string;
  voyageursSingulier: string;
  voyageursPluriel: string;
  lieu: string;
  bouton: string;
  sejourMin: { one: string; other: string };
  voyageursDetail: string;
  adultes: { one: string; other: string };
  adultesDescription: string;
  enfants: { one: string; other: string };
  enfantsDescription: string;
  enfantsRefuses: string;
  bebes: { one: string; other: string };
  bebesDescription: string;
  bebesRefuses: string;
  animaux: { one: string; other: string };
  animauxRefuses: string;
  termine: string;
  /** Emplacement affiché tant que l'identifiant Lodgify (websiteId) manque. Texte interne, pas pour les voyageurs. */
  aFournir: string;
  /** Mobile : bouton fixé en bas de l'écran qui ramène à la barre de recherche (2026-12-07). */
  raccourci: string;
}

export const recherche: Record<Lang, LibellesRecherche> = {
  fr: {
    datesArrivee: 'Arrivée',
    datesDepart: 'Départ',
    voyageursCompteur: 'Voyageurs',
    voyageursSingulier: '{{NumberOfGuests}} voyageur',
    voyageursPluriel: '{{NumberOfGuests}} voyageurs',
    lieu: 'Lieu',
    bouton: 'Rechercher',
    sejourMin: { one: 'Minimum {minStay} nuit', other: 'Minimum {minStay} nuits' },
    voyageursDetail: 'Voyageurs',
    adultes: { one: 'adulte', other: 'adultes' },
    adultesDescription: '{minAge} ans et plus',
    enfants: { one: 'enfant', other: 'enfants' },
    enfantsDescription: 'De {minAge} à {maxAge} ans',
    enfantsRefuses: 'Ne convient pas aux enfants',
    bebes: { one: 'bébé', other: 'bébés' },
    bebesDescription: 'Moins de {maxAge} ans',
    bebesRefuses: 'Ne convient pas aux bébés',
    animaux: { one: 'animal', other: 'animaux' },
    animauxRefuses: 'Non admis',
    termine: 'Valider',
    aFournir: 'Barre de recherche Lodgify : identifiant à fournir',
    raccourci: 'Vérifier les disponibilités',
  },
  en: {
    datesArrivee: 'Check-in',
    datesDepart: 'Check-out',
    voyageursCompteur: 'Guests',
    voyageursSingulier: '{{NumberOfGuests}} guest',
    voyageursPluriel: '{{NumberOfGuests}} guests',
    lieu: 'Location',
    bouton: 'Search',
    sejourMin: { one: 'Minimum {minStay} night', other: 'Minimum {minStay} nights' },
    voyageursDetail: 'Guests',
    adultes: { one: 'adult', other: 'adults' },
    adultesDescription: 'Ages {minAge} or above',
    enfants: { one: 'child', other: 'children' },
    enfantsDescription: 'Ages {minAge}-{maxAge}',
    enfantsRefuses: 'Not suitable for children',
    bebes: { one: 'infant', other: 'infants' },
    bebesDescription: 'Under {maxAge}',
    bebesRefuses: 'Not suitable for infants',
    animaux: { one: 'pet', other: 'pets' },
    animauxRefuses: 'Not allowed',
    termine: 'Done',
    aFournir: 'Lodgify search bar: website ID to be provided',
    raccourci: 'Check availability',
  },
  es: {
    datesArrivee: 'Llegada',
    datesDepart: 'Salida',
    voyageursCompteur: 'Huéspedes',
    voyageursSingulier: '{{NumberOfGuests}} huésped',
    voyageursPluriel: '{{NumberOfGuests}} huéspedes',
    lieu: 'Ubicación',
    bouton: 'Buscar',
    sejourMin: { one: 'Mínimo {minStay} noche', other: 'Mínimo {minStay} noches' },
    voyageursDetail: 'Huéspedes',
    adultes: { one: 'adulto', other: 'adultos' },
    adultesDescription: '{minAge} años o más',
    enfants: { one: 'niño', other: 'niños' },
    enfantsDescription: 'De {minAge} a {maxAge} años',
    enfantsRefuses: 'No apto para niños',
    bebes: { one: 'bebé', other: 'bebés' },
    bebesDescription: 'Menores de {maxAge} años',
    bebesRefuses: 'No apto para bebés',
    animaux: { one: 'mascota', other: 'mascotas' },
    animauxRefuses: 'No se admiten',
    termine: 'Listo',
    aFournir: 'Barra de búsqueda Lodgify: identificador pendiente',
    raccourci: 'Consultar disponibilidad',
  },
};
