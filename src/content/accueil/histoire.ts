import type { Lang } from '../../i18n/config';
import type { MorceauTitre } from './pourquoi';

// Section « Notre histoire » (#histoire) : textes repris du site en ligne (FR, /en/, /es/).
// Photos des cartes (fonds CSS sur le site actuel, repérés dans la feuille Elementor) :
//   Martin : IMG_2340-scaled.png (src/assets/accueil/).
// 2026-12-12 : Maxime retiré (photo, carte et signature) ; textes passés au singulier (Martin).

export interface Gestionnaire {
  nom: string;
  role: string;
  /** Clé de la photo, résolue dans le composant. */
  photo: 'martin';
  /** Vide : fond CSS sans alt sur le site actuel, et le nom est déjà écrit sur la carte. */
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
      'Maison Bleue est née d’une envie simple : proposer une gestion des propriétés plus humaine, plus fiable, plus soignée. Après plusieurs années dans l’hospitalité française, j’ai retenu l’essentiel : l’attention, la disponibilité et le respect des lieux.',
      'Au Costa Rica, j’ai voulu créer une conciergerie artisanale, locale, et engagée, où chaque maison est traitée comme si c’était la mienne, et chaque voyageur accueilli comme un invité.',
    ],
    citation:
      '« J’ai créé Maison Bleue avec une conviction : les voyageurs méritent la liberté d’un chez-soi et l’excellence d’un hôtel. C’est cette alliance qui guide chaque expérience Maison Bleue. »',
    signature: '— Martin, votre Property Manager',
    equipe: [
      { nom: 'Martin', role: 'Property Manager', photo: 'martin', photoAlt: '' },
    ],
  },
  en: {
    surtitre: 'Our story',
    titre: [{ texte: 'Your ' }, { texte: 'property', accent: true }, { texte: ' manager' }],
    paragraphes: [
      'Maison Bleue was born from a simple idea: to offer a more human, more reliable, and more attentive approach to property management. After several years in French hospitality, I kept what truly matters: care, availability, and respect for each place.',
      'In Costa Rica, I set out to create a local, hands-on, and committed concierge service, where every home is treated as if it were my own, and every guest is welcomed like a host.',
    ],
    citation:
      '“I created Maison Bleue with one conviction: travelers deserve the freedom of a home combined with the excellence of a hotel. This balance is what guides every Maison Bleue experience.”',
    signature: '— Martin, your Property Manager',
    equipe: [
      { nom: 'Martin', role: 'Property Manager', photo: 'martin', photoAlt: '' },
    ],
  },
  es: {
    surtitre: 'Nuestra historia',
    titre: [{ texte: 'Su gestor' }, { texte: 'de propiedades', accent: true, retour: true }],
    paragraphes: [
      'Maison Bleue nació de un deseo simple: ofrecer una gestión de propiedades más humana, más fiable y más cuidada. Tras varios años en la hospitalidad francesa, he retenido lo esencial: la atención, la disponibilidad y el respeto por los espacios.',
      'En Costa Rica, quise crear una conserjería artesanal, local y comprometida, donde cada casa se trata como si fuera mía y cada huésped es recibido como un invitado.',
    ],
    citation:
      '« Creé Maison Bleue con una convicción: los viajeros merecen la libertad de un hogar y la excelencia de un hotel. Es esta combinación la que guía cada experiencia Maison Bleue. »',
    signature: '— Martin, su Property Manager',
    equipe: [
      { nom: 'Martin', role: 'Property Manager', photo: 'martin', photoAlt: '' },
    ],
  },
};
