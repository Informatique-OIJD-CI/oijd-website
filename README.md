# oijd-website

Plateforme web de l'OIJD (Organisation Internationale de la Jeunesse Diplomatique), section Côte d'Ivoire.

| Dossier | Contenu | État |
|---|---|---|
| `front/` | Site public et espaces (React + Vite + Tailwind) | Page d'accueil terminée, autres pages à venir |
| `back/` | API REST (Java 21, Spring Boot, PostgreSQL) | Contenus publics, candidatures et connexion |

## Tout lancer avec Docker

Prérequis : Docker Desktop. Copier `back/.env.example` en `back/.env` et le remplir (base Supabase, `JWT_SECRET`…).

```bash
docker compose up --build                   # site + API, base Supabase
docker compose --profile local up --build   # site + API + PostgreSQL local
```

Avec la base locale, mettre `DB_URL=jdbc:postgresql://db:5432/oijd` (utilisateur et mot de passe `oijd`) dans `back/.env`.

| Service | Adresse |
|---|---|
| Site (nginx, relaie `/api` vers l'API) | http://localhost:8081 |
| API Java | http://localhost:8080/swagger-ui.html |
| PostgreSQL local (profil `local`) | localhost:5433 |

Les pièces jointes des candidatures sont gardées dans le volume `oijd-uploads`.

## Lancer le front

```bash
cd front
npm install
npm run dev
```

Le site s'ouvre sur http://localhost:5173.

## Lancer le back

```bash
cd back
docker compose --profile local up -d db   # base PostgreSQL locale (facultatif, sinon Supabase)
mvn spring-boot:run       # API sur http://localhost:8080
```

Documentation de l'API : http://localhost:8080/swagger-ui.html. Détails dans `back/README.md`.

par le DEPARTEMENT INFORMATIQUE DE L'ORGANISATION INTERNATIONNAL DE LA JEUNESSE DIPLOMATQIUE (OIJD)
