import type { Lang } from '../i18n/config';

// Bandeau de consentement et Google Analytics 4 (2026-12-16, décision de Sasha : « bandeau + GA4 après
// accord »). GA4 de Martin (propriété déjà utilisée par l'ancien WordPress via la balise GT-5NTGD7CN).
// GA4 ne se charge qu'après « Accepter », et seulement sur le domaine de production (pas en local ni sur
// les aperçus vercel.app). Le choix est gardé 6 mois (localStorage « mb-consentement »), puis redemandé.
// Le visiteur peut changer d'avis à tout moment : lien « Gérer les cookies » du pied de page.
// Si l'on change d'outil, mettre aussi à jour la politique de confidentialité (content/legal.ts).

export const ga4 = {
  id: 'G-ZGMGWKGW3Y',
  hotes: ['maisonbleuecr.com'],
  cle: 'mb-consentement',
  dureeJours: 182,
};

export interface ContenuConsentement {
  aria: string;
  titre: string;
  texte: string;
  enSavoirPlus: string;
  accepter: string;
  refuser: string;
}

export const consentement: Record<Lang, ContenuConsentement> = {
  fr: {
    aria: 'Cookies',
    titre: 'Mesure d’audience',
    texte: 'Avec votre accord, nous utilisons Google Analytics pour savoir quelles pages vous intéressent. Sans accord, rien n’est mesuré.',
    enSavoirPlus: 'En savoir plus',
    accepter: 'Accepter',
    refuser: 'Refuser',
  },
  en: {
    aria: 'Cookies',
    titre: 'Site analytics',
    texte: 'With your consent, we use Google Analytics to see which pages interest you. Without it, nothing is measured.',
    enSavoirPlus: 'Learn more',
    accepter: 'Accept',
    refuser: 'Decline',
  },
  es: {
    aria: 'Cookies',
    titre: 'Medición de audiencia',
    texte: 'Con su consentimiento, usamos Google Analytics para saber qué páginas le interesan. Sin él, no se mide nada.',
    enSavoirPlus: 'Más información',
    accepter: 'Aceptar',
    refuser: 'Rechazar',
  },
};
