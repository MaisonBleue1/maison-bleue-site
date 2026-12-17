import type { Lang } from '../../i18n/config';

// Encadré de réservation Lodgify (« Book Now Box ») des fiches de logements Lodgify (2026-12-07).
// Libellés des dates, voyageurs, enfants, animaux : repris de la barre de recherche (recherche.ts).
// Textes à valider : Web/contenu/textes-a-valider.md.

export interface LibellesReservation {
  titre: string;
  prixTotal: string;
  choisirDates: string;
  aPartirDe: string;
  parNuit: string;
  bouton: string;
  /** Libellé à côté du compteur de voyageurs : le widget affiche le nombre à part et ne remplace pas
   * {{NumberOfGuests}} (vérifié le 2026-12-07), d'où des libellés sans marqueur. */
  /** Valeur des champs de dates tant qu'aucune date n'est choisie (au-dessus : « Arrivée » / « Départ » en petites capitales). */
  ajouterDate: string;
  voyageurSingulier: string;
  voyageursPluriel: string;
  /** Infobulles du calendrier : le widget ne les traduit pas (anglais seulement). Remplacées à la volée.
   * {n} = nombre de nuits. */
  infobulles: { minimum: string; maximum: string; indisponible: string; arriveeImpossible: string; departImpossible: string };
  /** Bloc « Votre séjour » (2026-12-14) : dates et voyageurs repris de « Vos dates », prix exact Lodgify,
   * bouton direct vers le paiement. {n} = nombre. */
  sejour: {
    nuits: { one: string; other: string };
    chargement: string;
    bouton: string;
    changer: string;
    indisponible: string;
    prixAuPaiement: string;
  };
}

export const reservation: Record<Lang, LibellesReservation> = {
  fr: {
    titre: 'Réserver votre séjour',
    prixTotal: 'Prix total :',
    choisirDates: 'Choisissez vos dates pour voir le prix total',
    aPartirDe: 'À partir de',
    parNuit: 'par nuit',
    bouton: 'Réserver',
    ajouterDate: 'Ajouter une date',
    voyageurSingulier: 'voyageur',
    voyageursPluriel: 'voyageurs',
    infobulles: {
      minimum: '{n} nuits minimum',
      maximum: '{n} nuits maximum',
      indisponible: 'Indisponible',
      arriveeImpossible: 'Arrivée impossible ce jour-là',
      departImpossible: 'Départ impossible ce jour-là',
    },
    sejour: {
      nuits: { one: '{n} nuit', other: '{n} nuits' },
      chargement: 'Calcul du prix…',
      bouton: 'Réserver ces dates',
      changer: 'Changer les dates ou les voyageurs',
      indisponible: 'Ces dates ne sont pas disponibles pour ce logement. Choisissez-en d’autres ci-dessous.',
      prixAuPaiement: 'Le prix total s’affichera à l’étape suivante.',
    },
  },
  en: {
    titre: 'Book your stay',
    prixTotal: 'Total price:',
    choisirDates: 'Select dates to see the total price',
    aPartirDe: 'From',
    parNuit: 'per night',
    bouton: 'Book now',
    ajouterDate: 'Add date',
    voyageurSingulier: 'guest',
    voyageursPluriel: 'guests',
    infobulles: {
      minimum: '{n} nights minimum',
      maximum: '{n} nights maximum',
      indisponible: 'Not available',
      arriveeImpossible: 'Not available for check-in',
      departImpossible: 'Not available for check-out',
    },
    sejour: {
      nuits: { one: '{n} night', other: '{n} nights' },
      chargement: 'Calculating the price…',
      bouton: 'Book these dates',
      changer: 'Change dates or guests',
      indisponible: 'These dates are not available for this property. Choose other dates below.',
      prixAuPaiement: 'The total price will be shown at the next step.',
    },
  },
  es: {
    titre: 'Reserve su estancia',
    prixTotal: 'Precio total:',
    choisirDates: 'Elija sus fechas para ver el precio total',
    aPartirDe: 'Desde',
    parNuit: 'por noche',
    bouton: 'Reservar',
    ajouterDate: 'Agregar fecha',
    voyageurSingulier: 'huésped',
    voyageursPluriel: 'huéspedes',
    infobulles: {
      minimum: 'Mínimo {n} noches',
      maximum: 'Máximo {n} noches',
      indisponible: 'No disponible',
      arriveeImpossible: 'Llegada no disponible ese día',
      departImpossible: 'Salida no disponible ese día',
    },
    sejour: {
      nuits: { one: '{n} noche', other: '{n} noches' },
      chargement: 'Calculando el precio…',
      bouton: 'Reservar estas fechas',
      changer: 'Cambiar las fechas o los huéspedes',
      indisponible: 'Estas fechas no están disponibles para este alojamiento. Elija otras a continuación.',
      prixAuPaiement: 'El precio total se mostrará en el siguiente paso.',
    },
  },
};
