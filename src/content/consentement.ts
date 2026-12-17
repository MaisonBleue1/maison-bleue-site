// Google Analytics 4 de Martin (propriété déjà utilisée par l'ancien WordPress via la balise GT-5NTGD7CN).
// 2026-12-16, demande de Martin transmise par Sasha : plus de bandeau de consentement. GA4 se charge pour
// tous les visiteurs, seulement sur le domaine de production (pas en local ni sur les aperçus vercel.app).
// Le visiteur peut s'y opposer avec le bouton « Désactiver la mesure d'audience » du pied de page : son
// refus est gardé dans localStorage (« mb-consentement ») et GA4 n'est plus chargé.
// Le bandeau « Accepter / Refuser » (BandeauCookies.astro) reste dans l'historique git (commit 1945c3d).
// Si l'on change d'outil, mettre aussi à jour la politique de confidentialité (content/legal.ts).

export const ga4 = {
  id: 'G-ZGMGWKGW3Y',
  hotes: ['maisonbleuecr.com'],
  cle: 'mb-consentement',
};
