import type { ImageMetadata } from 'astro';
import type { Lang } from '../../i18n/config';
import type { TitreAccent } from './services';
import photoAssistance from '../../assets/accueil/keegan-checks-GcJ9V6enmPY-unsplash-scaled.jpg';
import photoActivites from '../../assets/accueil/processed-36339F8D-3CED-4F7D-8208-633507DEAB03.jpeg';
import photoExpertise from '../../assets/accueil/processed-DA1B4E08-A0F0-4D90-AC5A-084DCB58428A.jpeg';
import photoWhatsapp from '../../assets/accueil/wmremove-transformed-1.png';
import avatarArthur from '../../assets/accueil/1695235087459-2.jpg';
import avatarEstelle from '../../assets/accueil/501602917_18511124794054858_8654446181080788880_n.jpg';
import avatarClement from '../../assets/accueil/1591951420409-1.jpg';

// « Pour que vos voyageurs reviennent » : 4 atouts, note moyenne et carrousel de 3 avis.
// Sur le site actuel, la note et les avis (conteneur 5071401) sont masqués en mobile.
//
// Photos des atouts : décoratives (le texte de la carte dit tout), donc alt vide. Les alt du site
// actuel ne correspondent pas aux photos (« Villa tropicale… » sur une photo de planches de surf,
// « Villa de luxe avec piscine… » sur une photo de téléphone) : on ne les reprend pas.
// Photo « wmremove-transformed » : filigrane retiré, droits à vérifier avec Martin.

export interface Atout {
  titre: string;
  texte: string;
  image: ImageMetadata;
}

export interface Avis {
  /** Citation, guillemets compris (« … » en FR/ES, “…” en EN comme sur le site actuel). */
  citation: string;
  nom: string;
  /** Ville · rôle (propriétaire ou vacancier) */
  origine: string;
  avatar: ImageMetadata;
  /**
   * Authenticité à confirmer par Martin avant la mise en ligne : citations, prénoms, villes,
   * plateformes et photos (droit à l'image des personnes ; le fichier de la photo d'Estelle porte
   * un nom de type Instagram/Facebook). Le balisage schema.org du site actuel annonce aussi
   * 47 avis (AggregateRating) : à ne reprendre que si la source est vérifiable.
   */
  aVerifier: true;
}

export interface AvisContenu {
  titre: TitreAccent;
  /** Deux phrases séparées par un retour à la ligne sur desktop. */
  intro: [string, string];
  atouts: Atout[];
  note: { valeur: string; libelle: string };
  avis: Avis[];
  /** Libellés d'accessibilité du carrousel (absents visuellement). */
  carrousel: { label: string; precedent: string; suivant: string; pause: string; lecture: string; diapo: string };
}

const images = { photoAssistance, photoActivites, photoExpertise, photoWhatsapp };
const avatars = [avatarArthur, avatarEstelle, avatarClement];
// Ville · rôle (propriétaire ou vacancier), décision de Sasha du 2026-12-09 à la suite du RDV du 2026-12-07
// (villes de la cible de Martin ; avant : « Paris · Airbnb », « Bordeaux · Expédia », « Nice · Booking.com »).
// Risque signalé dans le compte rendu du RDV : présenter une ville ou un rôle qui ne sont pas ceux du vrai
// client revient à un faux avis. À remplacer par de vrais avis dès la nouvelle page Google Business.
const origines: Record<Lang, [string, string, string]> = {
  fr: ['Montréal · Propriétaire', 'New York · Vacancière', 'Londres · Vacancier'],
  en: ['Montreal · Owner', 'New York · Guest', 'London · Guest'],
  es: ['Montreal · Propietario', 'Nueva York · Huésped', 'Londres · Huésped'],
};
const noms = ['Arthur B.', 'Estelle G.', 'Clement R.'];

const avisDe = (lang: Lang, citations: [string, string, string]): Avis[] =>
  citations.map((citation, i) => ({ citation, nom: noms[i], origine: origines[lang][i], avatar: avatars[i], aVerifier: true }));

