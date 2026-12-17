import type { Bloc, Span } from '../../content/blog';

// Portable Text (Sanity) → HTML, pour le corps des articles. Sans dépendance : les articles n'utilisent
// que titres, paragraphes, citations, listes, gras, italique et liens (Web/migration/blog/migrer.py).

const echapper = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const BALISES: Record<string, string> = { h2: 'h2', h3: 'h3', h4: 'h4', blockquote: 'blockquote', normal: 'p' };

const enfants = (b: Bloc) =>
  (b.children ?? [])
    .map((s: Span) => {
      let html = echapper(s.text).replace(/\n/g, '<br />');
      for (const m of s.marks ?? []) {
        if (m === 'strong') html = `<strong>${html}</strong>`;
        else if (m === 'em') html = `<em>${html}</em>`;
        else {
          const lien = b.markDefs?.find((d) => d._key === m);
          if (lien?.href) {
            const externe = /^https?:\/\//.test(lien.href);
            html = `<a href="${echapper(lien.href)}"${externe ? ' target="_blank" rel="noopener"' : ''}>${html}</a>`;
          }
        }
      }
      return html;
    })
    .join('');

const texteDe = (b: Bloc) => (b.children ?? []).map((c) => c.text).join('').trim();

/** Sommaire : titres H2 avec leur identifiant (dédoublonné), dans l'ordre. */
export const sommaire = (blocs: Bloc[] = []) => {
  const vus = new Map<string, number>();
  return blocs
    .filter((b) => b._type === 'block' && b.style === 'h2' && !b.listItem && texteDe(b))
    .map((b) => {
      const base = ancre(texteDe(b)) || 'section';
      const n = (vus.get(base) ?? 0) + 1;
      vus.set(base, n);
      return { cle: b._key, id: n > 1 ? `${base}-${n}` : base, texte: texteDe(b) };
    });
};

export const versHtml = (blocs: Bloc[] = []) => {
  const ids = new Map(sommaire(blocs).map((s) => [s.cle, s.id]));
  let html = '';
  let liste: string | null = null;
  for (const b of blocs) {
    if (b._type !== 'block') continue;
    const type = b.listItem ? (b.listItem === 'number' ? 'ol' : 'ul') : null;
    if (liste && liste !== type) {
      html += `</${liste}>`;
      liste = null;
    }
    if (type) {
      if (!liste) {
        html += `<${type}>`;
        liste = type;
      }
      html += `<li>${enfants(b)}</li>`;
      continue;
    }
    const balise = BALISES[b.style ?? 'normal'] ?? 'p';
    const id = ids.get(b._key);
    html += `<${balise}${id ? ` id="${id}"` : ''}>${enfants(b)}</${balise}>`;
  }
  if (liste) html += `</${liste}>`;
  return html;
};

/** Titres H2 du corps, pour le sommaire (identifiants stables tirés du texte). */
export const ancre = (texte: string) =>
  texte
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60);
