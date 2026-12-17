import type { Lang } from '../../i18n/config';

// Popups et boutons flottants de l'accueil.
//   estimation : carte « Estimez vos revenus » en bas à gauche (snippets WPCode 6115/6116). Les textes
//                EN et ES viennent du snippet (attributs data-en / data-es).
//   ebook      : popup du guide (modèle Elementor 3929, formulaire 1b78ac7).
//   whatsapp   : bouton rond flottant en bas à droite (Elementor floating buttons 4701).

export interface ContenuEstimation {
  surtitre: string;
  titre: string;
  texte: string;
  bouton: string;
  /** Cible du bouton : la section contact. */
  href: `#${string}`;
  fermer: string;
}

export interface ChampFormulaire {
  /** Valeur de l'attribut name envoyé à /api/contact. */
  name: 'nom' | 'prenom' | 'email' | 'telephone';
  libelle: string;
  type: 'text' | 'email' | 'tel';
  autocomplete: string;
  requis: boolean;
}

export interface FichierEbook {
  libelle: string;
  href: string;
  /** Langue du PDF (attribut hreflang). */
  langue: 'fr' | 'en';
}

export interface ContenuEbook {
  /** Deux lignes du titre : la seconde est en bleu ciel. */
  titre: [string, string];
  texte: string;
  champs: ChampFormulaire[];
  bouton: string;
  mention: string;
  fermer: string;
  /** Messages prévus (ajoutés : le site actuel n'en affiche pas de visibles, à valider). */
  erreurChamps: string;
  erreurEnvoi: string;
  /** Message de succès : il propose les PDF (pas de version espagnole de l'ebook). */
  succes: { titre: string; texte: string; fichiers: FichierEbook[] };
}

export interface ContenuWhatsapp {
  href: string;
  libelle: string;
}

const PDF_FR = '/media/ebook-maison-bleue-fr.pdf';
const PDF_EN = '/media/ebook-maison-bleue-en.pdf';

export const estimation: Record<Lang, ContenuEstimation> = {
  fr: {
    surtitre: 'Propriétaires',
    titre: 'Estimez vos revenus locatifs',
    texte: 'Confiez-nous votre bien et maximisez vos revenus sans effort.',
    bouton: 'Obtenir une estimation',
    href: '#contact',
    fermer: 'Fermer',
  },
  en: {
    surtitre: 'Property Owners',
    titre: 'Estimate your rental income',
    texte: 'Entrust us with your property and maximize your income effortlessly.',
    bouton: 'Get a free estimate',
    href: '#contact',
    fermer: 'Close',
  },
  es: {
    surtitre: 'Propietarios',
    titre: 'Estime sus ingresos de alquiler',
    texte: 'Confíenos su propiedad y maximice sus ingresos sin esfuerzo.',
    bouton: 'Obtener una estimación',
    href: '#contact',
    fermer: 'Cerrar',
  },
};

export const ebook: Record<Lang, ContenuEbook> = {
  fr: {
    titre: ['Votre guide gratuit', 'pour louer sereinement'],
    texte: 'Un guide complet pour optimiser la gestion de votre bien au Costa Rica.',
    champs: [
      { name: 'nom', libelle: 'Nom', type: 'text', autocomplete: 'family-name', requis: true },
      { name: 'prenom', libelle: 'Prénom', type: 'text', autocomplete: 'given-name', requis: true },
      { name: 'email', libelle: 'Email', type: 'email', autocomplete: 'email', requis: true },
      // « Télélphone » sur le site actuel : faute corrigée.
      { name: 'telephone', libelle: 'Téléphone', type: 'tel', autocomplete: 'tel', requis: false },
    ],
    bouton: 'Télécharger l’e-book',
    mention: 'Vos données sont confidentielles. Aucun spam.',
    fermer: 'Fermer',
    erreurChamps: 'Merci de renseigner votre nom, votre prénom et une adresse email valide.',
    erreurEnvoi: 'L’envoi n’a pas abouti. Réessayez dans un instant ou écrivez-nous sur WhatsApp.',
    succes: {
      titre: 'Merci !',
      texte: 'Votre guide est prêt. Choisissez votre version :',
      fichiers: [
        { libelle: 'Français (PDF)', href: PDF_FR, langue: 'fr' },
        { libelle: 'English (PDF)', href: PDF_EN, langue: 'en' },
      ],
    },
  },
  en: {
    titre: ['Your free guide', 'for stress-free renting'],
    texte: 'A comprehensive guide to optimizing your property management in Costa Rica.',
    champs: [
      { name: 'nom', libelle: 'Last name', type: 'text', autocomplete: 'family-name', requis: true },
      { name: 'prenom', libelle: 'First name', type: 'text', autocomplete: 'given-name', requis: true },
      { name: 'email', libelle: 'Email', type: 'email', autocomplete: 'email', requis: true },
      { name: 'telephone', libelle: 'Phone', type: 'tel', autocomplete: 'tel', requis: false },
    ],
    bouton: 'Download the e-book',
    // Resté en français sur /en/ : traduit.
    mention: 'Your data is confidential. No spam.',
    fermer: 'Close',
    erreurChamps: 'Please enter your last name, first name and a valid email address.',
    erreurEnvoi: 'Sending failed. Please try again in a moment or message us on WhatsApp.',
    succes: {
      titre: 'Thank you!',
      texte: 'Your guide is ready. Choose your version:',
      fichiers: [
        { libelle: 'English (PDF)', href: PDF_EN, langue: 'en' },
        { libelle: 'French (PDF)', href: PDF_FR, langue: 'fr' },
      ],
    },
  },
  es: {
    titre: ['Su guía gratuita', 'para alquilar con total tranquilidad'],
    // Resté en français sur /es/ : traduit.
    texte: 'Una guía completa para optimizar la gestión de su propiedad en Costa Rica.',
    champs: [
      { name: 'nom', libelle: 'Apellido', type: 'text', autocomplete: 'family-name', requis: true },
      { name: 'prenom', libelle: 'Nombre', type: 'text', autocomplete: 'given-name', requis: true },
      { name: 'email', libelle: 'Email', type: 'email', autocomplete: 'email', requis: true },
      { name: 'telephone', libelle: 'Teléfono', type: 'tel', autocomplete: 'tel', requis: false },
    ],
    // Resté en français sur /es/ : traduit.
    bouton: 'Descargar el e-book',
    mention: 'Sus datos son confidenciales. Sin spam.',
    fermer: 'Cerrar',
    erreurChamps: 'Indique su apellido, su nombre y una dirección de email válida.',
    erreurEnvoi: 'No se pudo enviar. Inténtelo de nuevo en un momento o escríbanos por WhatsApp.',
    succes: {
      titre: '¡Gracias!',
      texte: 'Su guía está lista. No existe versión en español: elija la versión que prefiera.',
      fichiers: [
        { libelle: 'Inglés (PDF)', href: PDF_EN, langue: 'en' },
        { libelle: 'Francés (PDF)', href: PDF_FR, langue: 'fr' },
      ],
    },
  },
};

const WHATSAPP = 'https://wa.me/50686115941';

export const whatsapp: Record<Lang, ContenuWhatsapp> = {
  fr: { href: WHATSAPP, libelle: 'Nous écrire sur WhatsApp' },
  en: { href: WHATSAPP, libelle: 'Message us on WhatsApp' },
  es: { href: WHATSAPP, libelle: 'Escríbanos por WhatsApp' },
};
