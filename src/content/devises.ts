import type { Lang } from '../i18n/config';
import type { Devise, Montants } from './lodgify';

// Mise en forme des prix dans les deux devises du site (voir lodgify.ts, Devise). Le HTML contient les deux
// versions ; le composant ui/Montant.astro et le CSS global (html[data-devise]) n'en montrent qu'une.

/** Un texte par devise (montant formaté, ou phrase qui contient un montant). */
export type TexteParDevise = Record<Devise, string>;

const locale: Record<Lang, string> = { fr: 'fr-FR', en: 'en-US', es: 'es-ES' };

/** « 1 000 $ », « $1,000 », « 920 € », « €920 »… selon la langue. */
export const formaterMontant = (n: number, devise: Devise, lang: Lang) =>
  new Intl.NumberFormat(locale[lang], { style: 'currency', currency: devise, currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 }).format(n);

export const formaterMontants = (m: Montants, lang: Lang): TexteParDevise => ({
  USD: formaterMontant(m.USD, 'USD', lang),
  EUR: formaterMontant(m.EUR, 'EUR', lang),
});
