import type { Lang } from '../../i18n/config';

// Traductions faites sur le site des descriptions Lodgify saisies en anglais seulement (2026-12-07,
// choix de Sasha). Traduction fidèle du texte anglais de Lodgify, sans rien ajouter, mise en
// paragraphes. Clé : slug de la propriété (proprietes.ts).
// Utilisées seulement quand Lodgify renvoie le texte anglais pour cette langue (pas encore traduite) :
// dès que Martin saisit le français ou l'espagnol dans Lodgify, son texte s'affiche (proprietes.ts,
// descriptionDe). L'anglais vient toujours de Lodgify. 2026-12-12 : Cabina Ocean et Cabina Jungle
// retirées d'ici, traduites par Martin dans Lodgify.
// Textes à valider : Web/contenu/textes-a-valider.md.

export const traductionsDescriptions: Record<string, Partial<Record<Lang, string[]>>> = {
  'casa-suave-domaine': {
    fr: [
      'Un domaine avec vue sur la jungle et l’océan : tout ce qu’il vous faut. Idéal pour la méditation, la détente et le ressourcement, à 7 minutes seulement de la plage et du centre de Sámara.',
      'La piscine à débordement, le jacuzzi, le spa, les nombreuses terrasses et le salon vont vous séduire.',
      'Le domaine comprend le Loft VIP (4 personnes), la Cabina Jungle (2 personnes), la Cabina Ocean (4 personnes) et la chambre Lava (2 personnes).',
      'Salles de bain privatives avec douches vitrées haut de gamme, climatisation, eau chaude, douches extérieures privées, cuisine entièrement équipée, télévision, et bien plus encore.',
    ],
    es: [
      'Un dominio con vista a la selva y al océano: todo lo que necesita. Ideal para la meditación, el descanso y el bienestar personal, a solo 7 minutos de la playa y del centro de Sámara.',
      'La piscina infinita, el jacuzzi, el spa, sus numerosas terrazas y el salón le encantarán.',
      'El dominio ofrece el Loft VIP (4 personas), la Cabina Jungle (2 personas), la Cabina Ocean (4 personas) y la habitación Lava (2 personas).',
      'Baños privados con duchas de vidrio de lujo, aire acondicionado, agua caliente, duchas exteriores privadas, cocina totalmente equipada, televisión y mucho más.',
    ],
  },
  // Casa Oasis (2026-12-12) : texte anglais de Lodgify (saisi dans sa case française), traduit ici en
  // français et en espagnol. À retirer quand Martin aura rangé l'anglais et saisi ses traductions.
  'casa-oasis': {
    en: [
      'Casa Oasis is a large modern house built with beautiful natural materials, tucked in the jungle 5 minutes by car from Playa Carrillo. The nightly rate includes the main house for up to 4 guests: 2 air-conditioned bedrooms, a fully equipped kitchen, the private pool and wide terraces. Traveling with a bigger group? From the 5th guest, we open the annex with 2 more air-conditioned bedrooms, for up to 8 guests in total. 4 bathrooms, BBQ, Wi-Fi and parking for 3 cars.',
    ],
    fr: [
      'Casa Oasis est une grande maison moderne construite avec de beaux matériaux naturels, nichée dans la jungle à 5 minutes en voiture de Playa Carrillo.',
      'Le prix par nuit comprend la maison principale, jusqu’à 4 personnes : 2 chambres climatisées, une cuisine entièrement équipée, la piscine privée et de grandes terrasses.',
      'Vous voyagez à plus nombreux ? À partir du 5e voyageur, nous ouvrons l’annexe et ses 2 chambres climatisées supplémentaires, jusqu’à 8 personnes au total.',
      '4 salles de bain, barbecue, wifi et parking pour 3 voitures.',
    ],
    es: [
      'Casa Oasis es una gran casa moderna construida con hermosos materiales naturales, escondida en la selva a 5 minutos en carro de Playa Carrillo.',
      'La tarifa por noche incluye la casa principal para hasta 4 huéspedes: 2 habitaciones con aire acondicionado, cocina totalmente equipada, la piscina privada y amplias terrazas.',
      '¿Viaja con un grupo más grande? A partir del 5.º huésped, abrimos el anexo con 2 habitaciones más con aire acondicionado, para un total de hasta 8 huéspedes.',
      '4 baños, barbacoa, wifi y parqueo para 3 carros.',
    ],
  },
};
