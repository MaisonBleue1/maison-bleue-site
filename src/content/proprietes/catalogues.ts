import type { Lang } from '../../i18n/config';
import type { MorceauTitre } from '../accueil/pourquoi';

// Textes des trois pages de catalogue (vacances, longue durée, partenaires) et des onglets communs.
// Rédigés le 2026-12-02 pour les nouvelles pages (absents du site actuel) : à valider par Martin,
// voir Web/contenu/textes-a-valider.md, section « Catalogues (2026-12-02) ».
// Aucun de ces textes ne décrit une propriété en particulier : les infos des propriétés viennent
// uniquement de src/content/proprietes.ts.

export interface EnTetePage {
  surtitre: string;
  titre: MorceauTitre[];
  intro: string[];
}

export interface Seo {
  title: string;
  description: string;
}

export interface ContenuOnglets {
  /** Nom du groupe d'onglets pour les lecteurs d'écran. */
  aria: string;
  vacances: string;
  longueDuree: string;
  partenaires: string;
}

export interface ContenuCatalogueVacances {
  seo: Seo;
  entete: EnTetePage;
  /** Titre de la grille (masqué à l'écran, lu par les lecteurs d'écran et utile au plan des titres). */
  titreGrille: string;
  recherche: { titre: string; texte: string };
  /** Résultat de la recherche « Vos dates » sur la page (2026-12-11). {n}, {du}, {au}, {voyageurs}. */
  resultats: {
    chargement: string;
    trouves: { one: string; other: string };
    periode: string;
    voyageurs: { one: string; other: string };
    aucun: string;
    erreur: string;
    effacer: string;
  };
  /** Carte des logements à côté de la liste (2026-12-07, façon Airbnb). */
  carte: { aria: string; decouvrir: string };
  /** Bandeau du bas : propriétés partenaires. */
  partenaires: { surtitre: string; titre: MorceauTitre[]; texte: string; lien: string; precedent: string; suivant: string };
}

export interface ContenuCatalogueLongueDuree {
  seo: Seo;
  entete: EnTetePage;
  titreGrille: string;
  /** Nom de la carte pour les lecteurs d'écran (carte ajoutée le 2026-12-12). */
  carteAria: string;
  /** État vide (aucune location longue durée en ligne). */
  vide: {
    surtitre: string;
    titre: MorceauTitre[];
    texte: string;
    /** Libellé de la carte WhatsApp et message pré-rempli. */
    whatsappLibelle: string;
    whatsapp: string;
    /** Libellé et exemple du champ message du formulaire. */
    message: { libelle: string; placeholder: string };
    /** Objet de la demande, envoyé en champ caché. */
    sujet: string;
  };
}

export interface ContenuCataloguePartenaires {
  seo: Seo;
  entete: EnTetePage;
  titreGrille: string;
  /** Mention du statut d'apporteur d'affaires, sous la grille. */
  mention: string;
}

export const onglets: Record<Lang, ContenuOnglets> = {
  fr: { aria: 'Nos catalogues de locations', vacances: 'Vacances', longueDuree: 'Longue durée', partenaires: 'Partenaires' },
  en: { aria: 'Our rental catalogues', vacances: 'Vacation', longueDuree: 'Long-term', partenaires: 'Partners' },
  es: { aria: 'Nuestros catálogos de alquiler', vacances: 'Vacaciones', longueDuree: 'Largo plazo', partenaires: 'Asociadas' },
};

/** À VALIDER PAR MARTIN : statut d'apporteur d'affaires (phrase neutre, sans mention de commission). */
const mentionPartenaires: Record<Lang, string> = {
  fr: 'Propriétés proposées par nos partenaires, que nous recommandons et vous présentons.',
  en: 'Properties offered by our partners, which we recommend and present to you.',
  es: 'Propiedades ofrecidas por nuestros socios, que recomendamos y le presentamos.',
};

