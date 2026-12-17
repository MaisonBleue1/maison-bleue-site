import type { Lang } from '../../i18n/config';
import type { MorceauTitre } from './pourquoi';

// Section « Prenons contact » (#contact) : textes repris du site en ligne (FR, /en/, /es/).
// Formulaire : interface seulement (règle 8 d'INTEGRATION.md), envoi vers /api/contact (Resend, plus tard).

export interface ChampContact {
  nom: 'nom' | 'prenom' | 'email' | 'telephone' | 'message';
  libelle: string;
  placeholder: string;
}

export interface ContenuContact {
  surtitre: string;
  titre: MorceauTitre[];
  texte: string;
  whatsapp: { libelle: string; valeur: string; href: string };
  instagram: { libelle: string; valeur: string; href: string };
  champs: ChampContact[];
  bouton: string;
  succes: string;
  erreur: string;
  /** Libellé du champ anti-spam caché (honeypot), lu seulement par les lecteurs d'écran s'il est atteint. */
  honeypot: string;
}

const whatsapp = { valeur: '+506 8611 5941', href: 'https://wa.me/50686115941' };
// Compte Instagram donné par Martin le 2026-12-11 (lien de partage nettoyé de son paramètre de suivi).
const instagram = { valeur: '@maisonbleue_propertymanagement', href: 'https://www.instagram.com/maisonbleue_propertymanagement/' };

export const contact: Record<Lang, ContenuContact> = {
  fr: {
    surtitre: 'Prenons contact',
    titre: [{ texte: 'Contactez-nous et ' }, { texte: 'estimez vos revenus', accent: true }],
    texte:
      'Envie de lancer votre projet sans attendre ? C’est la manière la plus agréable de commencer notre collaboration. Contactez-nous directement — nous répondons dans la journée.',
    whatsapp: { libelle: 'WhatsApp', ...whatsapp },
    instagram: { libelle: 'Instagram', ...instagram },
    champs: [
      { nom: 'nom', libelle: 'Nom', placeholder: 'Dupont' },
      { nom: 'prenom', libelle: 'Prénom', placeholder: 'Jean' },
      { nom: 'email', libelle: 'Email', placeholder: 'jean@exemple.fr' },
      { nom: 'telephone', libelle: 'Téléphone', placeholder: '+00...' },
      { nom: 'message', libelle: 'Contactez-nous', placeholder: 'Décrivez votre bien et vos attentes...' },
    ],
    bouton: 'Envoyer mon message',
    succes: 'Merci pour votre message, nous allons vous répondre sous 24h.',
    erreur: 'Votre message n’a pas pu être envoyé. Réessayez ou écrivez-nous sur WhatsApp.',
    honeypot: 'Laissez ce champ vide',
  },
  en: {
    surtitre: 'Get in touch',
    titre: [{ texte: 'Contact us and ' }, { texte: 'estimate your income', accent: true }],
    texte:
      'Want to launch your project without delay? It’s the easiest way to start our collaboration. Contact us directly, we reply within the day.',
    whatsapp: { libelle: 'WhatsApp', ...whatsapp },
    instagram: { libelle: 'Instagram', ...instagram },
    champs: [
      { nom: 'nom', libelle: 'Last name', placeholder: 'Anderson' },
      { nom: 'prenom', libelle: 'First name', placeholder: 'James' },
      { nom: 'email', libelle: 'Email', placeholder: 'james@example.com' },
      { nom: 'telephone', libelle: 'Phone', placeholder: '+00...' },
      { nom: 'message', libelle: 'Your message', placeholder: 'Describe your property and your expectations…' },
    ],
    bouton: 'Send my message',
    succes: 'Thank you for your message, we will get back to you within 24 hours.',
    erreur: 'Your message could not be sent. Please try again or message us on WhatsApp.',
    honeypot: 'Leave this field empty',
  },
  es: {
    surtitre: 'Ponte en contacto',
    titre: [{ texte: 'Contáctanos y ' }, { texte: 'estima tus ingresos', accent: true }],
    texte:
      '¿Quieres lanzar tu proyecto sin esperar? Es la forma más sencilla de empezar nuestra colaboración. Contáctanos directamente: respondemos en el día.',
    whatsapp: { libelle: 'WhatsApp', ...whatsapp },
    instagram: { libelle: 'Instagram', ...instagram },
    champs: [
      // Placeholders restés en français sur /es/ (Dupont, Jean, jean@exemple.fr) : adaptés.
      { nom: 'nom', libelle: 'Apellido', placeholder: 'Pérez' },
      { nom: 'prenom', libelle: 'Nombre', placeholder: 'Juan' },
      { nom: 'email', libelle: 'Email', placeholder: 'juan@ejemplo.com' },
      { nom: 'telephone', libelle: 'Teléfono', placeholder: '+00...' },
      { nom: 'message', libelle: 'Contáctanos', placeholder: 'Describe tu propiedad y tus expectativas…' },
    ],
    bouton: 'Enviar mi mensaje',
    succes: 'Gracias por tu mensaje, te responderemos en menos de 24 horas.',
    erreur: 'No se pudo enviar tu mensaje. Inténtalo de nuevo o escríbenos por WhatsApp.',
    honeypot: 'Deja este campo vacío',
  },
};
