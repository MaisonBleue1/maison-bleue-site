import type { APIRoute } from 'astro';

// Disponibilités des logements Lodgify pour la recherche « Vos dates » (2026-12-11, demande de Sasha :
// plus aucune redirection vers le portail Lodgify, les résultats s'affichent sur notre page).
// GET /api/disponibilites/?arrivee=AAAA-MM-JJ&depart=AAAA-MM-JJ → { disponibles: [numéros Lodgify] }.
// Fonction Vercel : la clé Lodgify reste côté serveur ; le navigateur ne reçoit que les numéros des
// logements libres toutes les nuits du séjour (jamais les réservations). Réponse gardée 5 min en cache.
export const prerender = false;

const API = 'https://api.lodgify.com/v2/availability';
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const JOUR = 86_400_000;

interface Periode {
  start: string;
  end: string;
  available: number;
}
interface Calendrier {
  property_id: number;
  periods?: Periode[];
}

const repondre = (statut: number, corps: Record<string, unknown>, cache = false) =>
  new Response(JSON.stringify(corps), {
    status: statut,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': cache ? 'public, max-age=60, s-maxage=300' : 'no-store',
    },
  });

const date = (s: string) => (DATE.test(s) ? new Date(`${s}T00:00:00Z`) : null);
const iso = (d: Date) => d.toISOString().slice(0, 10);

export const GET: APIRoute = async ({ url }) => {
  const arrivee = date(url.searchParams.get('arrivee') ?? '');
  const depart = date(url.searchParams.get('depart') ?? '');
  if (!arrivee || !depart || Number.isNaN(+arrivee) || Number.isNaN(+depart)) return repondre(400, { erreur: 'dates invalides' });
  const nuits = Math.round((+depart - +arrivee) / JOUR);
  if (nuits < 1 || nuits > 365) return repondre(400, { erreur: 'séjour invalide' });

  const cle = import.meta.env.LODGIFY_API_KEY ?? process.env.LODGIFY_API_KEY;
  if (!cle) return repondre(503, { erreur: 'service indisponible' });

  // Nuits du séjour : de l'arrivée à la veille du départ (le jour du départ peut être celui d'une autre arrivée).
  const derniereNuit = iso(new Date(+depart - JOUR));
  let calendriers: Calendrier[];
  try {
    const r = await fetch(`${API}?start=${iso(arrivee)}&end=${derniereNuit}`, {
      headers: { 'X-ApiKey': cle, Accept: 'application/json' },
      signal: AbortSignal.timeout(10_000),
    });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    calendriers = (await r.json()) as Calendrier[];
  } catch (e) {
    console.error(`[disponibilites] Lodgify illisible : ${(e as Error).message}`);
    return repondre(502, { erreur: 'service indisponible' });
  }

  // Un logement est libre si l'un de ses types de chambre est libre chaque nuit du séjour.
  const debut = iso(arrivee);
  const libres = new Set<number>();
  for (const c of Array.isArray(calendriers) ? calendriers : []) {
    const periodes = (c.periods ?? []).filter((p) => p.end >= debut && p.start <= derniereNuit);
    if (periodes.length && periodes.every((p) => p.available > 0)) libres.add(c.property_id);
  }
  return repondre(200, { disponibles: [...libres] }, true);
};