export const catalogueVacances: Record<Lang, ContenuCatalogueVacances> = {
  fr: {
    seo: {
      title: 'Locations de vacances à Sámara, Costa Rica | Maison Bleue',
      description:
        'Les locations de vacances gérées par Maison Bleue, conciergerie française à Sámara, au Costa Rica. Vérifiez les disponibilités et réservez votre séjour en ligne.',
    },
    entete: {
      surtitre: 'Nos locations',
      titre: [{ texte: 'Nos locations de ' }, { texte: 'vacances', accent: true }],
      intro: [
        'Des maisons que nous connaissons de près, préparées et suivies par notre équipe sur place.',
      ],
    },
    titreGrille: 'Toutes nos locations de vacances',
    recherche: { titre: 'Vos dates', texte: 'Vérifiez les disponibilités de toutes nos locations en une recherche.' },
    resultats: {
      chargement: 'Recherche des disponibilités…',
      trouves: { one: '{n} logement disponible', other: '{n} logements disponibles' },
      periode: 'du {du} au {au}',
      voyageurs: { one: '{n} voyageur', other: '{n} voyageurs' },
      aucun: 'Aucun logement disponible pour cette recherche. Essayez d’autres dates ou écrivez-nous.',
      erreur: 'Disponibilités momentanément illisibles : tous les logements sont affichés.',
      effacer: 'Effacer la recherche',
    },
    carte: { aria: 'Carte de nos locations de vacances à Sámara', decouvrir: 'Découvrir' },
    partenaires: {
      surtitre: 'Sélection',
      titre: [{ texte: 'Autres propriétés que nous ' }, { texte: 'recommandons', accent: true }],
      texte: mentionPartenaires.fr,
      lien: 'Voir les propriétés partenaires',
      precedent: 'Propriétés précédentes',
      suivant: 'Propriétés suivantes',
    },
  },
  en: {
    seo: {
      title: 'Vacation Rentals in Sámara, Costa Rica | Maison Bleue',
      description:
        'Vacation rentals managed by Maison Bleue, a French concierge service in Sámara, Costa Rica. Check availability and book your stay online.',
    },
    entete: {
      surtitre: 'Our rentals',
      titre: [{ texte: 'Our vacation ' }, { texte: 'rentals', accent: true }],
      intro: [
        'Homes we know closely, prepared and looked after by our team on site.',
      ],
    },
    titreGrille: 'All our vacation rentals',
    recherche: { titre: 'Your dates', texte: 'Check availability across all our rentals in one search.' },
    resultats: {
      chargement: 'Checking availability…',
      trouves: { one: '{n} rental available', other: '{n} rentals available' },
      periode: 'from {du} to {au}',
      voyageurs: { one: '{n} guest', other: '{n} guests' },
      aucun: 'No rental matches this search. Try other dates or write to us.',
      erreur: 'Availability could not be checked right now: all rentals are shown.',
      effacer: 'Clear search',
    },
    carte: { aria: 'Map of our vacation rentals in Sámara', decouvrir: 'Discover' },
    partenaires: {
      surtitre: 'Selection',
      titre: [{ texte: 'Other properties we ' }, { texte: 'recommend', accent: true }],
      texte: mentionPartenaires.en,
      lien: 'See partner properties',
      precedent: 'Previous properties',
      suivant: 'Next properties',
    },
  },
  es: {
    seo: {
      title: 'Alquileres vacacionales en Sámara, Costa Rica | Maison Bleue',
      description:
        'Los alquileres vacacionales gestionados por Maison Bleue, conserjería francesa en Sámara, Costa Rica. Consulte la disponibilidad y reserve su estancia en línea.',
    },
    entete: {
      surtitre: 'Nuestros alquileres',
      titre: [{ texte: 'Nuestros alquileres ' }, { texte: 'vacacionales', accent: true }],
      intro: [
        'Casas que conocemos de cerca, preparadas y atendidas por nuestro equipo en el lugar.',
      ],
    },
    titreGrille: 'Todos nuestros alquileres vacacionales',
    recherche: { titre: 'Sus fechas', texte: 'Consulte la disponibilidad de todos nuestros alquileres en una sola búsqueda.' },
    resultats: {
      chargement: 'Buscando disponibilidad…',
      trouves: { one: '{n} alojamiento disponible', other: '{n} alojamientos disponibles' },
      periode: 'del {du} al {au}',
      voyageurs: { one: '{n} huésped', other: '{n} huéspedes' },
      aucun: 'Ningún alojamiento coincide con esta búsqueda. Pruebe otras fechas o escríbanos.',
      erreur: 'No se pudo consultar la disponibilidad: se muestran todos los alojamientos.',
      effacer: 'Borrar la búsqueda',
    },
    carte: { aria: 'Mapa de nuestros alquileres vacacionales en Sámara', decouvrir: 'Descubrir' },
    partenaires: {
      surtitre: 'Selección',
      titre: [{ texte: 'Otras propiedades que ' }, { texte: 'recomendamos', accent: true }],
      texte: mentionPartenaires.es,
      lien: 'Ver las propiedades asociadas',
      precedent: 'Propiedades anteriores',
      suivant: 'Propiedades siguientes',
    },
  },
};

