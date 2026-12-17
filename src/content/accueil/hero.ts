import type { Lang } from '../../i18n/config';

// Hero de l'accueil : textes repris du site en ligne (FR, /en/, /es/).
// Le site actuel ajoute une espace avant le point final (« Costa Rica . ») : corrigé ici.

/**
 * Vidéo de fond, commune aux 3 langues : vidéo drone de Martin (18 s, reçue le 2026-12-09), compressée en
 * 1080p H.264 sans son (7 Mo). Pour la remplacer, déposer le nouveau fichier
 * dans public/media/ et changer `src` (et `poster`, image affichée avant la lecture et quand
 * l'utilisateur a demandé à réduire les animations).
 */
export const heroVideo = {
  src: '/media/hero-accueil.mp4',
  /** Version mobile (2026-12-12) : recadrée en portrait 608 × 1080, 2,7 Mo au lieu de 7 Mo. */
  srcMobile: '/media/hero-accueil-mobile.mp4',
  type: 'video/mp4',
  /** Ancienne image « poster » (plus utilisée depuis le 2026-12-16 : l'image d'attente responsive vient de
   *  src/assets/hero/, voir Hero.astro). Gardée pour les liens externes éventuels. */
  poster: '/media/hero-accueil-poster.jpg',
  /** Maison filmée : Casa Iscaja (plus de légende dans le hero depuis le 2026-12-11). */
};

export interface ContenuHero {
  /** Lignes du H1 (retour à la ligne forcé entre chaque ligne, comme sur le site actuel). */
  titre: string[];
  /** Phrase sous la vague (une seule depuis le 2026-12-09 : « L'exigence française… » répétait le titre). */
  phrase: string;
  /**
   * Deux boutons (RDV du 2026-12-07) : propriétaires → section « Nos services », vacanciers → page des
   * locations de vacances. Textes du 2026-12-07, à valider (Web/contenu/textes-a-valider.md).
   */
  boutons: { proprietaires: string; vacanciers: string };
}

export const hero: Record<Lang, ContenuHero> = {
  fr: {
    titre: ['L’artisan concierge', 'à la française'],
    phrase: 'Votre partenaire local pour la gestion clé en main de vos propriétés à Sámara, Costa Rica.',
    boutons: { proprietaires: 'Je suis propriétaire', vacanciers: 'Je cherche une location' },
  },
  en: {
    // « french » en minuscule sur le site en ligne : repris tel quel (à corriger en « French » ?).
    titre: ['The bespoke french', 'property manager'],
    phrase: 'Your local partner for turnkey property management in Sámara, Costa Rica.',
    boutons: { proprietaires: 'I own a property', vacanciers: 'I’m looking for a rental' },
  },
  es: {
    titre: ['El property manager', 'francés a medida'],
    phrase: 'Su socio local para la gestión llave en mano de sus propiedades en Sámara, Costa Rica.',
    boutons: { proprietaires: 'Soy propietario', vacanciers: 'Busco un alquiler' },
  },
};