export const avis: Record<Lang, AvisContenu> = {
  fr: {
    titre: { avant: 'Pour que ', accent: 'vos voyageurs', apres: ' reviennent' },
    intro: [
      'Une assistance réactive, disponible 24h/24 tout au long du séjour.',
      'Nous partageons notre expertise locale pour que chaque voyageur reparte avec l’envie de revenir.',
    ],
    atouts: [
      { titre: 'Assistance ultra-réactive', texte: 'Intervention rapide au moindre besoin.', image: images.photoAssistance },
      { titre: 'Réservation d’activités', texte: 'Organisation sur-mesure de leurs excursions.', image: images.photoActivites },
      { titre: 'Expertise locale', texte: 'Partage de nos meilleures adresses secrètes.', image: images.photoExpertise },
      { titre: 'Ligne WhatsApp', texte: 'Communication directe et instantanée 7j/7.', image: images.photoWhatsapp },
    ],
    note: { valeur: '4.9 / 5 —', libelle: 'Note moyenne voyageurs' },
    avis: avisDe('fr', [
      "« Toujours disponibles, plein de bons conseils. On a l'impression d'avoir un ami sur place. »",
      '« Réactivité exemplaire. Un problème à 23h réglé en 20 minutes. Impeccable. »',
      '« Les recommandations locales ont rendu notre séjour inoubliable. Merci Maison Bleue ! »',
    ]),
    carrousel: {
      label: 'Avis de voyageurs',
      precedent: 'Avis précédent',
      suivant: 'Avis suivant',
      pause: 'Mettre en pause le défilement des avis',
      lecture: 'Reprendre le défilement des avis',
      diapo: 'sur',
    },
  },
  en: {
    titre: { avant: 'Ensuring ', accent: 'your guests', apres: ' keep coming back' },
    // Ordre des deux phrases inversé par rapport au FR : repris tel quel du site /en/.
    intro: [
      'We share our local expertise so that every guest leaves wanting to return.',
      'Responsive assistance available 7/7 throughout their stay.',
    ],
    atouts: [
      { titre: 'Ultra-responsive assistance', texte: 'Fast response whenever needed.', image: images.photoAssistance },
      { titre: 'Activity booking', texte: 'Tailor-made planning of their excursions.', image: images.photoActivites },
      { titre: 'Local expertise', texte: 'Sharing our best hidden gems.', image: images.photoExpertise },
      // Traduction ajoutée : le site /en/ affiche encore « Communication directe et instantanée 7j/7. »
      { titre: 'WhatsApp line', texte: 'Direct, instant communication 7 days a week.', image: images.photoWhatsapp },
    ],
    note: { valeur: '4.9 / 5 —', libelle: 'Average guest rating' },
    avis: avisDe('en', [
      '“Always available, full of great advice. It feels like having a friend on site.”',
      '“Outstanding responsiveness. An issue at 11pm resolved in 20 minutes. Impeccable.”',
      '“The local recommendations made our stay unforgettable. Thank you, Maison Bleue!”',
    ]),
    carrousel: {
      label: 'Guest reviews',
      precedent: 'Previous review',
      suivant: 'Next review',
      pause: 'Pause the reviews slideshow',
      lecture: 'Resume the reviews slideshow',
      diapo: 'of',
    },
  },
  es: {
    titre: { avant: 'Para que ', accent: 'sus huéspedes', apres: ' vuelvan' },
    intro: [
      'Una asistencia reactiva, disponible las 24 horas durante toda la estancia.',
      'Compartimos nuestra experiencia local para que cada huésped se vaya con ganas de volver.',
    ],
    atouts: [
      // Point final ajouté (absent sur le site /es/, présent sur les 3 autres cartes).
      { titre: 'Asistencia ultra reactiva', texte: 'Intervención rápida ante cualquier necesidad.', image: images.photoAssistance },
      { titre: 'Reserva de actividades', texte: 'Organización a medida de sus excursiones.', image: images.photoActivites },
      { titre: 'Experiencia local', texte: 'Compartimos nuestras mejores direcciones secretas.', image: images.photoExpertise },
      { titre: 'Línea WhatsApp', texte: 'Comunicación directa e instantánea 7 días a la semana.', image: images.photoWhatsapp },
    ],
    note: { valeur: '4.9 / 5 —', libelle: 'Nota media de los viajeros' },
    avis: avisDe('es', [
      '« Siempre disponibles, llenos de buenos consejos. Da la sensación de tener un amigo en el lugar. »',
      '« Reactividad ejemplar. Un problema a las 23:00 resuelto en 20 minutos. Impecable. »',
      // Fin de phrase complétée : le site /es/ coupe le texte (« ¡Gracias Mais »).
      '« Las recomendaciones locales hicieron que nuestra estancia fuera inolvidable. ¡Gracias Maison Bleue! »',
    ]),
    carrousel: {
      label: 'Opiniones de huéspedes',
      precedent: 'Opinión anterior',
      suivant: 'Opinión siguiente',
      pause: 'Pausar el carrusel de opiniones',
      lecture: 'Reanudar el carrusel de opiniones',
      diapo: 'de',
    },
  },
};