export const catalogueLongueDuree: Record<Lang, ContenuCatalogueLongueDuree> = {
  fr: {
    seo: {
      title: 'Location longue durée à Sámara, Costa Rica | Maison Bleue',
      description:
        'Location longue durée avec Maison Bleue, conciergerie française à Sámara, au Costa Rica. Écrivez-nous pour être prévenu dès qu’une maison se libère.',
    },
    entete: {
      surtitre: 'Nos locations',
      titre: [{ texte: 'Location ' }, { texte: 'longue durée', accent: true }],
      intro: [
        'Des maisons à louer pour plusieurs mois, présentées en détail.',
        'Pour une visite ou une question, Maison Bleue vous répond directement.',
      ],
    },
    titreGrille: 'Nos locations longue durée',
    carteAria: 'Carte de nos locations longue durée à Sámara',
    vide: {
      surtitre: 'Restons en contact',
      titre: [{ texte: 'Aucune location longue durée ' }, { texte: 'pour le moment', accent: true }],
      texte:
        'Nos locations longue durée se libèrent au fil des saisons. Dites-nous ce que vous cherchez (dates, durée, nombre de chambres) : nous vous prévenons dès qu’une maison correspond.',
      whatsappLibelle: 'Être prévenu sur WhatsApp',
      whatsapp:
        'Bonjour Maison Bleue, je cherche une location longue durée. Pouvez-vous me prévenir quand une maison se libère ?',
      message: { libelle: 'Ce que vous cherchez', placeholder: 'Vos dates, la durée souhaitée, le nombre de chambres…' },
      sujet: 'Alerte location longue durée',
    },
  },
  en: {
    seo: {
      title: 'Long-Term Rentals in Sámara, Costa Rica | Maison Bleue',
      description:
        'Long-term rentals with Maison Bleue, a French concierge service in Sámara, Costa Rica. Write to us and we will let you know as soon as a home becomes available.',
    },
    entete: {
      surtitre: 'Our rentals',
      titre: [{ texte: 'Long-term ' }, { texte: 'rentals', accent: true }],
      intro: ['Homes to rent for several months, presented in detail.', 'For a visit or a question, Maison Bleue answers you directly.'],
    },
    titreGrille: 'Our long-term rentals',
    carteAria: 'Map of our long-term rentals in Sámara',
    vide: {
      surtitre: 'Let’s stay in touch',
      titre: [{ texte: 'No long-term rentals ' }, { texte: 'at the moment', accent: true }],
      texte:
        'Our long-term rentals become available as the seasons go by. Tell us what you are looking for (dates, length of stay, number of bedrooms) and we will let you know as soon as a home matches.',
      whatsappLibelle: 'Get notified on WhatsApp',
      whatsapp: 'Hello Maison Bleue, I am looking for a long-term rental. Could you let me know when a home becomes available?',
      message: { libelle: 'What you are looking for', placeholder: 'Your dates, length of stay, number of bedrooms…' },
      sujet: 'Long-term rental alert',
    },
  },
  es: {
    seo: {
      title: 'Alquiler a largo plazo en Sámara, Costa Rica | Maison Bleue',
      description:
        'Alquiler a largo plazo con Maison Bleue, conserjería francesa en Sámara, Costa Rica. Escríbanos y le avisaremos en cuanto una casa quede disponible.',
    },
    entete: {
      surtitre: 'Nuestros alquileres',
      titre: [{ texte: 'Alquiler a ' }, { texte: 'largo plazo', accent: true }],
      intro: ['Casas para alquilar durante varios meses, presentadas en detalle.', 'Para una visita o una pregunta, Maison Bleue le responde directamente.'],
    },
    titreGrille: 'Nuestros alquileres a largo plazo',
    carteAria: 'Mapa de nuestros alquileres a largo plazo en Sámara',
    vide: {
      surtitre: 'Sigamos en contacto',
      titre: [{ texte: 'Ningún alquiler a largo plazo ' }, { texte: 'por ahora', accent: true }],
      texte:
        'Nuestros alquileres a largo plazo se liberan con las temporadas. Cuéntenos qué busca (fechas, duración, número de habitaciones) y le avisaremos en cuanto una casa corresponda.',
      whatsappLibelle: 'Recibir un aviso por WhatsApp',
      whatsapp: 'Hola Maison Bleue, busco un alquiler a largo plazo. ¿Pueden avisarme cuando una casa quede disponible?',
      message: { libelle: 'Lo que busca', placeholder: 'Sus fechas, la duración deseada, el número de habitaciones…' },
      sujet: 'Alerta de alquiler a largo plazo',
    },
  },
};

