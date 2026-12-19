import type { Lang } from '../../i18n/config';
import type { MorceauTitre } from './pourquoi';

// Section « Notre histoire » (#histoire) : textes repris du site en ligne (FR, /en/, /es/).
// Photos des cartes (fonds CSS sur le site actuel, repérés dans la feuille Elementor) :
//   Martin : martin-property-manager-samara-costa-rica.webp (src/assets/accueil/), depuis le 2026-12-18.
// 2026-12-12 : Maxime retiré (photo, carte et signature) ; textes passés au singulier (Martin).
// 2026-12-18 : espaces insécables fines dans les guillemets de la citation (le guillemet final ne passe
//   plus seul à la ligne).
// 2026-12-18 : nouveau texte de Martin (FR, traduit en EN/ES) et nouvelle photo (martin-property-manager-samara-costa-rica.webp) ;
//   le lien du menu « L’équipe » devient « Notre histoire ».

export interface Gestionnaire {
  nom: string;
  role: string;
  /** Clé de la photo, résolue dans le composant. */
  photo: 'martin';
  /** Texte alternatif de la photo (ajouté le 2026-12-18 avec la nouvelle photo). */
  photoAlt: string;
}

export interface ContenuHistoire {
  surtitre: string;
  titre: MorceauTitre[];
  paragraphes: string[];
  citation: string;
  signature: string;
  equipe: Gestionnaire[];
}

export const histoire: Record<Lang, ContenuHistoire> = {
  fr: {
    surtitre: 'Notre histoire',
    titre: [{ texte: 'Votre gestionnaire' }, { texte: 'de biens', accent: true, retour: true }],
    paragraphes: [
      'Maison Bleue est née d’une passion pour l’hôtellerie, le service et les rencontres. Le goût du contact humain et le plaisir d’accueillir sont au cœur de chaque maison et de chaque séjour.',
      'J’aime accompagner les propriétaires dans leurs projets locatifs, être à leur écoute et prendre soin de leur maison comme si c’était la mienne. Et j’aime tout autant accueillir les voyageurs, les conseiller et être présent quand ils en ont besoin, pour qu’ils repartent de Sámara avec le souvenir d’un séjour inoubliable.',
      'Pour cela, je m’entoure d’une équipe locale de confiance : ménage soigné, piscines et jardins entretenus, petites réparations faites à temps. Des professionnels passionnés, pour des maisons toujours prêtes à accueillir.',
    ],
    citation:
      '« J’ai créé Maison Bleue avec une conviction : les voyageurs méritent la liberté d’un chez-soi et l’excellence d’un hôtel. C’est cette alliance qui guide chaque expérience Maison Bleue. »',
    signature: '— Martin, votre Property Manager',
    equipe: [
      { nom: 'Martin', role: 'Property Manager', photo: 'martin', photoAlt: 'Martin, property manager de Maison Bleue, sur la plage de Sámara' },
    ],
  },
  en: {
    surtitre: 'Our story',
    titre: [{ texte: 'Your ' }, { texte: 'property', accent: true }, { texte: ' manager' }],
    paragraphes: [
      'Maison Bleue was born from a passion for hospitality, service and meeting people. A love of human connection and the pleasure of welcoming guests are at the heart of every home and every stay.',
      'I love supporting homeowners with their rental projects, listening to them and caring for their home as if it were my own. And I love just as much welcoming travelers, sharing advice and being there whenever they need me, so they leave Sámara with memories of an unforgettable stay.',
      'To make this possible, I work with a trusted local team: meticulous cleaning, well-kept pools and gardens, small repairs done on time. Passionate professionals, for homes that are always ready to welcome guests.',
    ],
    citation:
      '“I created Maison Bleue with one conviction: travelers deserve the freedom of a home combined with the excellence of a hotel. This balance is what guides every Maison Bleue experience.”',
    signature: '— Martin, your Property Manager',
    equipe: [
      { nom: 'Martin', role: 'Property Manager', photo: 'martin', photoAlt: 'Martin, Maison Bleue property manager, on the beach in Sámara' },
    ],
  },
  es: {
    surtitre: 'Nuestra historia',
    titre: [{ texte: 'Su gestor' }, { texte: 'de propiedades', accent: true, retour: true }],
    paragraphes: [
      'Maison Bleue nació de una pasión por la hospitalidad, el servicio y los encuentros. El gusto por el contacto humano y el placer de recibir están en el corazón de cada casa y de cada estancia.',
      'Me gusta acompañar a los propietarios en sus proyectos de alquiler, escucharlos y cuidar su casa como si fuera mía. Y me gusta igual recibir a los viajeros, aconsejarlos y estar presente cuando me necesitan, para que se vayan de Sámara con el recuerdo de una estancia inolvidable.',
      'Para ello, me rodeo de un equipo local de confianza: limpieza cuidada, piscinas y jardines bien mantenidos, pequeñas reparaciones hechas a tiempo. Profesionales apasionados, para casas siempre listas para recibir.',
    ],
    citation:
      '« Creé Maison Bleue con una convicción: los viajeros merecen la libertad de un hogar y la excelencia de un hotel. Es esta combinación la que guía cada experiencia Maison Bleue. »',
    signature: '— Martin, su Property Manager',
    equipe: [
      { nom: 'Martin', role: 'Property Manager', photo: 'martin', photoAlt: 'Martin, property manager de Maison Bleue, en la playa de Sámara' },
    ],
  },
};
