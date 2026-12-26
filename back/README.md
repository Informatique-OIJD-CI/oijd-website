# Backend OIJD

API REST de la plateforme OIJD (section Côte d'Ivoire) : **Java 21, Spring Boot 3.5, Maven, PostgreSQL**.

## Lancer en local

1. **Base de données** : Supabase (valeurs de `.env.example`), ou PostgreSQL en local avec Docker, depuis la racine du projet :
   ```bash
   docker compose --profile local up -d db
   ```
   puis, dans `back/.env` : `DB_URL=jdbc:postgresql://localhost:5433/oijd`, utilisateur et mot de passe `oijd`.
2. **API** : ouvre le dossier `back/` dans IntelliJ et lance `OijdApiApplication`, ou en ligne de commande :
   ```bash
   mvn spring-boot:run
   ```
3. Au démarrage, **Flyway** crée les tables (`db/migration/V1__schema.sql`) et insère les contenus du site (`V2__donnees_initiales.sql`).

L'API répond sur http://localhost:8080 ; la documentation interactive est sur **http://localhost:8080/swagger-ui.html**.

Le front (`npm run dev`) redirige déjà `/api` vers le port 8080.

## Variables d'environnement

Voir `.env.example`. Les valeurs par défaut suffisent en local ; en production, il faut au minimum :

| Variable | Rôle |
|---|---|
| `DB_URL`, `DB_USER`, `DB_PASSWORD` | connexion PostgreSQL |
| `JWT_SECRET` | clé de signature des jetons, **32 caractères minimum**, à garder secrète |
| `CORS_ORIGINES` | adresse(s) du front, séparées par des virgules |
| `ADMIN_EMAIL`, `ADMIN_MOT_DE_PASSE` | premier compte administrateur, créé au démarrage s'il n'existe pas (mot de passe : 12 caractères minimum) |
| `STOCKAGE_MEDIAS`, `STOCKAGE_PIECES` | où ranger les images et les pièces des candidatures : `local`, `supabase`, `cloudflare` ou `cloudinary` (images seulement) (voir « Stockage des fichiers ») |
| `DB_POOL_MAX` | connexions ouvertes au plus vers la base (5 par défaut ; le pooler Supabase en accepte 15 en tout) |
| `STOCKAGE_DOSSIER` | dossier du stockage `local` (`./uploads` par défaut) |
| `FRONT_URL` | adresse du site, pour les liens d'activation (`https://oijd-website.vercel.app` par défaut) |

## Routes

### Public

| Méthode | Route | Usage |
|---|---|---|
| GET | `/api/actualites` | actualités publiées, les plus récentes d'abord |
| GET | `/api/actualites/{id}` | détail d'une actualité |
| GET | `/api/appels?statut=OUVERT` | appels et opportunités (filtre facultatif) |
| GET | `/api/appels/{id}` | détail d'un appel |
| GET | `/api/departements` | les 14 départements, dans l'ordre |
| GET | `/api/departements/{slug}` | un département (description, responsable, missions), par exemple `communication` |
| GET | `/api/bureau` | bureau exécutif : présidence, vice-présidence, direction |
| GET | `/api/partenaires` | partenaires (logos) |
| GET | `/api/sections` | lieux du globe (même forme que `lieux` dans le front) |
| POST | `/api/candidatures` | dépôt de candidature (multipart, voir ci-dessous) |
| GET | `/api/candidatures/{numero}?email=` | suivi de dossier |
| POST | `/api/auth/login` | connexion, renvoie un jeton JWT |

### Comptes et espace membre

| Méthode | Route | Accès | Usage |
|---|---|---|---|
| POST | `/api/auth/activation` | public | le nouveau membre choisit son mot de passe (`{ jeton, motDePasse }`) |
| GET | `/api/auth/me` | connecté | profil du compte connecté |
| GET / PUT | `/api/membre/profil` | connecté | lire ou modifier nom, prénoms, téléphone |
| PUT | `/api/membre/mot-de-passe` | connecté | changer son mot de passe (`{ ancien, nouveau }`) |

### Administration (rôle ADMIN)

| Méthode | Route | Usage |
|---|---|---|
| GET | `/api/admin/candidatures?statut=&appel=` | liste paginée des candidatures, filtrable par statut et par recrutement |
| PATCH | `/api/admin/candidatures/{id}/statut` | changer le statut ; `PAYEE` crée le compte membre et renvoie son lien d'activation |
| GET | `/api/admin/candidatures/{id}/pieces/{cv\|lettre\|piece-identite}` | télécharger une pièce |
| GET, POST, PUT `/{id}`, DELETE `/{id}` | `/api/admin/actualites` | actualités (y compris non publiées) |
| GET, POST, PUT `/{id}`, DELETE `/{id}` | `/api/admin/appels` | appels et opportunités |
| GET, POST, PUT `/{id}`, DELETE `/{id}` | `/api/admin/departements` | départements (missions comprises) |
| GET, POST, PUT `/{id}`, DELETE `/{id}` | `/api/admin/partenaires` | partenaires |
| GET, POST, PUT `/{id}`, DELETE `/{id}` | `/api/admin/bureau` | membres du bureau exécutif |
| GET, POST, PUT `/{id}`, DELETE `/{id}` | `/api/admin/sections` | lieux du globe |
| GET | `/api/admin/medias/fournisseurs` | fournisseurs de stockage configurés et ceux par défaut |
| POST | `/api/admin/medias/{dossier}` | envoyer une image chez le fournisseur par défaut (champ `fichier`, JPG, PNG ou WEBP) ; renvoie `{ chemin, url, fournisseur, cle }` |
| POST | `/api/admin/medias/cloudflare/{dossier}` | envoyer une image dans Cloudflare R2 |
| POST | `/api/admin/medias/supabase/{dossier}` | envoyer une image dans Supabase Storage |
| DELETE | `/api/admin/medias/cloudflare?cle=…` | supprimer une image de Cloudflare R2 |
| POST | `/api/admin/medias/cloudinary/{dossier}` | envoyer une image dans Cloudinary |
| DELETE | `/api/admin/medias/cloudinary?cle=…` | supprimer une image de Cloudinary |
| DELETE | `/api/admin/medias/supabase?cle=…` | supprimer une image de Supabase Storage |
| GET | `/api/admin/utilisateurs` | comptes |
| PATCH | `/api/admin/utilisateurs/{id}` | changer le rôle ou désactiver (`{ role, actif }`) |
| POST | `/api/admin/utilisateurs/{id}/activation` | nouveau lien d'activation |

`{dossier}` : `actualites`, `partenaires` ou `bureau`. Le `chemin` renvoyé se met dans le champ image, logo ou photo : c'est l'adresse publique de l'image chez Supabase, Cloudflare ou Cloudinary, ou `medias/…` en local (servi par `GET /api/medias/…`).

## Stockage des fichiers

Quatre fournisseurs, choisis par variables d'environnement :

| Fournisseur | Images (public) | Pièces des candidatures (privé) | Réglages |
|---|---|---|---|
| `local` | disque du serveur, servi par `/api/medias/…` | disque du serveur | `STOCKAGE_DOSSIER` |
| `supabase` | bucket public `medias` | bucket privé `candidatures` | `SUPABASE_URL`, `SUPABASE_SERVICE_KEY` |
| `cloudflare` | bucket R2 public, servi par `R2_PUBLIC_URL` | bucket R2 privé | `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_PUBLIC_URL` |
| `cloudinary` | dossier `oijd/` (`CLOUDINARY_DOSSIER`), adresse `res.cloudinary.com` en `f_auto,q_auto` | non : utiliser `supabase` pour les pièces | `CLOUDINARY_URL` |

- `STOCKAGE_MEDIAS` et `STOCKAGE_PIECES` désignent le fournisseur par défaut. Les routes `/cloudflare/…`, `/supabase/…` et `/cloudinary/…` permettent d'en viser un précisément.
- Sur Render, le disque est effacé à chaque redéploiement : en production, utiliser `supabase` ou `cloudflare`.
- Les pièces restent privées chez tous les fournisseurs ; seul un administrateur les télécharge, par `GET /api/admin/candidatures/{id}/pieces/{type}`. En base, une pièce est enregistrée sous la forme `supabase://…` ou `cloudflare://…` (chemin simple pour le local, ce qui garde les anciens dossiers lisibles).
- Configuration conseillée : `STOCKAGE_MEDIAS=cloudinary` et `STOCKAGE_PIECES=supabase`.
- La clé `service_role` de Supabase, `CLOUDINARY_URL` et les clés R2 restent sur le serveur (Render) : jamais dans le front ni sur Vercel.

## Parcours d'adhésion

1. L'OIJD publie un recrutement (appel de type `CANDIDATURE`, ouvert). Le candidat y postule (`POST /api/candidatures`) et reçoit un numéro.
2. L'administration fait passer le statut à `EN_ETUDE`, puis `ACCEPTEE` (ou `REFUSEE`).
3. Une fois l'adhésion réglée, le statut passe à `PAYEE` : l'API crée un compte membre **inactif** et renvoie un lien `https://…/activation?jeton=…`, valable 7 jours, à transmettre au membre.
4. Le membre ouvre le lien et choisit son mot de passe (`POST /api/auth/activation`) : son compte est actif et il peut se connecter.

Envoyer le jeton dans l'en-tête `Authorization: Bearer <jeton>`.

## Candidature

Formulaire `multipart/form-data` :

- champs : `appelId`, `nom`, `prenoms`, `email`, `telephone` (obligatoires), `ville`, `departementId`, `motivation` ;
- `appelId` : le recrutement (appel de type `CANDIDATURE`, statut `OUVERT`, date limite non dépassée) auquel on postule. **On ne rejoint l'OIJD que lors d'un recrutement** : hors recrutement ouvert, la candidature est refusée ;
- fichiers : `cv`, `lettre`, `pieceIdentite` (obligatoires, PDF, JPG ou PNG, 5 Mo maximum chacun ; le contenu réel du fichier est vérifié, pas seulement l'extension).

La réponse contient le **numéro de dossier** (par exemple `OIJD-2026-K7P2QX`). Le suivi demande ce numéro **et** l'e-mail du dépôt, et ne renvoie que le statut. Une seule candidature en cours est acceptée par e-mail et par recrutement.

Les pièces sont enregistrées hors du dossier public et ne sont téléchargeables que par un administrateur.

## Erreurs

Toutes les erreurs suivent le format ProblemDetail : `{ "status", "detail", "champs"? }`. `champs` liste les champs de formulaire invalides. Le client `front/src/lib/api.js` lit `detail` et `champs`.

## Structure

Organisation classique par couches : une requête traverse `controller` → `service` → `repository` → `entity`.

```
src/main/java/ci/oijd/api/
  OijdApiApplication.java
  controller/   points d'accès REST (aucune logique métier)
  service/      logique métier, transactions, stockage des fichiers
    stockage/   fournisseurs de stockage : local, Supabase Storage, Cloudflare R2, Cloudinary
  repository/   accès à la base (Spring Data JPA)
  entity/       tables de la base (JPA)
  dto/          objets échangés avec le front (requêtes et réponses)
  security/     JWT, filtre, règles d'accès, CORS
  config/       réglages (AppProperties), pagination, Swagger, premier admin
  exception/    exceptions métier et réponses d'erreur
src/main/resources/
  application.yml
  db/migration/ scripts Flyway (ne jamais modifier un script déjà appliqué : en ajouter un nouveau)
```

## À venir

- Cotisations des membres (dépend du moyen de paiement retenu).
- Espace responsable de département.
- Envoi d'e-mails (accusé de dépôt, changement de statut, lien d'activation).
- Descriptions des départements Formation, Juridique, Suivi-évaluation, Logistique et Relations institutionnelles.
- Photos des vice-présidents et directeurs (`membre_bureau.photo`).