export const cataloguePartenaires: Record<Lang, ContenuCataloguePartenaires> = {
  fr: {
    seo: {
      title: 'Propriétés partenaires au Costa Rica | Maison Bleue',
      description:
        'Des propriétés proposées par nos partenaires au Costa Rica, que Maison Bleue recommande. Écrivez-nous pour en savoir plus : nous restons votre interlocuteur.',
    },
    entete: {
      surtitre: 'Nos locations',
      titre: [{ texte: 'Propriétés ' }, { texte: 'partenaires', accent: true }],
      intro: [mentionPartenaires.fr, 'Pour toute question ou visite, Maison Bleue reste votre interlocuteur.'],
    },
    titreGrille: 'Nos propriétés partenaires',
    mention: mentionPartenaires.fr,
  },
  en: {
    seo: {
      title: 'Partner Properties in Costa Rica | Maison Bleue',
      description:
        'Properties offered by our partners in Costa Rica, recommended by Maison Bleue. Write to us to find out more: we remain your point of contact.',
    },
    entete: {
      surtitre: 'Our rentals',
      titre: [{ texte: 'Partner ' }, { texte: 'properties', accent: true }],
      intro: [mentionPartenaires.en, 'For any question or visit, Maison Bleue remains your point of contact.'],
    },
    titreGrille: 'Our partner properties',
    mention: mentionPartenaires.en,
  },
  es: {
    seo: {
      title: 'Propiedades asociadas en Costa Rica | Maison Bleue',
      description:
        'Propiedades ofrecidas por nuestros socios en Costa Rica, recomendadas por Maison Bleue. Escríbanos para saber más: seguimos siendo su interlocutor.',
    },
    entete: {
      surtitre: 'Nuestros alquileres',
      titre: [{ texte: 'Propiedades ' }, { texte: 'asociadas', accent: true }],
      intro: [mentionPartenaires.es, 'Para cualquier pregunta o visita, Maison Bleue sigue siendo su interlocutor.'],
    },
    titreGrille: 'Nuestras propiedades asociadas',
    mention: mentionPartenaires.es,
  },
};
