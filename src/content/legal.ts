import type { Lang } from '../i18n/config';
import type { MorceauTitre } from './accueil/pourquoi';
import { route } from '../i18n/routes';

// Pages légales (2026-12-16) : mentions légales et politique de confidentialité, FR / EN / ES.
// Informations sur la société données par Martin via Sasha le 2026-12-16 (raison sociale, cédula
// jurídica, siège, directeur de la publication). Hébergeur : adresse lue sur vercel.com/legal.
// La politique décrit ce que le site fait vraiment (vérifié dans le code le 2026-12-16) :
//   - formulaires → e-mail par Resend (src/server/contact.ts) ;
//   - encadré de réservation et barre de recherche Lodgify (app.lodgify.com), paiement sur checkout.lodgify.com ;
//   - fonds de carte OpenStreetMap (CarteLocations) ;
//   - stockage navigateur : mb-langue, mb-estimation-fermee, mb-consentement (localStorage), cookie _ldgfy_c6y (devise USD) ;
//   - Google Analytics 4 (G-ZGMGWKGW3Y) pour tous, sans bandeau (demande de Martin, 2026-12-16), avec un
//     bouton d'opposition en pied de page (voir content/consentement.ts) ; aucune publicité.
// À mettre à jour si on ajoute un outil (statistiques, pixel, chat…). Durée de conservation (3 ans)
// et droit applicable : proposés par Webdiiv, à faire confirmer par Martin.

export type PageLegaleCle = 'mentionsLegales' | 'confidentialite';

export interface ContenuPageLegale {
  title: string;
  description: string;
  surtitre: string;
  titre: MorceauTitre[];
  miseAJour: string;
  /** Corps de la page en HTML (contenu écrit ici, pas saisi par un tiers). */
  corps: string;
}

const email = 'contact@maisonbleuecr.com';
const mail = `<a href="mailto:${email}">${email}</a>`;
const societe = '3-102-961832 Sociedad de Responsabilidad Limitada';
const cedula = '3-102-961832';
// Adresse officielle, laissée en espagnol dans les trois langues.
const adresse = 'Natural Center, segunda planta, Calle de Playa, Sámara, Nicoya, Guanacaste, Costa Rica';
const telephone = '+506 8611 5941';
const directeur = 'Martin Arquier';
const hebergeur = 'Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723';

const lien = (href: string, texte: string) => `<a href="${href}" target="_blank" rel="noopener">${texte}</a>`;
const liens = {
  vercel: 'https://vercel.com/legal/privacy-policy',
  resend: 'https://resend.com/legal/privacy-policy',
  lodgify: 'https://www.lodgify.com/privacy/',
  lodgifyCookies: 'https://www.lodgify.com/cookie-policy/',
  osm: 'https://osmfoundation.org/wiki/Privacy_Policy',
  google: 'https://policies.google.com/privacy',
  prodhab: 'https://www.prodhab.go.cr/',
  cnil: 'https://www.cnil.fr/',
};

