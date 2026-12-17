import type { APIRoute } from 'astro';

// Prix d'un séjour précis pour le bloc « Votre séjour » des fiches (2026-12-14, demande de Sasha : ne
// pas retaper les dates et les voyageurs déjà choisis dans « Vos dates »).
// GET /api/devis/?logement=ID&arrivee=AAAA-MM-JJ&depart=AAAA-MM-JJ&voyageurs=N
//   → { disponible: true, totalUsd } ou { disponible: false }.
// Fonction Vercel : la clé Lodgify reste côté serveur. Lodgify (/v2/quote) renvoie le total en USD, devise
// du compte, frais de ménage compris : le même montant que la page de paiement (vérifié le 2026-12-14,
// Solara du 12 au 16 avril 2027 pour 2 : 407,08 $). Séjour occupé ou groupe trop grand : Lodgify répond
// 400, on renvoie « non disponible ». Réponse gardée 5 min en cache.
export const prerender = false;

const API = 'https://api.lodgify.com/v2';
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const JOUR = 86_400_000;

const repondre = (statut: number, corps: Record<string, unknown>, cache = false) =>
  new Response(JSON.stringify(corps), {
    status: statut,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': cache ? 'public, max-age=60, s-maxage=300' : 'no-store',
    },
  });

export const GET: APIRoute = async ({ url }) => {
  const p = url.searchParams;
  const logement = Number(p.get('logement'));
  const arrivee = p.get('arrivee') ?? '';
  const depart = p.get('depart') ?? '';
  const voyageurs = Number(p.get('voyageurs') ?? '1');
  if (!Number.isInteger(logement) || logement <= 0) return repondre(400, { erreur: 'logement invalide' });
  if (!DATE.test(arrivee) || !DATE.test(depart)) return repondre(400, { erreur: 'dates invalides' });
  const nuits = Math.round((Date.parse(`${depart}T00:00:00Z`) - Date.parse(`${arrivee}T00:00:00Z`)) / JOUR);
  if (!(nuits >= 1 && nuits <= 365)) return repondre(400, { erreur: 'séjour invalide' });
  if (!Number.isInteger(voyageurs) || voyageurs < 1 || voyageurs > 50) return repondre(400, { erreur: 'voyageurs invalides' });

  const cle = import.meta.env.LODGIFY_API_KEY ?? process.env.LODGIFY_API_KEY;
  if (!cle) return repondre(503, { erreur: 'service indisponible' });
  const appel = (chemin: string) =>
    fetch(`${API}${chemin}`, { headers: { 'X-ApiKey': cle, Accept: 'application/json' }, signal: AbortSignal.timeout(10_000) });

  try {
    const pieces = await appel(`/properties/${logement}/rooms`);
    if (!pieces.ok) throw new Error(`pièces HTTP ${pieces.status}`);
    const piece = ((await pieces.json()) as { id?: number }[])[0]?.id;
    if (!piece) return repondre(404, { erreur: 'logement inconnu' });

    const devis = await appel(
      `/quote/${logement}?arrival=${arrivee}&departure=${depart}&roomTypes[0].Id=${piece}&roomTypes[0].People=${voyageurs}&includeExtras=false`,
    );
    // 400 : période occupée ou fermée, séjour trop court ou trop long, groupe trop grand.
    if (devis.status === 400) return repondre(200, { disponible: false }, true);
    if (!devis.ok) throw new Error(`devis HTTP ${devis.status}`);
    const total = ((await devis.json()) as { total_including_vat?: number }[])[0]?.total_including_vat;
    if (typeof total !== 'number' || total <= 0) return repondre(200, { disponible: false }, true);
    return repondre(200, { disponible: true, totalUsd: Math.round(total * 100) / 100 }, true);
  } catch (e) {
    console.error(`[devis] Lodgify illisible : ${(e as Error).message}`);
    return repondre(502, { erreur: 'service indisponible' });
  }
};
