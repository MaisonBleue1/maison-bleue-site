import type { Lang } from '../../i18n/config';
import type { MorceauTitre } from './pourquoi';

// Section « Nos locations de vacances » de l'accueil (nouvelle, absente du site actuel), sous le hero. Les cartes viennent de misesEnAvant()
// (src/content/proprietes.ts, 3 maisons depuis le RDV du 2026-12-07). Textes du 2026-12-02 : à valider, voir textes-a-valider.md.

export interface ContenuProprietesAccueil {
  surtitre: string;
  titre: MorceauTitre[];
  texte: string;
  bouton: string;
}

export const proprietesAccueil: Record<Lang, ContenuProprietesAccueil> = {
  fr: {
    surtitre: 'Séjourner avec nous',
    titre: [{ texte: 'Nos locations de ' }, { texte: 'vacances', accent: true }],
    texte: 'Des maisons que nous connaissons de près, préparées et suivies par notre équipe sur place.',
    bouton: 'Voir toutes nos propriétés',
  },
  en: {
    surtitre: 'Stay with us',
    titre: [{ texte: 'Our vacation ' }, { texte: 'rentals', accent: true }],
    texte: 'Homes we know closely, prepared and looked after by our team on site.',
    bouton: 'View all our properties',
  },
  es: {
    surtitre: 'Alójese con nosotros',
    titre: [{ texte: 'Nuestros alquileres ' }, { texte: 'vacacionales', accent: true }],
    texte: 'Casas que conocemos de cerca, preparadas y atendidas por nuestro equipo en el lugar.',
    bouton: 'Ver todas nuestras propiedades',
  },
};
