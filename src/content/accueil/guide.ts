import type { Lang } from '../../i18n/config';
import type { MorceauTitre } from './pourquoi';

// Bloc « Guide du propriétaire » (ebook) : textes repris du site en ligne (FR, /en/, /es/).
// Le bouton ouvre la popup ebook (composant PopupEbook, attribut data-ouvrir-ebook).

export interface ContenuGuide {
  surtitre: string;
  titre: MorceauTitre[];
  texte: string;
  puces: string[];
  bouton: string;
  /** Alt de l'image de l'ebook. Sur le site actuel l'alt est faux (« Maxime, Property Manager — … ») : corrigé ici. */
  imageAlt: string;
}

export const guide: Record<Lang, ContenuGuide> = {
  fr: {
    surtitre: 'Guide du propriétaire',
    // « Costa Rica » est en bleu ciel mais pas en italique sur le site actuel (span coloré, sans <i>).
    titre: [{ texte: 'Guide complet: louer son bien au ' }, { texte: 'Costa Rica', accent: true }],
    texte:
      'Vous possédez une propriété au Costa Rica et vous souhaitez la mettre en location saisonnière ? Téléchargez notre guide complet et évitez les erreurs les plus coûteuses.',
    puces: [
      'Les plateformes incontournables et comment les optimiser.',
      'Les équipements qui font la différence pour vos voyageurs.',
      'Comment maximiser vos revenus locatifs dès la première année.',
    ],
    bouton: 'Télécharger l’e-book !',
    imageAlt: 'L’e-book « Le Guide du Propriétaire au Costa Rica » de Maison Bleue posé au bord d’une piscine',
  },
  en: {
    surtitre: 'Owner’s guide',
    titre: [{ texte: 'Complete guide: renting out your property in ' }, { texte: 'Costa Rica', accent: true }],
    texte:
      'Do you own a property in Costa Rica and want to rent it out seasonally? Download our complete guide and avoid the most costly mistakes.',
    puces: [
      'Essential booking platforms and how to optimize your listings.',
      'The amenities that truly matter to your guests.',
      'How to maximize your rental income in your first year.',
    ],
    bouton: 'Download the e-book!',
    imageAlt: 'Maison Bleue’s e-book “The Owner’s Guide to Costa Rica” lying by a swimming pool',
  },
  es: {
    surtitre: 'Guía del propietario',
    titre: [{ texte: 'Guía completa: alquilar su propiedad en ' }, { texte: 'Costa Rica', accent: true }],
    texte:
      '¿Tiene una propiedad en Costa Rica y desea alquilarla en alquiler vacacional? Descargue nuestra guía completa y evite los errores más costosos.',
    puces: [
      'Las plataformas imprescindibles y cómo optimizarlas.',
      'Los equipamientos que marcan la diferencia para sus huéspedes.',
      'Cómo maximizar sus ingresos por alquiler desde el primer año.',
    ],
    bouton: 'Descargar el e-book !',
    imageAlt: 'El e-book «La Guía del Propietario en Costa Rica» de Maison Bleue junto a una piscina',
  },
};
