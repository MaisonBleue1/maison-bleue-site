// Aperçu du site construit (npm run build), sans dépendance : `astro preview` n'existe pas avec
// l'adaptateur Vercel. Sert .vercel/output/static ; la route /api/contact/ n'y tourne pas (npm run dev).
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const racine = fileURLToPath(new URL('../.vercel/output/static/', import.meta.url));
const port = Number(process.env.PORT ?? process.argv[2] ?? 4321);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.pdf': 'application/pdf', '.xml': 'application/xml', '.txt': 'text/plain', '.ico': 'image/x-icon' };

createServer(async (req, res) => {
  const chemin = decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname);
  let fichier = normalize(join(racine, chemin));
  if (!fichier.startsWith(racine)) return res.writeHead(403).end();
  try {
    if ((await stat(fichier)).isDirectory()) {
      if (!chemin.endsWith('/')) return res.writeHead(301, { Location: `${chemin}/` }).end();
      fichier = join(fichier, 'index.html');
    }
    const corps = await readFile(fichier);
    res.writeHead(200, { 'Content-Type': types[extname(fichier)] ?? 'application/octet-stream' }).end(corps);
  } catch {
    const page404 = await readFile(join(racine, '404.html')).catch(() => null);
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' }).end(page404 ?? 'Introuvable');
  }
}).listen(port, () => console.log(`Aperçu : http://localhost:${port}/`));
