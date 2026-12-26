# Front OIJD

Site public de l'OIJD, section Côte d'Ivoire : React 19, Vite 6, Tailwind CSS 4, React Router 7.

## Lancer

```bash
npm install
npm run dev     # développement sur http://localhost:5173
npm run build   # production dans dist/
```

## API

Le site lit ses contenus dans l'API Java :

| Environnement | Adresse de l'API | Où |
|---|---|---|
| Développement | `/api`, redirigé vers `http://localhost:8080` | `vite.config.js` |
| Production (Vercel) | `https://oijd-api.onrender.com/api` | `src/lib/api.js` (valeur par défaut) |

Partenaires, actualités, départements et lieux du globe passent par `useApi` (`src/hooks/useApi.js`) : le site affiche d'abord les données de `src/data/content.js`, puis celles de l'API dès qu'elle répond. Si l'API est lente à se réveiller (offre gratuite de Render) ou indisponible, la page reste complète.

Une variable `VITE_API_URL` (fichier `.env` ou réglages Vercel) remplace ces adresses.

`vercel.json` renvoie toutes les adresses du site vers `index.html`, pour que les pages comme `/appels` fonctionnent aussi quand on les recharge.

## Charte graphique

Définie dans `src/index.css` (`@theme`), couleurs tirées du logo :

| Jeton | Couleur | Usage |
|---|---|---|
| `flamme` | #FD6F00 | orange principal |
| `flamme-profonde` | #E05C00 | aplats orange avec grand texte blanc |
| `flamme-texte` | #C25400 | boutons et petits textes blancs sur orange |
| `feuille` | #008D00 | vert |
| `foret` | #0E2212 | fond sombre |
| `papier` | #F3F6EF | fond clair |

Typographies : **Inter Tight** (titres), **Inter** (texte), **Newsreader** italique (citations).

## Page d'accueil

Ordre des sections (`src/pages/Home.jsx`) :

1. **Hero** : ouverture au défilement. La photo part d'une carte au centre avec « Jeunesse diplomatique », s'agrandit en plein écran, puis l'en-tête apparaît. La barre de navigation reste cachée pendant l'ouverture.
2. **Partners** : logos des partenaires en dock (tuiles qui se soulèvent au survol).
3. **Missions** : quatre panneaux photo qui s'ouvrent au survol.
4. **President** : mot du Président et chiffres qui se comptent à l'apparition.
5. **ActionZone** : globe 3D interactif des pays où l'OIJD est présente.
6. **NewsStack** : actualités en pile de cartes au défilement.
7. **Departments** : défilement horizontal des départements.
8. **Membership** : les quatre étapes d'adhésion.
9. **Faq** : questions fréquentes.

## Barre de navigation

`src/components/Navbar.jsx` :

- verre dépoli ; se réduit au logo et à « Accueil » au défilement, se cache en descendant et revient en remontant ou à l'arrêt ;
- trait orange qui suit le lien survolé ou la section en cours ;
- menus déroulants « L'organisation » et « Actualités & activités » (contenu dans `navMenus`, `src/data/content.js`).

## Fichiers utiles

- `src/data/content.js` : tous les contenus en attendant l'API (liens, menus, partenaires, missions, chiffres, actualités, départements, étapes, FAQ).
- `src/lib/api.js` : client vers le backend Java.
- `src/hooks/` : `useScrollProgress` (avancement d'une section au défilement), `useCountUp` (compteurs), `useReducedMotion`.
- `public/images/` : emblème, photo d'accueil, photo du Président, `actualites/` (photos des actualités et des missions), `partenaires/` (logos).
- `public/favicon-*.png` : favicon tiré du logo (flamme et globe).

Toutes les animations respectent le réglage « réduire les animations » du système.

## À compléter

- Liste des pays où l'OIJD a une section, pour le globe (`lieux` dans `content.js`).
- Pages Appels, Candidature, Suivi, Connexion, Galerie (actuellement « bientôt disponible »).
- Branchement sur l'API Java (`back/`).
