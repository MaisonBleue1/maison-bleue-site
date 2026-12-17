import type { Lang } from '../../i18n/config';

// Textes des fiches (vacances sur notre site, longue durée et partenaires) : fil d'Ariane, infos clés, galerie, bloc contact.
// Rédigés le 2026-12-02 (absents du site actuel) : à valider, voir Web/contenu/textes-a-valider.md.
// « {nom} » est remplacé par le nom de la propriété. Les champs du formulaire (nom, prénom, email,
// téléphone), le bouton et les messages de succès / d'erreur sont repris de src/content/accueil/contact.ts.

export interface ContenuFiche {
  /** Titre de la page quand le champ seo de la propriété est vide : « {nom} · {catalogue} | Maison Bleue ». */
  seoTitre: string;
  /** Meta description de repli (sans aucune info inventée sur la propriété). */
  seoDescription: { vacances: string; longueDuree: string; partenaire: string };
  filAriane: { aria: string; accueil: string };
  /** Sur-titre de la fiche, selon le catalogue. */
  surtitre: { vacances: string; longueDuree: string; partenaire: string };
  infos: {
    titre: string;
    capacite: string;
    chambres: string;
    sallesDeBain: string;
    surface: string;
    disponibilite: string;
  };
  /** Ligne de chiffres sous le titre, façon Airbnb (« 14 voyageurs · 7 chambres · 7 salles de bain »). */
  resume: {
    voyageurs: { one: string; other: string };
    chambres: { one: string; other: string };
    sallesDeBain: { one: string; other: string };
  };
  description: string;
  lireSuite: string;
  reduire: string;
  equipements: string;
  /** Bouton sous les 10 premiers équipements. {n} = nombre total. */
  equipementsTous: string;
  equipementsMoins: string;
  /** Longue durée (2026-12-09, doc « wording maison ») : listes « inclus dans le loyer » et « à savoir ». */
  inclus: string;
  aSavoir: string;
  /** Colonne de droite des fiches sans réservation en ligne (longue durée, partenaires, Casa Iscaja). */
  carteBouton: string;
  /** Fiche sans description : texte d'attente, sans rien affirmer sur la propriété. */
  enPreparation: { titre: string; texte: string };
  retour: { vacances: string; longueDuree: string; partenaire: string };
  galerie: {
    aria: string;
    agrandir: string;
    fermer: string;
    precedente: string;
    suivante: string;
    compteur: string;
    toutes: string;
    /** Bande de miniatures de la visionneuse (nom du groupe, puis bouton de chaque miniature). */
    miniatures: string;
    voir: string;
  };
  contact: {
    surtitre: string;
    /** Titre : avant + nom de la propriété en accent. */
    titreAvant: string;
    texte: string;
    /** Partenaires : texte de la carte de droite, au-dessus du bouton WhatsApp Business. */
    textePartenaire: string;
    concerne: string;
    whatsappLibelle: string;
    whatsappMessage: string;
    message: { libelle: string; placeholder: string };
    sujet: string;
  };
}

