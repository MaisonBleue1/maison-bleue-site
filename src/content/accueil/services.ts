import type { Lang } from '../../i18n/config';

// Section « Nos services » (#services) de l'accueil. Textes repris du site en ligne (FR, /en/, /es/).
// Chaque service a une animation Lottie (public/lottie/), un titre et 4 points détaillés, révélés
// au survol sur desktop et en accordéon sur mobile (snippet WPCode 6340 du site actuel).

/** Titre avec un passage en italique bleu ciel (signature typographique du site). */
export interface TitreAccent {
  avant: string;
  accent: string;
  apres: string;
}

/** Un point de la liste : intitulé en gras, puis la suite (séparateur compris, ex. « : … »). */
export interface PointService {
  fort: string;
  suite: string;
}

export interface Service {
  /** Fichier Lottie dans public/lottie/ (même ordre que sur le site actuel). */
  lottie: string;
  titre: string;
  points: PointService[];
}

export interface ServicesContenu {
  surtitre: string;
  titre: TitreAccent;
  intro: string;
  /** Libellé du bouton qui ouvre le détail d'un service. */
  enSavoirPlus: string;
  services: Service[];
}

const lottie = ['note.json', 'home-4.json', 'Person-Arrives-1.json', 'Mop-2.json', 'Maintenance-3.json', 'reports-1.json'];

