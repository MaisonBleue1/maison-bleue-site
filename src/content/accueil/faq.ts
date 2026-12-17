import type { Lang } from '../../i18n/config';
import type { MorceauTitre } from './pourquoi';

// FAQ de l'accueil : textes repris du site en ligne (FR, /en/, /es/). Sert aussi au JSON-LD FAQPage.
// Commission : le texte affiché dit « à partir de 15 % », mais l'ancienne meta description annonçait 20 %.
// À trancher par Martin.

export interface QuestionFaq {
  question: string;
  reponse: string;
}

export interface ContenuFaq {
  surtitre: string;
  titre: MorceauTitre[];
  questions: QuestionFaq[];
}

export const faq: Record<Lang, ContenuFaq> = {
  fr: {
    surtitre: 'Questions fréquentes',
    // Apostrophe droite comme sur le site actuel : l'apostrophe courbe, plus large en Editorial Old,
    // renvoie « pas » à la ligne en mobile.
    titre: [{ texte: "Et si nous n'avons pas " }, { texte: 'répondu à tout ?', accent: true }],
    questions: [
      {
        question: 'Comment fonctionne la prise en charge de mon bien ?',
        reponse:
          'Tout commence par un échange pour analyser vos besoins et attentes. Nous définissons ensemble la stratégie de gestion, puis nous prenons en charge l’intégralité des opérations : de la mise en ligne à l’accueil des voyageurs.',
      },
      {
        question: 'Quelles plateformes utilisez-vous pour diffuser mon annonce ?',
        reponse:
          'Nous diffusons votre bien sur Airbnb, Booking.com, Abritel et VRBO. Nous gérons la tarification dynamique quotidiennement pour maximiser vos revenus selon la saisonnalité.',
      },
      {
        question: 'Quel est votre taux de commission ?',
        reponse:
          'Nos services débutent à partir de 15 % de commission sur les revenus locatifs. Ce taux inclut l’ensemble de notre prestation clé en main. Contactez-nous pour un devis personnalisé selon votre bien.',
      },
      {
        question: 'Comment puis-je suivre les performances de mon bien ?',
        reponse:
          'Vous disposez d’un accès sécurisé à votre dashboard propriétaire, disponible 24h/24. Revenus, taux d’occupation, calendrier des réservations et rapport mensuel en temps réel.',
      },
      {
        question: 'Êtes-vous disponibles en cas d’urgence pendant les séjours ?',
        reponse:
          'Absolument. Nous assurons une disponibilité 24h/24 durant chaque séjour, avec une assistance réactive pour vos voyageurs et une gestion des urgences pour votre propriété.',
      },
    ],
  },
  en: {
    surtitre: 'Frequently asked questions',
    titre: [{ texte: 'What if we haven’t ' }, { texte: 'answered everything?', accent: true }],
    questions: [
      {
        question: 'How does the management of my property work?',
        reponse:
          'It all starts with a conversation to understand your needs and expectations. We then define the management strategy together, and take care of the entire process, from listing your property online to welcoming your guests.',
      },
      {
        question: 'Which platforms do you use to list my property?',
        reponse:
          'We list your property on Airbnb, Booking.com, Abritel, and VRBO. We manage dynamic pricing on a daily basis to maximize your revenue according to seasonality.',
      },
      {
        question: 'What is your commission rate?',
        // Traduction ajoutée : la réponse est restée en français sur /en/.
        reponse:
          'Our services start from 15% commission on rental income. This rate covers our entire turnkey service. Contact us for a personalized quote based on your property.',
      },
      {
        question: 'How can I track my property’s performance?',
        reponse:
          'You have access to a secure owner dashboard, available 24/7. Track your revenue, occupancy rate, booking calendar, and monthly reports in real time.',
      },
      {
        question: 'Are you available in case of emergency during stays?',
        reponse:
          'Absolutely. We provide 24/7 availability throughout each stay, with responsive guest support and full emergency management for your property.',
      },
    ],
  },
  es: {
    surtitre: 'Preguntas frecuentes',
    titre: [{ texte: '¿Y si no hemos ' }, { texte: 'respondido a todo?', accent: true }],
    questions: [
      {
        question: '¿Cómo funciona la gestión de mi propiedad?',
        reponse:
          'Todo comienza con un intercambio para analizar sus necesidades y expectativas. Definimos juntos la estrategia de gestión y luego nos encargamos de todas las operaciones: desde la publicación del anuncio hasta la recepción de los huéspedes.',
      },
      {
        question: '¿Qué plataformas utilizan para publicar mi anuncio?',
        reponse:
          'Publicamos su propiedad en Airbnb, Booking.com, Abritel y VRBO. Gestionamos la tarificación dinámica a diario para maximizar sus ingresos según la estacionalidad.',
      },
      {
        question: '¿Cuál es su tasa de comisión?',
        // Traduction ajoutée : la réponse est restée en français sur /es/.
        reponse:
          'Nuestros servicios comienzan a partir del 15 % de comisión sobre los ingresos por alquiler. Esta tarifa incluye todo nuestro servicio llave en mano. Contáctenos para un presupuesto personalizado según su propiedad.',
      },
      {
        question: '¿Cómo puedo seguir el rendimiento de mi propiedad?',
        reponse:
          'Dispone de acceso seguro a su panel de propietario, disponible las 24 horas. Ingresos, tasa de ocupación, calendario de reservas e informes mensuales en tiempo real.',
      },
      {
        question: '¿Están disponibles en caso de emergencia durante las estancias?',
        reponse:
          'Absolutamente. Garantizamos disponibilidad 24 horas durante cada estancia, con una asistencia reactiva para sus huéspedes y una gestión de emergencias para su propiedad.',
      },
    ],
  },
};