export const fiche: Record<Lang, ContenuFiche> = {
  fr: {
    seoTitre: '{nom} · {catalogue} | Maison Bleue',
    seoDescription: {
      vacances: '{nom}, location de vacances présentée par Maison Bleue, conciergerie française au Costa Rica. Écrivez-nous pour vos dates ou une question.',
      longueDuree: '{nom}, location longue durée présentée par Maison Bleue, conciergerie française au Costa Rica. Écrivez-nous pour une visite ou une question.',
      partenaire: '{nom}, propriété partenaire recommandée par Maison Bleue, conciergerie française au Costa Rica. Écrivez-nous pour en savoir plus.',
    },
    filAriane: { aria: 'Fil d’Ariane', accueil: 'Accueil' },
    surtitre: { vacances: 'Location de vacances', longueDuree: 'Location longue durée', partenaire: 'Propriété partenaire' },
    infos: {
      titre: 'En bref',
      capacite: 'Voyageurs',
      chambres: 'Chambres',
      sallesDeBain: 'Salles de bain',
      surface: 'Surface',
      disponibilite: 'Disponibilité',
    },
    resume: {
      voyageurs: { one: '{n} voyageur', other: '{n} voyageurs' },
      chambres: { one: '{n} chambre', other: '{n} chambres' },
      sallesDeBain: { one: '{n} salle de bain', other: '{n} salles de bain' },
    },
    description: 'La propriété',
    lireSuite: 'Lire la suite',
    reduire: 'Réduire',
    equipements: 'Ce que propose ce logement',
    equipementsTous: 'Afficher les {n} équipements',
    equipementsMoins: 'Afficher moins d’équipements',
    inclus: 'Inclus dans le loyer',
    aSavoir: 'À savoir',
    carteBouton: 'Nous écrire',
    enPreparation: {
      titre: 'Présentation en préparation',
      texte: 'Les photos et la description de cette propriété arrivent bientôt. Écrivez-nous dès maintenant : nous vous en parlons volontiers.',
    },
    retour: { vacances: 'Toutes les locations de vacances', longueDuree: 'Toutes les locations longue durée', partenaire: 'Toutes les propriétés partenaires' },
    galerie: {
      aria: 'Photos de {nom}',
      agrandir: 'Agrandir la photo {n} sur {total}',
      fermer: 'Fermer',
      precedente: 'Photo précédente',
      suivante: 'Photo suivante',
      compteur: '{n} sur {total}',
      toutes: 'Afficher toutes les photos',
      miniatures: 'Miniatures des photos',
      voir: 'Afficher la photo {n} sur {total}',
    },
    contact: {
      surtitre: 'Cette propriété vous intéresse ?',
      titreAvant: 'Parlons de ',
      texte: 'Posez-nous vos questions ou demandez une visite : nous vous répondons dans la journée.',
      textePartenaire: 'Prix et disponibilités sur demande : écrivez-nous sur WhatsApp, nous vous répondons dans la journée.',
      concerne: 'Votre demande concerne',
      whatsappLibelle: 'Écrire sur WhatsApp',
      whatsappMessage: 'Bonjour Maison Bleue, je suis intéressé(e) par {nom} et j’aimerais en savoir plus.',
      message: { libelle: 'Votre message', placeholder: 'Vos dates, le nombre de personnes, vos questions…' },
      sujet: 'Demande sur {nom}',
    },
  },
  en: {
    seoTitre: '{nom} · {catalogue} | Maison Bleue',
    seoDescription: {
      vacances: '{nom}, a vacation rental presented by Maison Bleue, French concierge service in Costa Rica. Write to us about your dates or any question.',
      longueDuree: '{nom}, a long-term rental presented by Maison Bleue, French concierge service in Costa Rica. Write to us for a visit or a question.',
      partenaire: '{nom}, a partner property recommended by Maison Bleue, French concierge service in Costa Rica. Write to us to find out more.',
    },
    filAriane: { aria: 'Breadcrumb', accueil: 'Home' },
    surtitre: { vacances: 'Vacation rental', longueDuree: 'Long-term rental', partenaire: 'Partner property' },
    infos: {
      titre: 'At a glance',
      capacite: 'Guests',
      chambres: 'Bedrooms',
      sallesDeBain: 'Bathrooms',
      surface: 'Surface area',
      disponibilite: 'Availability',
    },
    resume: {
      voyageurs: { one: '{n} guest', other: '{n} guests' },
      chambres: { one: '{n} bedroom', other: '{n} bedrooms' },
      sallesDeBain: { one: '{n} bathroom', other: '{n} bathrooms' },
    },
    description: 'The property',
    lireSuite: 'Read more',
    reduire: 'Show less',
    equipements: 'What this place offers',
    equipementsTous: 'Show all {n} amenities',
    equipementsMoins: 'Show fewer amenities',
    inclus: 'Included in the rent',
    aSavoir: 'Good to know',
    carteBouton: 'Write to us',
    enPreparation: {
      titre: 'Presentation in progress',
      texte: 'Photos and a description of this property are coming soon. Write to us now: we will gladly tell you more.',
    },
    retour: { vacances: 'All vacation rentals', longueDuree: 'All long-term rentals', partenaire: 'All partner properties' },
    galerie: {
      aria: 'Photos of {nom}',
      agrandir: 'Enlarge photo {n} of {total}',
      fermer: 'Close',
      precedente: 'Previous photo',
      suivante: 'Next photo',
      compteur: '{n} of {total}',
      miniatures: 'Photo thumbnails',
      voir: 'Show photo {n} of {total}',
      toutes: 'Show all photos',
    },
    contact: {
      surtitre: 'Interested in this property?',
      titreAvant: 'Let’s talk about ',
      texte: 'Ask us your questions or request a visit: we reply within the day.',
      textePartenaire: 'Prices and availability on request: message us on WhatsApp, we reply within the day.',
      concerne: 'Your request is about',
      whatsappLibelle: 'Message us on WhatsApp',
      whatsappMessage: 'Hello Maison Bleue, I am interested in {nom} and would like to know more.',
      message: { libelle: 'Your message', placeholder: 'Your dates, number of guests, your questions…' },
      sujet: 'Request about {nom}',
    },
  },
  es: {
    seoTitre: '{nom} · {catalogue} | Maison Bleue',
    seoDescription: {
      vacances: '{nom}, alquiler vacacional presentado por Maison Bleue, conserjería francesa en Costa Rica. Escríbanos sobre sus fechas o cualquier pregunta.',
      longueDuree: '{nom}, alquiler a largo plazo presentado por Maison Bleue, conserjería francesa en Costa Rica. Escríbanos para una visita o una pregunta.',
      partenaire: '{nom}, propiedad asociada recomendada por Maison Bleue, conserjería francesa en Costa Rica. Escríbanos para saber más.',
    },
    filAriane: { aria: 'Ruta de navegación', accueil: 'Inicio' },
    surtitre: { vacances: 'Alquiler vacacional', longueDuree: 'Alquiler a largo plazo', partenaire: 'Propiedad asociada' },
    infos: {
      titre: 'En resumen',
      capacite: 'Huéspedes',
      chambres: 'Habitaciones',
      sallesDeBain: 'Baños',
      surface: 'Superficie',
      disponibilite: 'Disponibilidad',
    },
    resume: {
      voyageurs: { one: '{n} huésped', other: '{n} huéspedes' },
      chambres: { one: '{n} habitación', other: '{n} habitaciones' },
      sallesDeBain: { one: '{n} baño', other: '{n} baños' },
    },
    description: 'La propiedad',
    lireSuite: 'Leer más',
    reduire: 'Mostrar menos',
    equipements: 'Lo que ofrece este alojamiento',
    equipementsTous: 'Mostrar los {n} servicios',
    equipementsMoins: 'Mostrar menos servicios',
    inclus: 'Incluido en el alquiler',
    aSavoir: 'Información práctica',
    carteBouton: 'Escríbanos',
    enPreparation: {
      titre: 'Presentación en preparación',
      texte: 'Las fotos y la descripción de esta propiedad llegarán pronto. Escríbanos desde ahora: con gusto le contamos más.',
    },
    retour: { vacances: 'Todos los alquileres vacacionales', longueDuree: 'Todos los alquileres a largo plazo', partenaire: 'Todas las propiedades asociadas' },
    galerie: {
      aria: 'Fotos de {nom}',
      agrandir: 'Ampliar la foto {n} de {total}',
      fermer: 'Cerrar',
      precedente: 'Foto anterior',
      suivante: 'Foto siguiente',
      compteur: '{n} de {total}',
      miniatures: 'Miniaturas de las fotos',
      voir: 'Mostrar la foto {n} de {total}',
      toutes: 'Mostrar todas las fotos',
    },
    contact: {
      surtitre: '¿Le interesa esta propiedad?',
      titreAvant: 'Hablemos de ',
      texte: 'Háganos sus preguntas o solicite una visita: le respondemos en el día.',
      textePartenaire: 'Precios y disponibilidad a pedido: escríbanos por WhatsApp, le respondemos en el día.',
      concerne: 'Su solicitud se refiere a',
      whatsappLibelle: 'Escríbanos por WhatsApp',
      whatsappMessage: 'Hola Maison Bleue, me interesa {nom} y me gustaría saber más.',
      message: { libelle: 'Su mensaje', placeholder: 'Sus fechas, el número de personas, sus preguntas…' },
      sujet: 'Solicitud sobre {nom}',
    },
  },
};