export const services: Record<Lang, ServicesContenu> = {
  fr: {
    surtitre: 'Nos services',
    titre: { avant: 'Une gestion ', accent: 'clef en main', apres: ' de votre propriété au Costa Rica.' },
    intro:
      'Une approche inspirée de l’hospitalité française pour valoriser votre bien et offrir à vos voyageurs une expérience sur-mesure.',
    enSavoirPlus: 'En savoir plus',
    services: [
      {
        lottie: lottie[0],
        titre: 'Votre projet',
        points: [
          { fort: 'Audit sur-mesure', suite: ' : Analyse précise de votre propriété et de son potentiel.' },
          { fort: 'Écoute active', suite: ' : Compréhension de vos attentes et objectifs de rentabilité.' },
          { fort: 'Gestion des contraintes', suite: ' : Solutions flexibles adaptées à vos besoins personnels.' },
          { fort: 'Estimation financière', suite: ' : Projection claire de vos revenus locatifs.' },
        ],
      },
      {
        lottie: lottie[1],
        titre: 'Commercialisation',
        points: [
          { fort: 'Annonces premium', suite: ' : Création optimisée et diffusion multi-plateformes (Airbnb, Booking...).' },
          { fort: 'Tarification dynamique', suite: ' : Ajustement quotidien des prix pour maximiser vos revenus.' },
          { fort: 'Sélection rigoureuse', suite: ' : Filtrage et validation du profil des voyageurs.' },
          { fort: 'Service client 7j/7', suite: ' : Communication ultra-réactive avant et après réservation.' },
        ],
      },
      {
        lottie: lottie[2],
        titre: 'Accueillir',
        points: [
          { fort: 'Check-in physique personnalisé', suite: " : L'humain avant tout." },
          { fort: 'Visite guidée', suite: ' : Présentation détaillée de la propriété et de ses équipements.' },
          { fort: 'Assistance voyageur totale', suite: ' : nous gérons les imprévus, pas vous.' },
          // « meilleurs » (sic) : coquille du site actuel, à corriger avec Martin (« meilleures »).
          { fort: "Livret d'accueil digital", suite: ' avec nos meilleurs adresses locales.' },
        ],
      },
      {
        lottie: lottie[3],
        titre: 'Nettoyage',
        points: [
          { fort: 'Ménage professionnel', suite: ' : Nettoyage rigoureux entre chaque séjour.' },
          { fort: 'Gestion complète du linge de maison', suite: ' : Fourniture, lavage et repassage.' },
          { fort: 'Kit de bienvenue', suite: " : Mise en place des produits d'accueil avant chaque arrivée." },
          { fort: 'Contrôle qualité', suite: ' systématique avant chaque nouvelle arrivée.' },
        ],
      },
      {
        lottie: lottie[4],
        titre: 'Entretien',
        points: [
          { fort: 'Entretien régulier', suite: ' : Petite maintenance préventive pour préserver votre bien.' },
          { fort: 'Espaces extérieurs', suite: ' : Entretien expert de votre jardin et de votre piscine.' },
          { fort: "Dépannage d'urgence", suite: ' : Intervention rapide et efficace sur place 24/7.' },
          { fort: 'Suivi des prestataires', suite: " : Coordination d'artisans locaux de confiance si besoin." },
        ],
      },
      {
        lottie: lottie[5],
        titre: 'Reporting',
        points: [
          { fort: 'Tableau de bord propriétaire', suite: ' : suivez vos revenus et votre calendrier 24h/24.' },
          { fort: 'Rapport mensuel de performance', suite: ' détaillé pour une visibilité sur votre rentabilité.' },
          { fort: 'Transparence totale des coûts', suite: " avec transmission des factures d'intervention." },
          { fort: 'Conseils continus', suite: ' : Accompagnement pour valoriser et aménager votre propriété.' },
        ],
      },
    ],
  },
  en: {
    surtitre: 'Our services',
    titre: { avant: 'Turnkey ', accent: 'management', apres: ' of your property in Costa Rica.' },
    intro:
      'An approach inspired by French hospitality to enhance your property and offer your guests a tailor-made experience.',
    enSavoirPlus: 'Learn more',
    services: [
      {
        lottie: lottie[0],
        titre: 'Your project',
        points: [
          { fort: 'Custom Property Assessment', suite: ' : A precise analysis of your property and its full potential.' },
          { fort: 'Attentive Consultation', suite: ' : Understanding your expectations and ROI (Return on Investment) objectives.' },
          { fort: 'Flexible Management', suite: ' : Adaptable solutions tailored to your personal needs.' },
          { fort: 'Financial Forecasting', suite: ' : Clear projections of your potential rental income.' },
        ],
      },
      {
        lottie: lottie[1],
        titre: 'Marketing',
        points: [
          { fort: 'Premium Listings', suite: ' : Optimized creation and multi-channel distribution (Airbnb, Booking...).' },
          { fort: 'Dynamic Pricing', suite: ' : Daily rate adjustments to maximize your rental income.' },
          { fort: 'Rigorous Guest Screening', suite: ' : Careful filtering and vetting of guest profiles.' },
          { fort: '7/7 Guest Support', suite: ' : Ultra-responsive communication before and after booking.' },
        ],
      },
      {
        lottie: lottie[2],
        titre: 'Welcoming',
        points: [
          { fort: 'Personalized in-person check-in', suite: ' : Putting people first.' },
          { fort: 'Guided tour', suite: ' : Detailed walkthrough of the property and its amenities.' },
          { fort: 'Complete guest support', suite: " : We handle the unexpected so you don't have to." },
          { fort: 'Digital guidebook', suite: ' featuring our top local recommendations.' },
        ],
      },
      {
        lottie: lottie[3],
        titre: 'Cleaning',
        points: [
          { fort: 'Professional housekeeping', suite: ' : Meticulous cleaning between guests.' },
          { fort: 'Full linen service', suite: ' : Providing, laundering, and ironing.' },
          { fort: 'Welcome kit', suite: ' : Setup of guest amenities before each arrival.' },
          { fort: 'Routine quality inspection', suite: ' before every new check-in.' },
        ],
      },
      {
        lottie: lottie[4],
        titre: 'Maintenance',
        points: [
          { fort: 'Routine maintenance', suite: ' : Minor preventative upkeep to preserve your property.' },
          { fort: 'Outdoor areas', suite: ' : Expert landscaping and pool maintenance.' },
          { fort: 'Emergency repairs', suite: ' : Prompt and efficient on-site response 7/7.' },
          { fort: 'Vendor management', suite: ' : Coordinating trusted local contractors as needed.' },
        ],
      },
      {
        lottie: lottie[5],
        titre: 'Reporting',
        points: [
          { fort: 'Owner dashboard', suite: ' : Track your earnings and calendar 24/7.' },
          { fort: 'Detailed monthly performance reporting', suite: ' : Clear visibility into your profitability.' },
          { fort: 'Complete cost transparency', suite: ' : All maintenance invoices provided.' },
          { fort: 'Ongoing guidance', suite: ' : Expert advice to optimize and furnish your property.' },
        ],
      },
    ],
  },
  es: {
    surtitre: 'Nuestros servicios',
    titre: { avant: 'Una gestión ', accent: 'integral', apres: ' de su propiedad en Costa Rica.' },
    intro:
      'Un enfoque inspirado en la hospitalidad francesa para valorizar su propiedad y ofrecer a sus huéspedes una experiencia a medida.',
    enSavoirPlus: 'Saber más',
    services: [
      {
        lottie: lottie[0],
        titre: 'Su proyecto',
        points: [
          { fort: 'Auditoría a medida', suite: ' : Análisis preciso de su propiedad y su potencial.' },
          { fort: 'Escucha activa', suite: ' : Comprensión de sus expectativas y objetivos de rentabilidad.' },
          { fort: 'Gestión de limitaciones', suite: ' : Soluciones flexibles adaptadas a sus necesidades personales.' },
          { fort: 'Estimación financiera', suite: ' : Proyección clara de sus ingresos por alquiler.' },
        ],
      },
      {
        lottie: lottie[1],
        titre: 'Comercialización',
        points: [
          { fort: 'Anuncios premium', suite: ' : Creación optimizada y difusión multiplataforma (Airbnb, Booking...).' },
          { fort: 'Precios dinámicos', suite: ' : Ajuste diario de tarifas para maximizar sus ingresos.' },
          { fort: 'Selección rigurosa', suite: ' : Filtrado y verificación del perfil de los huéspedes.' },
          { fort: 'Atención al huésped 7/7', suite: ' : Comunicación ultrarrápida antes y después de la reserva.' },
        ],
      },
      {
        lottie: lottie[2],
        titre: 'Recepción',
        points: [
          { fort: 'Check-in presencial personalizado', suite: ' : El factor humano es lo primero.' },
          { fort: 'Recorrido guiado', suite: ' : Presentación detallada de la propiedad y sus amenidades.' },
          {
            fort: 'Asistencia integral al huésped',
            suite: ' : Nosotros nos encargamos de los imprevistos para que usted no tenga que hacerlo.',
          },
          { fort: 'Guía de bienvenida digital', suite: ' con nuestras mejores recomendaciones locales.' },
        ],
      },
      {
        lottie: lottie[3],
        titre: 'Limpieza',
        points: [
          { fort: 'Limpieza profesional', suite: ' : Limpieza exhaustiva entre cada estancia.' },
          { fort: 'Gestión completa de blancos', suite: ' : Suministro, lavado y planchado.' },
          { fort: 'Kit de bienvenida', suite: ' : Montaje de amenidades antes de cada llegada.' },
          { fort: 'Inspección de calidad', suite: ' sistemática antes de cada nuevo check-in.' },
        ],
      },
      {
        lottie: lottie[4],
        titre: 'Mantenimiento',
        points: [
          { fort: 'Mantenimiento regular', suite: ' : Mantenimiento preventivo menor para preservar su propiedad.' },
          { fort: 'Áreas exteriores', suite: ' : Mantenimiento experto de jardinería y piscina.' },
          // « : » ajouté (absent sur le site actuel).
          { fort: 'Reparaciones de emergencia', suite: ' : Respuesta rápida y eficiente en la propiedad 7/7.' },
          {
            fort: 'Gestión de proveedores',
            suite: ' : Coordinación de contratistas locales de confianza cuando sea necesario.',
          },
        ],
      },
      {
        lottie: lottie[5],
        titre: 'Informes',
        points: [
          // « : » ajouté (absent sur le site actuel).
          { fort: 'Panel del propietario', suite: ' : Monitoree sus ingresos y calendario 24/7.' },
          {
            fort: 'Reporte mensual de desempeño',
            suite: ' : Información detallada para una visibilidad total de su rentabilidad.',
          },
          { fort: 'Transparencia total de costos', suite: ' con todas las facturas de mantenimiento.' },
          { fort: 'Asesoría continua', suite: ' : Acompañamiento experto para valorizar y acondicionar su propiedad.' },
        ],
      },
    ],
  },
};
