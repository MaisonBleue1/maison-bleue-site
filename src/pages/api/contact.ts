import type { APIRoute } from 'astro';
import { envoyer, lireDemande } from '../../server/contact';

// Seule route dynamique du site (fonction Vercel). Reçoit les 3 formulaires (accueil, fiches, guide).
// Réponse JSON pour l'envoi en JavaScript (Accept: application/json) ; sans JavaScript, POST classique :
// retour à la page d'origine sur #envoi-ok ou #envoi-erreur (bandeau affiché par BaseLayout, sans script). Logique et e-mail : src/server/contact.ts.
export const prerender = false;

const repondre = (request: Request, statut: number, corps: Record<string, unknown>) => {
  if ((request.headers.get('accept') ?? '').includes('application/json')) {
    return new Response(JSON.stringify(corps), { status: statut, headers: { 'Content-Type': 'application/json' } });
  }
  const retour = new URL(request.headers.get('referer') || '/', request.url);
  if (retour.host !== new URL(request.url).host) retour.href = new URL('/', request.url).href;
  retour.hash = statut < 400 ? 'envoi-ok' : 'envoi-erreur';
  return Response.redirect(retour.href, 303);
};

export const POST: APIRoute = async ({ request }) => {
  let donnees: FormData;
  try {
    donnees = await request.formData();
  } catch {
    return repondre(request, 400, { ok: false, erreur: 'formulaire illisible' });
  }
  // Champ piège (invisible pour un humain) rempli : un robot. On répond « ok » sans rien envoyer.
  if (String(donnees.get('site_web') ?? '').trim()) return repondre(request, 200, { ok: true });

  const lecture = lireDemande(donnees, request.headers.get('referer') ?? '');
  if ('invalides' in lecture) return repondre(request, 400, { ok: false, invalides: lecture.invalides });

  try {
    await envoyer(lecture.demande, { ...process.env, ...import.meta.env });
    return repondre(request, 200, { ok: true });
  } catch (e) {
    console.error('[contact] envoi impossible', e);
    return repondre(request, 500, { ok: false, erreur: 'envoi impossible' });
  }
};

export const ALL: APIRoute = () => new Response('Méthode non autorisée', { status: 405, headers: { Allow: 'POST' } });
