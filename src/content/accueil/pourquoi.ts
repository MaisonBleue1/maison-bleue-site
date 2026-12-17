import type { Lang } from '../../i18n/config';

// Section « Pourquoi Maison Bleue ? » (#pourquoi) : textes repris du site en ligne (FR, /en/, /es/).
// Le titre est découpé en morceaux : `accent: true` = mot en italique bleu ciel, `retour: true` = retour à la ligne avant.

export type MorceauTitre = { texte: string; accent?: boolean; retour?: boolean };

export interface CartePourquoi {
  titre: string;
  texte: string;
  /** Couleur de fond de la carte (nom du token de marque). */
  fond: 'ciel' | 'ardoise' | 'nuit';
}

export interface ContenuPourquoi {
  surtitre: string;
  titre: MorceauTitre[];
  texte: string;
  bouton: { libelle: string; ancre: string };
  cartes: CartePourquoi[];
  /** Photo de la 4e case de la mosaïque (fond CSS sans alt sur le site actuel : décorative). */
  photoAlt: string;
}

export const pourquoi: Record<Lang, ContenuPourquoi> = {
  fr: {
    surtitre: 'Notre expertise',
    titre: [{ texte: 'Pourquoi' }, { texte: 'Maison Bleue ?', accent: true, retour: true }],
    texte:
      'Une approche inspirée de l’hospitalité française, pensée pour valoriser votre bien au Costa Rica et offrir à vos voyageurs une expérience exigeante, fluide et sur-mesure.',
    bouton: { libelle: 'En savoir plus', ancre: '#contact' },
    cartes: [
      {
        titre: 'Réactivité',
        texte:
          'Nous sommes présents sur le terrain, nous vous garantissons un suivi rigoureux et la réactivité essentielle à la gestion du bien.',
        fond: 'ciel',
      },
      {
        titre: 'Savoir faire',
        texte:
          'Nous importons les standards de l’hospitalité française au Costa Rica pour offrir à vos voyageurs une expérience client sur-mesure.',
        fond: 'ardoise',
      },
      {
        titre: 'Sérénité totale',
        texte:
          'Profitez d’une solution clé en main et d’une tranquillité d’esprit absolue pour la gestion et la valorisation de votre patrimoine.',
        fond: 'nuit',
      },
    ],
    photoAlt: '',
  },
  en: {
    surtitre: 'Our expertise',
    // Sur /en/, « Maison Bleue ? » est resté sans traduction : le nom propre ne se traduit pas.
    titre: [{ texte: 'Why' }, { texte: 'Maison Bleue?', accent: true, retour: true }],
    texte:
      'An approach inspired by French hospitality, designed to enhance your property in Costa Rica and offer your guests a demanding, seamless and tailor-made experience.',
    bouton: { libelle: 'Learn more', ancre: '#contact' },
    cartes: [
      {
        titre: 'Responsiveness',
        texte:
          'We are present on the ground, ensuring rigorous monitoring and responsiveness that are essential to managing your property.',
        fond: 'ciel',
      },
      {
        titre: 'Expertise',
        texte:
          'We bring French hospitality standards to Costa Rica to offer your guests a tailor-made customer experience.',
        fond: 'ardoise',
      },
      {
        titre: 'Peace of mind',
        texte:
          'Enjoy a turnkey solution and complete peace of mind for managing and enhancing your property.',
        fond: 'nuit',
      },
    ],
    photoAlt: '',
  },
  es: {
    surtitre: 'Nuestra experiencia',
    titre: [{ texte: '¿Por qué' }, { texte: 'Maison Bleue?', accent: true, retour: true }],
    texte:
      'Un enfoque inspirado en la hospitalidad francesa, diseñado para valorizar su propiedad en Costa Rica y ofrecer a sus huéspedes una experiencia exigente, fluida y a medida.',
    bouton: { libelle: 'Saber más', ancre: '#contact' },
    cartes: [
      {
        titre: 'Reactividad',
        texte:
          'Estamos presentes sobre el terreno, le garantizamos un seguimiento riguroso y la reactividad esencial para la gestión de su propiedad.',
        fond: 'ciel',
      },
      {
        titre: 'Saber hacer',
        texte:
          'Importamos los estándares de la hospitalidad francesa a Costa Rica para ofrecer a sus viajeros una experiencia de cliente a medida.',
        fond: 'ardoise',
      },
      {
        titre: 'Serenidad total',
        texte:
          'Disfrute de una solución integral y de una tranquilidad total para la gestión y valorización de su patrimonio.',
        fond: 'nuit',
      },
    ],
    photoAlt: '',
  },
};
