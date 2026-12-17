import type { APIRoute } from 'astro';

// Reconstruction quotidienne du site (2026-12-16, demande de Sasha). Les données Lodgify (photos, textes,
// noms, prix « à partir de », frais, « À savoir ») sont lues au build : sans nouveau build, une
// modification faite dans Lodgify n'apparaît pas. Le Studio, lui, déclenche déjà un build à chaque
// publication (webhook Sanity). Ici, une tâche planifiée Vercel (vercel.json → crons) appelle cette route
// chaque nuit, et la route déclenche le crochet de déploiement Vercel « Rebuild quotidien (Lodgify) ».
//
// Variables Vercel (Production) :
//   - CRON_SECRET : chaîne aléatoire ; Vercel l'envoie dans l'en-tête Authorization de la tâche planifiée.
//     Sans elle, la route refuse tout appel (personne ne peut lancer des builds à la chaîne).
//   - REBUILD_HOOK_URL : adresse du crochet de déploiement (Settings → Git → Deploy Hooks). Secret.
// Lancer à la main : Vercel → Settings → Cron Jobs → Run.
export const prerender = false;

const repondre = (statut: number, corps: Record<string, unknown>) =>
  new Response(JSON.stringify(corps), {
    status: statut,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

export const GET: APIRoute = async ({ request }) => {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return repondre(401, { erreur: 'Non autorisé' });
  }
  const crochet = process.env.REBUILD_HOOK_URL;
  if (!crochet) return repondre(500, { erreur: 'REBUILD_HOOK_URL manquante' });

  const reponse = await fetch(crochet, { method: 'POST' });
  if (!reponse.ok) return repondre(502, { erreur: `Crochet de déploiement : HTTP ${reponse.status}` });
  return repondre(200, { ok: true, declenche: new Date().toISOString() });
};