export const pagesLegales: Record<PageLegaleCle, Record<Lang, ContenuPageLegale>> = {
  mentionsLegales: {
    fr: {
      title: 'Mentions légales | Maison Bleue',
      description: 'Éditeur, directeur de la publication et hébergeur du site de Maison Bleue Property Management, conciergerie à Sámara, Costa Rica.',
      surtitre: 'Informations légales',
      titre: [{ texte: 'Mentions ' }, { texte: 'légales', accent: true }],
      miseAJour: 'Dernière mise à jour : 16 décembre 2026',
      corps: `
<h2>Éditeur du site</h2>
<p>Le site maisonbleuecr.com est édité par <strong>${societe}</strong>, société à responsabilité limitée de droit costaricien, qui exerce sous le nom commercial Maison Bleue Property Management.</p>
<ul>
<li>Cédula jurídica (numéro d’immatriculation) : ${cedula}</li>
<li>Siège social : ${adresse}</li>
<li>Téléphone et WhatsApp : ${telephone}</li>
<li>E-mail : ${mail}</li>
</ul>
<h2>Directeur de la publication</h2>
<p>${directeur}</p>
<h2>Hébergement</h2>
<p>${hebergeur}, États-Unis.</p>
<h2>Réservations en ligne</h2>
<p>Les disponibilités, les prix et les paiements des locations de vacances passent par Lodgify, notre logiciel de réservation. Les prix affichés sur le site sont indicatifs : le montant final et les conditions de la réservation (paiement, annulation) sont ceux présentés sur la page de paiement, avant que vous validiez.</p>
<h2>Propriété intellectuelle</h2>
<p>Les textes, photos, logos et éléments graphiques de ce site appartiennent à Maison Bleue ou à leurs auteurs. Toute reproduction, même partielle, demande notre accord écrit préalable. Fonds de carte : © contributeurs OpenStreetMap.</p>
<h2>Liens vers d’autres sites</h2>
<p>Le site renvoie vers d’autres services, comme Lodgify, WhatsApp, Instagram ou OpenStreetMap. Nous ne sommes pas responsables de leur contenu ni de leur façon de traiter vos données.</p>
<h2>Données personnelles</h2>
<p>La façon dont nous traitons vos données est décrite dans notre <a href="${route('confidentialite', 'fr')}">politique de confidentialité</a>.</p>
<h2>Droit applicable</h2>
<p>Ce site et les présentes mentions sont soumis au droit du Costa Rica.</p>`,
    },
    en: {
      title: 'Legal notice | Maison Bleue',
      description: 'Publisher, publication director and host of the Maison Bleue Property Management website, a concierge company in Sámara, Costa Rica.',
      surtitre: 'Legal information',
      titre: [{ texte: 'Legal ' }, { texte: 'notice', accent: true }],
      miseAJour: 'Last updated: December 16, 2026',
      corps: `
<h2>Website publisher</h2>
<p>The website maisonbleuecr.com is published by <strong>${societe}</strong>, a limited liability company incorporated in Costa Rica, trading as Maison Bleue Property Management.</p>
<ul>
<li>Cédula jurídica (company registration number): ${cedula}</li>
<li>Registered office: ${adresse}</li>
<li>Phone and WhatsApp: ${telephone}</li>
<li>Email: ${mail}</li>
</ul>
<h2>Publication director</h2>
<p>${directeur}</p>
<h2>Hosting</h2>
<p>${hebergeur}, United States.</p>
<h2>Online bookings</h2>
<p>Availability, prices and payments for our vacation rentals are handled by Lodgify, our booking software. Prices shown on this website are indicative: the final amount and the booking terms (payment, cancellation) are the ones shown on the payment page before you confirm.</p>
<h2>Intellectual property</h2>
<p>The texts, photos, logos and graphics on this website belong to Maison Bleue or to their authors. Any reproduction, even partial, requires our prior written consent. Map data: © OpenStreetMap contributors.</p>
<h2>Links to other websites</h2>
<p>This website links to other services, such as Lodgify, WhatsApp, Instagram and OpenStreetMap. We are not responsible for their content or for how they handle your data.</p>
<h2>Personal data</h2>
<p>How we handle your data is explained in our <a href="${route('confidentialite', 'en')}">privacy policy</a>.</p>
<h2>Governing law</h2>
<p>This website and this notice are governed by the laws of Costa Rica.</p>`,
    },
    es: {
      title: 'Aviso legal | Maison Bleue',
      description: 'Editor, responsable de la publicación y proveedor de alojamiento del sitio web de Maison Bleue Property Management, conserjería en Sámara, Costa Rica.',
      surtitre: 'Información legal',
      titre: [{ texte: 'Aviso ' }, { texte: 'legal', accent: true }],
      miseAJour: 'Última actualización: 16 de diciembre de 2026',
      corps: `
<h2>Editor del sitio</h2>
<p>El sitio maisonbleuecr.com es editado por <strong>${societe}</strong>, sociedad de responsabilidad limitada costarricense, que opera bajo el nombre comercial Maison Bleue Property Management.</p>
<ul>
<li>Cédula jurídica: ${cedula}</li>
<li>Domicilio social: ${adresse}</li>
<li>Teléfono y WhatsApp: ${telephone}</li>
<li>Correo electrónico: ${mail}</li>
</ul>
<h2>Responsable de la publicación</h2>
<p>${directeur}</p>
<h2>Alojamiento web</h2>
<p>${hebergeur}, Estados Unidos.</p>
<h2>Reservas en línea</h2>
<p>La disponibilidad, los precios y los pagos de nuestros alquileres vacacionales se gestionan con Lodgify, nuestro programa de reservas. Los precios que muestra el sitio son orientativos: el importe final y las condiciones de la reserva (pago, cancelación) son los que aparecen en la página de pago antes de confirmar.</p>
<h2>Propiedad intelectual</h2>
<p>Los textos, fotos, logotipos y elementos gráficos de este sitio pertenecen a Maison Bleue o a sus autores. Cualquier reproducción, incluso parcial, requiere nuestra autorización previa por escrito. Datos del mapa: © colaboradores de OpenStreetMap.</p>
<h2>Enlaces a otros sitios</h2>
<p>Este sitio enlaza con otros servicios, como Lodgify, WhatsApp, Instagram u OpenStreetMap. No somos responsables de su contenido ni de la forma en que tratan sus datos.</p>
<h2>Datos personales</h2>
<p>La forma en que tratamos sus datos se explica en nuestra <a href="${route('confidentialite', 'es')}">política de privacidad</a>.</p>
<h2>Legislación aplicable</h2>
<p>Este sitio y el presente aviso se rigen por las leyes de Costa Rica.</p>`,
    },
  },

  confidentialite: {
    fr: {
      title: 'Politique de confidentialité | Maison Bleue',
      description: 'Quelles données le site de Maison Bleue recueille, pourquoi, combien de temps nous les gardons et comment exercer vos droits.',
      surtitre: 'Informations légales',
      titre: [{ texte: 'Politique de ' }, { texte: 'confidentialité', accent: true }],
      miseAJour: 'Dernière mise à jour : 16 décembre 2026',
      corps: `
<p>Cette page explique quelles données nous recueillons sur maisonbleuecr.com, pourquoi, et comment exercer vos droits. Le site n’affiche pas de publicité, mesure son audience avec Google Analytics (vous pouvez vous y opposer), et nous ne vendons aucune donnée.</p>
<h2>Responsable du traitement</h2>
<p>${societe} (Maison Bleue Property Management), ${adresse}. Contact : ${mail}.</p>
<h2>Les formulaires</h2>
<p>Quand vous nous écrivez depuis le formulaire de contact, depuis la page d’un logement ou pour recevoir le guide du propriétaire, nous recevons :</p>
<ul>
<li>vos nom et prénom ;</li>
<li>votre adresse e-mail ;</li>
<li>votre téléphone, si vous le donnez ;</li>
<li>votre message et la page d’où vous l’avez envoyé.</li>
</ul>
<p>Ces informations servent uniquement à vous répondre et à suivre notre échange. Elles nous parviennent par e-mail, envoyées par le service Resend (Plus Five Five, Inc., États-Unis, ${lien(liens.resend, 'politique de confidentialité')}). Si votre demande concerne un logement partenaire, nous pouvons la transmettre à son propriétaire pour qu’il vous réponde.</p>
<h2>Les réservations</h2>
<p>Pour réserver une location de vacances, vous passez par la page de paiement de Lodgify, notre logiciel de réservation. Les informations que vous y saisissez (identité, coordonnées, voyageurs, paiement) sont traitées par Lodgify et son prestataire de paiement, selon la ${lien(liens.lodgify, 'politique de confidentialité de Lodgify')}. Nous recevons les détails de votre réservation pour préparer votre séjour.</p>
<p>L’outil de réservation et la recherche de dates affichés sur nos pages sont fournis par Lodgify : ils se chargent depuis ses serveurs.</p>
<h2>L’hébergement du site</h2>
<p>Le site est hébergé par Vercel (États-Unis). Comme tout hébergeur, Vercel enregistre des données techniques à chaque visite (adresse IP, navigateur, page demandée, date) pour faire fonctionner le site et le protéger des abus (${lien(liens.vercel, 'politique de confidentialité de Vercel')}).</p>
<h2>La carte des locations</h2>
<p>La carte de nos locations utilise les fonds de carte d’OpenStreetMap. Pour les afficher, votre navigateur contacte les serveurs de la fondation OpenStreetMap, qui reçoivent votre adresse IP (${lien(liens.osm, 'politique de la fondation OpenStreetMap')}).</p>
<h2>La mesure d’audience</h2>
<p>Nous utilisons Google Analytics (Google Ireland Limited, avec Google LLC aux États-Unis) pour compter les visites et savoir quelles pages sont consultées. Google reçoit des informations sur votre navigation : pages vues, durée, provenance, type d’appareil et de navigateur, pays approximatif. Google Analytics ne conserve pas votre adresse IP. Ces statistiques nous servent uniquement à améliorer le site ; nous n’utilisons ni publicité ni ciblage (${lien(liens.google, 'règles de confidentialité de Google')}).</p>
<p>Vous pouvez vous y opposer à tout moment avec le bouton « Désactiver la mesure d’audience » en bas de chaque page : Google Analytics n’est alors plus chargé et ses cookies sont effacés. Le même bouton permet de la réactiver. Vous pouvez aussi bloquer ces cookies dans les réglages de votre navigateur.</p>
<h2 id="cookies">Cookies et stockage dans le navigateur</h2>
<p>Le site n’utilise aucun cookie publicitaire. Il enregistre dans votre navigateur :</p>
<ul>
<li><strong>_ga</strong> et <strong>_ga_ZGMGWKGW3Y</strong> (cookies Google Analytics, 13 mois)  : sauf si vous avez désactivé la mesure d’audience ; ils permettent de reconnaître une visite qui revient, sans vous identifier ;</li>
<li><strong>mb-consentement</strong> : votre opposition à la mesure d’audience, si vous l’avez désactivée ;</li>
<li><strong>mb-langue</strong> : la langue que vous avez choisie, pour ne plus vous rediriger ;</li>
<li><strong>mb-estimation-fermee</strong> : le fait que vous avez fermé la fenêtre d’estimation de l’accueil ;</li>
<li><strong>_ldgfy_c6y</strong> (cookie, 1 an) : la devise d’affichage de l’outil de réservation Lodgify, le dollar américain.</li>
</ul>
<p>En dehors des cookies Google Analytics, ces éléments servent seulement au fonctionnement du site et ne permettent pas de vous identifier. Vous pouvez les effacer à tout moment dans les réglages de votre navigateur. L’outil de réservation Lodgify peut déposer ses propres cookies, décrits dans sa ${lien(liens.lodgifyCookies, 'politique de cookies')}.</p>
<h2>Durée de conservation</h2>
<p>Les messages reçus par les formulaires sont conservés trois ans après notre dernier échange, puis supprimés. Les statistiques de Google Analytics sont conservées 14 mois au plus. Les données d’une réservation sont conservées le temps imposé par nos obligations comptables et fiscales.</p>
<h2>Données traitées hors du Costa Rica</h2>
<p>Certains de nos prestataires, dont Vercel, Resend et Google, sont établis aux États-Unis ou y transfèrent des données : vos données peuvent donc être traitées hors du Costa Rica.</p>
<h2>Vos droits</h2>
<p>Vous pouvez à tout moment nous demander d’accéder à vos données, de les corriger ou de les supprimer, ou vous opposer à leur utilisation. Écrivez-nous à ${mail}. Ces droits vous sont reconnus par la loi costaricienne n° 8968 sur la protection des données personnelles et, si vous résidez dans l’Union européenne, par le RGPD.</p>
<p>Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir l’agence costaricienne de protection des données (${lien(liens.prodhab, 'PRODHAB')}). Si vous résidez dans l’Union européenne, vous pouvez aussi vous adresser à l’autorité de votre pays, en France la ${lien(liens.cnil, 'CNIL')}.</p>
<h2>Modifications</h2>
<p>Nous pouvons mettre cette page à jour. La date indiquée en haut correspond à la dernière version.</p>`,
    },
    en: {
      title: 'Privacy policy | Maison Bleue',
      description: 'What data the Maison Bleue website collects, why, how long we keep it and how to exercise your rights.',
      surtitre: 'Legal information',
      titre: [{ texte: 'Privacy ' }, { texte: 'policy', accent: true }],
      miseAJour: 'Last updated: December 16, 2026',
      corps: `
<p>This page explains what data we collect on maisonbleuecr.com, why, and how to exercise your rights. The website shows no ads, measures its audience with Google Analytics (you can opt out), and we never sell any data.</p>
<h2>Data controller</h2>
<p>${societe} (Maison Bleue Property Management), ${adresse}. Contact: ${mail}.</p>
<h2>Forms</h2>
<p>When you write to us through the contact form, from a property page or to receive the owner’s guide, we receive:</p>
<ul>
<li>your first and last name;</li>
<li>your email address;</li>
<li>your phone number, if you give it;</li>
<li>your message and the page you sent it from.</li>
</ul>
<p>We use this information only to reply to you and follow up on our conversation. It reaches us by email, sent through the Resend service (Plus Five Five, Inc., United States, ${lien(liens.resend, 'privacy policy')}). If your request is about a partner property, we may forward it to the owner so they can reply.</p>
<h2>Bookings</h2>
<p>To book a vacation rental, you go through the payment page of Lodgify, our booking software. The information you enter there (identity, contact details, guests, payment) is processed by Lodgify and its payment provider, under the ${lien(liens.lodgify, 'Lodgify privacy policy')}. We receive your booking details to prepare your stay.</p>
<p>The booking box and date search shown on our pages are provided by Lodgify and load from its servers.</p>
<h2>Website hosting</h2>
<p>The website is hosted by Vercel (United States). Like any host, Vercel records technical data on each visit (IP address, browser, requested page, date) to run the website and protect it from abuse (${lien(liens.vercel, 'Vercel privacy policy')}).</p>
<h2>Rentals map</h2>
<p>Our rentals map uses OpenStreetMap map tiles. To display them, your browser contacts the OpenStreetMap Foundation’s servers, which receive your IP address (${lien(liens.osm, 'OpenStreetMap Foundation privacy policy')}).</p>
<h2>Site analytics</h2>
<p>We use Google Analytics (Google Ireland Limited, with Google LLC in the United States) to count visits and see which pages are viewed. Google receives information about your browsing: pages viewed, time spent, where you came from, device and browser type, approximate country. Google Analytics does not store your IP address. We use these statistics only to improve the website; we do no advertising or targeting (${lien(liens.google, 'Google privacy policy')}).</p>
<p>You can opt out at any time with the “Turn off site analytics” button at the bottom of every page: Google Analytics is then no longer loaded and its cookies are deleted. The same button turns it back on. You can also block these cookies in your browser settings.</p>
<h2 id="cookies">Cookies and browser storage</h2>
<p>The website uses no advertising cookies. It stores the following in your browser:</p>
<ul>
<li><strong>_ga</strong> and <strong>_ga_ZGMGWKGW3Y</strong> (Google Analytics cookies, 13 months): unless you turned off site analytics; they recognise a returning visit without identifying you;</li>
<li><strong>mb-consentement</strong>: your opt-out from site analytics, if you turned it off;</li>
<li><strong>mb-langue</strong>: the language you chose, so you are not redirected again;</li>
<li><strong>mb-estimation-fermee</strong>: the fact that you closed the estimate window on the home page;</li>
<li><strong>_ldgfy_c6y</strong> (cookie, 1 year): the display currency of the Lodgify booking box, US dollars.</li>
</ul>
<p>Apart from the Google Analytics cookies, these items are only needed for the website to work and cannot identify you. You can delete them at any time in your browser settings. The Lodgify booking box may set its own cookies, described in its ${lien(liens.lodgifyCookies, 'cookie policy')}.</p>
<h2>How long we keep data</h2>
<p>Messages received through the forms are kept for three years after our last exchange, then deleted. Google Analytics statistics are kept for 14 months at most. Booking data is kept for as long as our accounting and tax obligations require.</p>
<h2>Data processed outside Costa Rica</h2>
<p>Some of our providers, including Vercel, Resend and Google, are based in the United States or transfer data there, so your data may be processed outside Costa Rica.</p>
<h2>Your rights</h2>
<p>You can ask us at any time to access, correct or delete your data, or object to its use. Write to us at ${mail}. These rights are granted by Costa Rican Law No. 8968 on personal data protection and, if you live in the European Union, by the GDPR.</p>
<p>If you believe your rights have not been respected, you can contact the Costa Rican data protection agency (${lien(liens.prodhab, 'PRODHAB')}). If you live in the European Union, you can also contact your country’s authority.</p>
<h2>Changes</h2>
<p>We may update this page. The date at the top shows the latest version.</p>`,
    },
    es: {
      title: 'Política de privacidad | Maison Bleue',
      description: 'Qué datos recoge el sitio de Maison Bleue, para qué, cuánto tiempo los conservamos y cómo ejercer sus derechos.',
      surtitre: 'Información legal',
      titre: [{ texte: 'Política de ' }, { texte: 'privacidad', accent: true }],
      miseAJour: 'Última actualización: 16 de diciembre de 2026',
      corps: `
<p>Esta página explica qué datos recogemos en maisonbleuecr.com, para qué y cómo ejercer sus derechos. El sitio no muestra publicidad, mide su audiencia con Google Analytics (puede oponerse) y no vendemos ningún dato.</p>
<h2>Responsable del tratamiento</h2>
<p>${societe} (Maison Bleue Property Management), ${adresse}. Contacto: ${mail}.</p>
<h2>Formularios</h2>
<p>Cuando nos escribe desde el formulario de contacto, desde la página de una propiedad o para recibir la guía del propietario, recibimos:</p>
<ul>
<li>su nombre y apellido;</li>
<li>su correo electrónico;</li>
<li>su teléfono, si lo indica;</li>
<li>su mensaje y la página desde la que lo envió.</li>
</ul>
<p>Usamos esta información solo para responderle y dar seguimiento a nuestra conversación. Nos llega por correo electrónico, enviada a través del servicio Resend (Plus Five Five, Inc., Estados Unidos, ${lien(liens.resend, 'política de privacidad')}). Si su solicitud se refiere a una propiedad asociada, podemos transmitirla a su propietario para que le responda.</p>
<h2>Reservas</h2>
<p>Para reservar un alquiler vacacional, usted pasa por la página de pago de Lodgify, nuestro programa de reservas. Los datos que introduce allí (identidad, datos de contacto, huéspedes, pago) los trata Lodgify y su proveedor de pagos, según la ${lien(liens.lodgify, 'política de privacidad de Lodgify')}. Nosotros recibimos los detalles de su reserva para preparar su estancia.</p>
<p>El módulo de reserva y el buscador de fechas que aparecen en nuestras páginas los proporciona Lodgify y se cargan desde sus servidores.</p>
<h2>Alojamiento del sitio</h2>
<p>El sitio está alojado por Vercel (Estados Unidos). Como cualquier proveedor de alojamiento, Vercel registra datos técnicos en cada visita (dirección IP, navegador, página solicitada, fecha) para que el sitio funcione y protegerlo de abusos (${lien(liens.vercel, 'política de privacidad de Vercel')}).</p>
<h2>Mapa de alquileres</h2>
<p>El mapa de nuestros alquileres utiliza los mapas de OpenStreetMap. Para mostrarlos, su navegador se conecta a los servidores de la Fundación OpenStreetMap, que reciben su dirección IP (${lien(liens.osm, 'política de la Fundación OpenStreetMap')}).</p>
<h2>Medición de audiencia</h2>
<p>Usamos Google Analytics (Google Ireland Limited, con Google LLC en Estados Unidos) para contar las visitas y saber qué páginas se consultan. Google recibe información sobre su navegación: páginas vistas, duración, procedencia, tipo de dispositivo y de navegador, país aproximado. Google Analytics no conserva su dirección IP. Usamos estas estadísticas solo para mejorar el sitio; no hacemos publicidad ni segmentación (${lien(liens.google, 'política de privacidad de Google')}).</p>
<p>Puede oponerse en cualquier momento con el botón «Desactivar la medición de audiencia» al pie de cada página: Google Analytics deja entonces de cargarse y sus cookies se borran. El mismo botón permite reactivarla. También puede bloquear estas cookies desde la configuración de su navegador.</p>
<h2 id="cookies">Cookies y almacenamiento en el navegador</h2>
<p>El sitio no utiliza cookies publicitarias. Guarda en su navegador:</p>
<ul>
<li><strong>_ga</strong> y <strong>_ga_ZGMGWKGW3Y</strong> (cookies de Google Analytics, 13 meses): salvo si desactivó la medición de audiencia; permiten reconocer una visita que vuelve, sin identificarle;</li>
<li><strong>mb-consentement</strong>: su oposición a la medición de audiencia, si la desactivó;</li>
<li><strong>mb-langue</strong>: el idioma que eligió, para no volver a redirigirle;</li>
<li><strong>mb-estimation-fermee</strong>: el hecho de que cerró la ventana de estimación de la página de inicio;</li>
<li><strong>_ldgfy_c6y</strong> (cookie, 1 año): la moneda del módulo de reserva de Lodgify, el dólar estadounidense.</li>
</ul>
<p>Aparte de las cookies de Google Analytics, estos elementos solo sirven para que el sitio funcione y no permiten identificarle. Puede borrarlos en cualquier momento desde la configuración de su navegador. El módulo de reserva de Lodgify puede instalar sus propias cookies, descritas en su ${lien(liens.lodgifyCookies, 'política de cookies')}.</p>
<h2>Plazo de conservación</h2>
<p>Los mensajes recibidos por los formularios se conservan tres años después de nuestro último intercambio y luego se eliminan. Las estadísticas de Google Analytics se conservan 14 meses como máximo. Los datos de una reserva se conservan el tiempo que exigen nuestras obligaciones contables y fiscales.</p>
<h2>Datos tratados fuera de Costa Rica</h2>
<p>Algunos de nuestros proveedores, como Vercel, Resend y Google, están establecidos en Estados Unidos o transfieren datos allí, por lo que sus datos pueden tratarse fuera de Costa Rica.</p>
<h2>Sus derechos</h2>
<p>Puede pedirnos en cualquier momento acceder a sus datos, rectificarlos o suprimirlos, u oponerse a su uso. Escríbanos a ${mail}. Estos derechos le corresponden según la Ley n.º 8968 de Protección de la Persona frente al Tratamiento de sus Datos Personales y, si reside en la Unión Europea, según el RGPD.</p>
<p>Si considera que no se han respetado sus derechos, puede acudir a la Agencia de Protección de Datos de los Habitantes (${lien(liens.prodhab, 'PRODHAB')}). Si reside en la Unión Europea, también puede dirigirse a la autoridad de su país.</p>
<h2>Cambios</h2>
<p>Podemos actualizar esta página. La fecha indicada arriba corresponde a la última versión.</p>`,
    },
  },
};
