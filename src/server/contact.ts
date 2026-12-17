// Formulaires du site → e-mail à Maison Bleue, par l'API de Resend (sans dépendance : un simple fetch).
// Trois formulaires postent ici : contact de l'accueil, contact des fiches (champs `propriete` / `sujet`)
// et guide du propriétaire (`formulaire=ebook`, téléphone facultatif, pas de message).
//
// Variables d'environnement (Vercel → Settings → Environment Variables, et site/.env en local) :
//   RESEND_API_KEY        clé du compte Resend de Martin (obligatoire en ligne)
//   CONTACT_DESTINATAIRE  qui reçoit les demandes (défaut : contact@maisonbleuecr.com)
//   CONTACT_EXPEDITEUR    expéditeur, sur un domaine vérifié dans Resend
//                         (défaut : « Site Maison Bleue <site@maisonbleuecr.com> »)
// Sans clé, en local seulement : l'e-mail est affiché dans le terminal au lieu d'être envoyé.
// En ligne sans clé : erreur 500, le visiteur voit le message d'erreur (rien n'est perdu en silence).

export type TypeFormulaire = 'contact' | 'propriete' | 'ebook';

export interface Demande {
  type: TypeFormulaire;
  langue: 'fr' | 'en' | 'es';
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  message: string;
  propriete: string;
  sujet: string;
  page: string;
}

const LIMITES = { court: 200, message: 5000 };
const EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/;

const texte = (donnees: FormData, cle: string, max = LIMITES.court) =>
  String(donnees.get(cle) ?? '')
    .replace(/\r\n?/g, '\n')
    .trim()
    .slice(0, max);

/** Lit et vérifie le formulaire. Renvoie la demande, ou la liste des champs invalides. */
export const lireDemande = (donnees: FormData, page: string): { demande: Demande } | { invalides: string[] } => {
  const langue = (['fr', 'en', 'es'] as const).find((l) => l === donnees.get('langue')) ?? 'fr';
  const propriete = texte(donnees, 'propriete');
  const sujet = texte(donnees, 'sujet');
  const type: TypeFormulaire = donnees.get('formulaire') === 'ebook' ? 'ebook' : propriete || sujet ? 'propriete' : 'contact';
  const demande: Demande = {
    type,
    langue,
    nom: texte(donnees, 'nom'),
    prenom: texte(donnees, 'prenom'),
    email: texte(donnees, 'email'),
    telephone: texte(donnees, 'telephone', 40),
    message: texte(donnees, 'message', LIMITES.message),
    propriete,
    sujet,
    page: page.slice(0, 300),
  };
  const invalides = [
    ...(!demande.nom ? ['nom'] : []),
    ...(!demande.prenom ? ['prenom'] : []),
    ...(!EMAIL.test(demande.email) ? ['email'] : []),
    ...(type !== 'ebook' && !demande.message ? ['message'] : []),
  ];
  return invalides.length ? { invalides } : { demande };
};

const echapper = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const LANGUES = { fr: 'français', en: 'anglais', es: 'espagnol' };

/** E-mail envoyé à Maison Bleue (en français). Répondre à l'e-mail répond au visiteur. */
export const composerEmail = (d: Demande) => {
  const qui = `${d.prenom} ${d.nom}`;
  const objet =
    d.type === 'ebook'
      ? `Guide du propriétaire téléchargé : ${qui}`
      : d.type === 'propriete'
        ? `${d.propriete ? `Demande pour ${d.propriete}` : d.sujet || 'Demande depuis une fiche'} : ${qui}`
        : `Nouveau message du site : ${qui}`;
  const intro =
    d.type === 'ebook'
      ? 'Une personne a téléchargé le guide du propriétaire depuis le site.'
      : d.type === 'propriete'
        ? 'Nouvelle demande envoyée depuis une page du site.'
        : 'Nouveau message envoyé depuis le formulaire de contact du site.';
  const lignes: [string, string][] = [
    ['Nom', qui],
    ['E-mail', d.email],
    ...(d.telephone ? ([['Téléphone', d.telephone]] as [string, string][]) : []),
    ...(d.propriete ? ([['Logement', d.propriete]] as [string, string][]) : []),
    ...(d.sujet && !d.propriete ? ([['Sujet', d.sujet]] as [string, string][]) : []),
    ['Langue du site', LANGUES[d.langue]],
    ...(d.page ? ([['Page', d.page]] as [string, string][]) : []),
  ];
  const html = `<!doctype html><html lang="fr"><body style="margin:0;padding:24px;background:#fffbf2;font-family:Arial,Helvetica,sans-serif;color:#012b46">
<table role="presentation" width="100%" style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:16px;border:1px solid #d6e0ec">
<tr><td style="padding:28px 28px 8px"><p style="margin:0 0 6px;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#557aac">Maison Bleue · site</p>
<h1 style="margin:0 0 12px;font-size:20px;line-height:1.3;color:#171f3a">${echapper(objet)}</h1>
<p style="margin:0 0 20px;font-size:14px;line-height:1.5">${intro}</p></td></tr>
<tr><td style="padding:0 28px"><table role="presentation" width="100%" style="font-size:14px;line-height:1.5;border-collapse:collapse">
${lignes.map(([cle, val]) => `<tr><td style="padding:6px 12px 6px 0;color:#557aac;white-space:nowrap;vertical-align:top">${cle}</td><td style="padding:6px 0">${cle === 'E-mail' ? `<a href="mailto:${echapper(val)}" style="color:#012b46">${echapper(val)}</a>` : echapper(val)}</td></tr>`).join('\n')}
</table></td></tr>
${d.message ? `<tr><td style="padding:16px 28px 0"><p style="margin:0 0 6px;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#557aac">Message</p><p style="margin:0;padding:16px;background:#fff9e6;border-radius:12px;font-size:14px;line-height:1.6;white-space:pre-wrap">${echapper(d.message)}</p></td></tr>` : ''}
<tr><td style="padding:20px 28px 28px"><p style="margin:0;font-size:12px;color:#949494">Répondez directement à cet e-mail pour écrire à ${echapper(d.prenom)}.</p></td></tr>
</table></body></html>`;
  const text = [intro, '', ...lignes.map(([c, v]) => `${c} : ${v}`), ...(d.message ? ['', 'Message :', d.message] : []), '', `Répondez à cet e-mail pour écrire à ${d.prenom}.`].join('\n');
  return { objet, html, text };
};

/** Envoie l'e-mail. Lève une erreur si Resend refuse ou si la clé manque en ligne. */
export const envoyer = async (d: Demande, env: Record<string, string | undefined>) => {
  const { objet, html, text } = composerEmail(d);
  const destinataire = env.CONTACT_DESTINATAIRE || 'contact@maisonbleuecr.com';
  const expediteur = env.CONTACT_EXPEDITEUR || 'Site Maison Bleue <site@maisonbleuecr.com>';
  const cle = env.RESEND_API_KEY;
  if (!cle) {
    if (env.VERCEL) throw new Error('RESEND_API_KEY manquante');
    console.info(`[contact] RESEND_API_KEY absente : e-mail non envoyé (local).\nÀ : ${destinataire}\nObjet : ${objet}\n\n${text}\n`);
    return;
  }
  const reponse = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${cle}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: expediteur, to: [destinataire], reply_to: `${d.prenom} ${d.nom} <${d.email}>`, subject: objet, html, text }),
    signal: AbortSignal.timeout(10000),
  });
  if (!reponse.ok) throw new Error(`Resend ${reponse.status} : ${(await reponse.text()).slice(0, 300)}`);
};
