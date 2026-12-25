# Backend OIJD (Java, Spring Boot)

Dossier réservé à l'API. Le front l'appelle via `front/src/lib/api.js` :

| Méthode | Route | Usage |
|---|---|---|
| GET | `/api/actualites` | Actualités de l'accueil |
| GET | `/api/appels` | Appels et opportunités |
| GET | `/api/departements` | Les 14 départements |
| GET | `/api/partenaires` | Partenaires |
| GET | `/api/sections` | Pays et lieux du globe |
| POST | `/api/candidatures` | Dépôt de candidature |
| GET | `/api/candidatures/{numero}?email=` | Suivi de dossier |
| POST | `/api/auth/login` | Connexion à l'espace membre |

En développement, le front redirige `/api` vers `http://localhost:8080`.
