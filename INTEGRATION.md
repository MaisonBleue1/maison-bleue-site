# Intégration pixel perfect de l'accueil : règles communes

> Lu par chaque intégrateur. **La référence visuelle est le site WordPress en ligne** (https://maisonbleuecr.com/, `/en/`, `/es/`). Il n'y a pas de maquette Figma : on reproduit à l'identique, au pixel près, en desktop (1440) et en mobile (390).

## Où regarder

| Quoi | Où |
|---|---|
| Relevé global (couleurs, typos, formes, ordre des sections) | `../releve/releve-design.md` |
| Captures du site actuel, écran par écran | `../releve/captures/accueil-fr-desktop/`, `…-mobile/` |
| Mesures détaillées d'une section (positions, styles calculés) + captures | `node ../releve/outils/inspecter.mjs <url> '<sélecteur>' <dossier> --largeur 1440 --nom <nom>` (refaire avec `--largeur 390`). Le dossier de sortie doit être **hors du projet** (ex. un dossier temporaire) |
| Textes des 3 langues | `../contenu/existant/accueil-fr.md`, `accueil-en.md`, `accueil-es.md`, et les pages en ligne `/en/`, `/es/` |
| Audit du WordPress (formulaires, snippets WPCode, popups) | `../etude/audit-wordpress.md` |
| Fichiers d'origine (images, Lottie, SVG) | `../assets/wordpress/`. Déjà copiés : `src/assets/accueil/`, `src/assets/ornements/`, `src/assets/logo-maison-bleue-blanc.png`, `public/lottie/`, `public/media/` |

Sélecteurs des sections sur le site actuel : en-tête `[data-elementor-type="header"]`, hero `[data-id="48e4c2e"]`, services `#services`, avis `[data-id="5071401"]`, dashboard `[data-id="ea7018f"]`, pourquoi `#pourquoi`, guide `[data-id="bd5c3d7"]`, histoire `#histoire`, contact `#contact`, FAQ `[data-id="1b1fa6c"]`, pied de page `[data-elementor-type="footer"]`, popup estimation `#mb-popup`, popup ebook : modèle Elementor 3929 (s'ouvre avec le bouton « Guide du propriétaire »), bouton WhatsApp : `.e-floating-buttons` ou équivalent.

## Ce qui est déjà en place (fichiers partagés : ne pas modifier)

- `src/styles/tokens.css` (généré depuis `../specs/tokens.json`), `fonts.css`, `global.css`
- `src/layouts/BaseLayout.astro`, `src/i18n/config.ts` (`Lang`, `localize()`, `ui`)
- `src/components/pages/Accueil.astro` : assemble les sections dans l'ordre
- `src/components/ui/Bouton.astro` (pilule : `variante` ciel | bleu | creme, `taille` m | s, `href` facultatif)
- `src/components/ui/Vague.astro` (ornement en vague, `largeur`, `couleur`)
- Classe globale `.accent` : mot en italique bleu ciel dans un titre (`<span class="accent">clef en main</span>`)

Besoin d'un changement dans un fichier partagé (nouveau token, nouvelle variante de bouton) ? **Ne le fais pas** : écris-le dans ton rapport. Si un token manque, utilise en attendant une variable locale au composant, avec un commentaire `/* TOKEN MANQUANT : … */`.

## Règles

1. **Un composant par section** dans `src/components/sections/<Nom>.astro` (le fichier existe déjà, vide). Sous-composants propres à une section : `src/components/sections/<nom>/…`.
2. **Les textes ne sont jamais écrits en dur** dans le composant : un fichier `src/content/accueil/<nom>.ts` par section, qui exporte un objet `Record<Lang, …>` typé (voir `src/content/accueil/seo.ts`). Ces fichiers seront remplacés par Sanity, donc structure-les comme des données : titre, mots en accent, paragraphes, listes, liens.
3. **Textes EN et ES** : reprends ceux du site en ligne. Une quinzaine de passages y sont restés en français (liste dans `../contenu/existant/README.md`). Traduis-les, et **liste chaque traduction ajoutée dans ton rapport** pour validation.
4. **Uniquement des tokens** : `var(--…)` pour les couleurs, tailles de police, interlignes, espacements, arrondis et durées. Exceptions tolérées : `0`, `1px`, `100%`, `auto`, `fr`, et des dimensions de mise en page propres à la section (largeur d'une colonne, hauteur d'une image) quand aucun token ne s'applique. Contrôle : `python3 ~/.claude/skills/webdiiv/scripts/check_raw_values.py src/components/sections/<Nom>.astro`.
5. **Images** : `<Image />` ou `<Picture />` de `astro:assets` depuis `src/assets/`, avec `alt` repris du site actuel (vide si décorative), `sizes` renseigné. Pas de nouvelle image inventée.
6. **JavaScript** : uniquement pour un vrai comportement (Lottie, popups, accordéon, menu mobile), en `<script>` Astro, en vanilla. `lottie-web` est installé (utiliser `lottie-web/build/player/lottie_light`, fichiers dans `public/lottie/`). Pas d'autre dépendance npm.
7. **Accessibilité** : HTML sémantique, un seul `h1` (celui du hero), `button` pour ce qui ouvre/ferme, `aria-expanded`, `aria-controls`, fermeture des popups avec Échap, focus visible, cibles de 44 px minimum, `prefers-reduced-motion` respecté.
8. **Formulaires** : l'interface seulement (champs, libellés, messages de succès et d'erreur prévus). `method="post"` et `action="/api/contact"` (la route sera branchée sur Resend plus tard). Ajoute un champ caché anti-spam `name="site_web"` (honeypot). Les données ne partent nulle part pour l'instant.
9. **Liens** : WhatsApp `https://wa.me/50686115941`, Instagram `https://www.instagram.com/maisonbleue.cr/` (vérifie sur le site), ancres `#services`, `#pourquoi`, `#histoire`, `#contact` (garder ces `id` sur les sections). Langues : `localize()` de `src/i18n/config.ts`.
10. **Pas de crédit « Made with ♥ by Arbo Studio »** dans le pied de page : c'est le crédit de l'ancien prestataire. Garde l'emplacement et écris `© 2026 Maison Bleue · Guanacaste, Costa Rica`, à signaler dans le rapport.
11. **Avis voyageurs** : reproduis les 3 avis tels quels, mais ajoute dans le fichier de contenu un champ `aVerifier: true` et un commentaire : leur authenticité doit être confirmée par Martin.

## Vérifier

- Serveur de dev **sur ton port** (donné dans ta mission) : `npx astro dev --port <port>` en arrière-plan. Arrête-le à la fin.
- **N'utilise pas le navigateur intégré** (il est partagé avec la session principale) : compare avec `inspecter.mjs` sur `http://localhost:<port>/` **et** sur `https://maisonbleuecr.com/`, avec le même sélecteur adapté, en 1440 et en 390. Regarde les captures côte à côte et corrige les écarts de position, de taille, d'interligne et de couleur.
- `npx astro check` sans erreur dans tes fichiers. **Ne lance pas `npm run build`** (les autres intégrateurs travaillent en même temps dans le même dossier).

## Rapport (court)

Fichiers créés · écarts restants avec le site actuel et pourquoi · traductions ajoutées (FR → EN/ES) · changements demandés dans les fichiers partagés · ce qui n'a pas pu être vérifié.
