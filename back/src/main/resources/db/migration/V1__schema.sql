-- Schéma initial de l'API OIJD

CREATE TABLE actualite (
    id               BIGSERIAL PRIMARY KEY,
    titre            VARCHAR(255) NOT NULL,
    categorie        VARCHAR(255),
    date_libelle     VARCHAR(255),
    date_publication DATE,
    resume           TEXT,
    contenu          TEXT,
    image            VARCHAR(255),
    theme            VARCHAR(255),
    publiee          BOOLEAN NOT NULL DEFAULT TRUE,
    cree_le          TIMESTAMP(6) WITH TIME ZONE NOT NULL DEFAULT now()
);

CREATE TABLE appel (
    id          BIGSERIAL PRIMARY KEY,
    titre       VARCHAR(255) NOT NULL,
    type        VARCHAR(255) NOT NULL CHECK (type IN ('PROJET', 'CANDIDATURE', 'OFFRE', 'OPPORTUNITE')),
    description TEXT,
    date_limite DATE,
    statut      VARCHAR(255) NOT NULL DEFAULT 'OUVERT' CHECK (statut IN ('OUVERT', 'FERME')),
    lien        VARCHAR(255),
    cree_le     TIMESTAMP(6) WITH TIME ZONE NOT NULL DEFAULT now()
);

CREATE TABLE departement (
    id          BIGSERIAL PRIMARY KEY,
    nom         VARCHAR(255) NOT NULL UNIQUE,
    description TEXT,
    responsable VARCHAR(255),
    ordre       INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE partenaire (
    id       BIGSERIAL PRIMARY KEY,
    nom      VARCHAR(255) NOT NULL,
    type     VARCHAR(255),
    groupe   VARCHAR(255),
    logo     VARCHAR(255),
    site_web VARCHAR(255),
    ordre    INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE section (
    id          BIGSERIAL PRIMARY KEY,
    pays        VARCHAR(255) NOT NULL,
    detail      VARCHAR(255),
    latitude    DOUBLE PRECISION NOT NULL,
    longitude   DOUBLE PRECISION NOT NULL,
    est_section BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE candidature (
    id                    BIGSERIAL PRIMARY KEY,
    numero                VARCHAR(255) NOT NULL UNIQUE,
    nom                   VARCHAR(255) NOT NULL,
    prenoms               VARCHAR(255) NOT NULL,
    email                 VARCHAR(255) NOT NULL,
    telephone             VARCHAR(255),
    ville                 VARCHAR(255),
    departement_id        BIGINT REFERENCES departement (id),
    motivation            TEXT,
    cv_chemin             VARCHAR(255),
    lettre_chemin         VARCHAR(255),
    piece_identite_chemin VARCHAR(255),
    statut                VARCHAR(255) NOT NULL DEFAULT 'RECUE'
                          CHECK (statut IN ('RECUE', 'EN_ETUDE', 'ACCEPTEE', 'REFUSEE', 'PAYEE')),
    commentaire           TEXT,
    deposee_le            TIMESTAMP(6) WITH TIME ZONE NOT NULL DEFAULT now(),
    maj_le                TIMESTAMP(6) WITH TIME ZONE NOT NULL DEFAULT now()
);
CREATE INDEX idx_candidature_email ON candidature (lower(email));
CREATE INDEX idx_candidature_statut ON candidature (statut);

CREATE TABLE utilisateur (
    id           BIGSERIAL PRIMARY KEY,
    email        VARCHAR(255) NOT NULL UNIQUE,
    mot_de_passe VARCHAR(255) NOT NULL,
    nom          VARCHAR(255),
    prenoms      VARCHAR(255),
    role         VARCHAR(255) NOT NULL DEFAULT 'MEMBRE' CHECK (role IN ('MEMBRE', 'RESPONSABLE', 'ADMIN')),
    actif        BOOLEAN NOT NULL DEFAULT TRUE,
    cree_le      TIMESTAMP(6) WITH TIME ZONE NOT NULL DEFAULT now()
);
