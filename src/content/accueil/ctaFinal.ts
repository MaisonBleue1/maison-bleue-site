import type { Lang } from '../../i18n/config';
import type { MorceauTitre } from './pourquoi';

// Conclusion de l'accueil, sous la FAQ (demande de Sasha du 2026-12-09) : remplace le bouton seul
// « Nous contacter ». Textes écrits par nous : à faire valider par Martin (contenu/textes-a-valider.md).
// Langues parlées : anglais, espagnol, français (relevé dans Lodgify, « Host's languages »).

export interface CtaFinal {
  surtitre: string;
  titre: MorceauTitre[];
  texte: string;
  whatsapp: string;
  locations: string;
  /** Message pré-rempli de WhatsApp. */
  message: string;
}

export const ctaFinal: Record<Lang, CtaFinal> = {
  fr: {
    surtitre: 'Une autre question ?',
    titre: [{ texte: 'Parlons de ' }, { texte: 'votre projet', accent: true }],
    texte: 'Propriétaire ou voyageur, notre équipe à Sámara vous répond sur WhatsApp, en français, en anglais ou en espagnol.',
    whatsapp: 'Écrire sur WhatsApp',
    locations: 'Voir nos locations',
    message: 'Bonjour Maison Bleue, j’ai une question :',
  },
  en: {
    surtitre: 'Another question?',
    titre: [{ texte: 'Let’s talk about ' }, { texte: 'your project', accent: true }],
    texte: 'Owner or guest, our team in Sámara answers you on WhatsApp, in English, French or Spanish.',
    whatsapp: 'Message us on WhatsApp',
    locations: 'See our rentals',
    message: 'Hello Maison Bleue, I have a question:',
  },
  es: {
    surtitre: '¿Otra pregunta?',
    titre: [{ texte: 'Hablemos de ' }, { texte: 'su proyecto', accent: true }],
    texte: 'Propietario o viajero, nuestro equipo en Sámara le responde por WhatsApp, en español, francés o inglés.',
    whatsapp: 'Escríbanos por WhatsApp',
    locations: 'Ver nuestros alquileres',
    message: 'Hola Maison Bleue, tengo una pregunta:',
  },
};
