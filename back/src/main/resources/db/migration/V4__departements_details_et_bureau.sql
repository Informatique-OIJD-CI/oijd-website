-- Départements : descriptions, responsables et missions ; bureau exécutif (gouvernance).
-- Les départements Formation, Juridique, Suivi-évaluation, Logistique et Relations institutionnelles restent sans description.

ALTER TABLE departement ADD COLUMN responsable_fonction VARCHAR(255);

CREATE TABLE departement_mission (
    departement_id BIGINT NOT NULL REFERENCES departement (id) ON DELETE CASCADE,
    ordre          INTEGER NOT NULL,
    mission        VARCHAR(255) NOT NULL,
    PRIMARY KEY (departement_id, ordre)
);

CREATE TABLE membre_bureau (
    id         BIGSERIAL PRIMARY KEY,
    nom        VARCHAR(255) NOT NULL,
    titre      VARCHAR(255) NOT NULL,
    attributions VARCHAR(255),
    categorie  VARCHAR(255) NOT NULL CHECK (categorie IN ('PRESIDENCE', 'VICE_PRESIDENCE', 'DIRECTION')),
    photo      VARCHAR(255),
    ordre      INTEGER NOT NULL DEFAULT 0
);

UPDATE departement SET description = 'Valoriser les actions de l''OIJD, animer les réseaux et donner une voix forte à la jeunesse diplomatique auprès du grand public.', responsable = 'Jason Yao', responsable_fonction = 'Directeur du département Communication et Informatique' WHERE slug = 'communication';
UPDATE departement SET description = 'Assurer le bon fonctionnement quotidien de l''organisation, la coordination interne et le suivi administratif des activités.', responsable = 'Motherson Fredy Abolou', responsable_fonction = '1er Vice-Président, chargé de l''Administration et de la Coordination générale' WHERE slug = 'administration';
UPDATE departement SET description = 'Accompagner les membres, organiser le recrutement et veiller au bien-être et à la montée en compétences de chacun.', responsable = 'Ange Marie Christelle Kouassi Ahouamlan', responsable_fonction = 'Directrice des Ressources humaines' WHERE slug = 'ressources-humaines';
UPDATE departement SET description = 'Garantir une gestion rigoureuse et transparente des ressources, du budget et du financement des projets de l''OIJD.', responsable = 'Sidick Koné', responsable_fonction = 'Directeur financier' WHERE slug = 'finances';
UPDATE departement SET description = 'Veiller au bon déroulement protocolaire des événements de l''OIJD et représenter l''organisation avec rigueur lors des rencontres officielles.', responsable = 'Bryan Womblegnon', responsable_fonction = 'Directeur général du Protocole' WHERE slug = 'protocole';
UPDATE departement SET description = 'Développer et entretenir des partenariats stratégiques avec les institutions, ONG et organisations partenaires de l''OIJD.', responsable = 'Tyrcianne Samira Touré', responsable_fonction = 'Directrice des Partenariats' WHERE slug = 'partenariat-cooperation';
UPDATE departement SET description = 'Concevoir, piloter et innover dans les projets et programmes portés par l''OIJD au service de la jeunesse diplomatique.', responsable = 'Djoman Andrea Bally', responsable_fonction = 'Directrice du département Projet et Innovation diplomatique' WHERE slug = 'projets-programmes';
UPDATE departement SET description = 'Représenter l''OIJD auprès des acteurs internationaux et porter son expansion au-delà des frontières nationales.', responsable = 'Ange Mondezir Pehi Guelassemon', responsable_fonction = 'Directeur des Relations internationales et de l''Expansion' WHERE slug = 'relations-exterieures';
UPDATE departement SET description = 'Renforcer le bien-être, l''inclusion et la cohésion de la vie associative au sein de l''OIJD.', responsable = 'Eden Gloria Nantho Diomandé', responsable_fonction = '3e Vice-Présidente, chargée du Bien-être, de l''Inclusion et de la Vie associative' WHERE slug = 'mobilisation-vie-associative';

INSERT INTO departement_mission (departement_id, ordre, mission) VALUES
  ((SELECT id FROM departement WHERE slug = 'communication'), 0, 'Produire du contenu pour les réseaux sociaux'),
  ((SELECT id FROM departement WHERE slug = 'communication'), 1, 'Couvrir les événements et activités de l''OIJD'),
  ((SELECT id FROM departement WHERE slug = 'communication'), 2, 'Gérer le site web et l''identité visuelle'),
  ((SELECT id FROM departement WHERE slug = 'administration'), 0, 'Coordonner l''organisation interne du bureau exécutif'),
  ((SELECT id FROM departement WHERE slug = 'administration'), 1, 'Assurer le suivi administratif des activités de l''OIJD'),
  ((SELECT id FROM departement WHERE slug = 'administration'), 2, 'Veiller à la bonne circulation de l''information entre départements'),
  ((SELECT id FROM departement WHERE slug = 'ressources-humaines'), 0, 'Piloter le recrutement et l''intégration des nouveaux membres'),
  ((SELECT id FROM departement WHERE slug = 'ressources-humaines'), 1, 'Suivre l''engagement et le bien-être des membres actifs'),
  ((SELECT id FROM departement WHERE slug = 'ressources-humaines'), 2, 'Organiser des formations pour la montée en compétences'),
  ((SELECT id FROM departement WHERE slug = 'finances'), 0, 'Élaborer et suivre le budget annuel de l''organisation'),
  ((SELECT id FROM departement WHERE slug = 'finances'), 1, 'Assurer la traçabilité des dépenses et recettes'),
  ((SELECT id FROM departement WHERE slug = 'finances'), 2, 'Rechercher des financements et partenariats'),
  ((SELECT id FROM departement WHERE slug = 'protocole'), 0, 'Organiser l''accueil et le placement lors des événements officiels'),
  ((SELECT id FROM departement WHERE slug = 'protocole'), 1, 'Coordonner les relations avec les invités et partenaires institutionnels'),
  ((SELECT id FROM departement WHERE slug = 'protocole'), 2, 'Veiller au respect des usages protocolaires de l''organisation'),
  ((SELECT id FROM departement WHERE slug = 'partenariat-cooperation'), 0, 'Identifier et prospecter de nouveaux partenaires'),
  ((SELECT id FROM departement WHERE slug = 'partenariat-cooperation'), 1, 'Négocier et suivre les conventions de partenariat'),
  ((SELECT id FROM departement WHERE slug = 'partenariat-cooperation'), 2, 'Assurer le suivi des relations avec les partenaires existants'),
  ((SELECT id FROM departement WHERE slug = 'projets-programmes'), 0, 'Concevoir et piloter les projets de l''organisation'),
  ((SELECT id FROM departement WHERE slug = 'projets-programmes'), 1, 'Rechercher des financements pour les programmes'),
  ((SELECT id FROM departement WHERE slug = 'projets-programmes'), 2, 'Innover dans les initiatives diplomatiques jeunesse'),
  ((SELECT id FROM departement WHERE slug = 'relations-exterieures'), 0, 'Représenter l''OIJD auprès des organisations internationales'),
  ((SELECT id FROM departement WHERE slug = 'relations-exterieures'), 1, 'Développer l''expansion de l''OIJD à l''international'),
  ((SELECT id FROM departement WHERE slug = 'relations-exterieures'), 2, 'Assurer la veille et le suivi des relations extérieures'),
  ((SELECT id FROM departement WHERE slug = 'mobilisation-vie-associative'), 0, 'Organiser des activités de cohésion entre les membres'),
  ((SELECT id FROM departement WHERE slug = 'mobilisation-vie-associative'), 1, 'Veiller au bien-être et à l''inclusion de chacun'),
  ((SELECT id FROM departement WHERE slug = 'mobilisation-vie-associative'), 2, 'Animer la vie associative de l''organisation');

-- Photos des vice-présidents et directeurs à ajouter (colonne photo).
INSERT INTO membre_bureau (nom, titre, attributions, categorie, photo, ordre) VALUES
  ('Abdoul-Amid Gnelbin', 'Président', 'Président de l''OIJD, section Côte d''Ivoire', 'PRESIDENCE', '/images/president.jpeg', 1),
  ('Motherson Fredy Abolou', '1er Vice-Président', 'Chargé de l''Administration et de la Coordination générale', 'VICE_PRESIDENCE', NULL, 2),
  ('Affra N''Guessan', '2e Vice-Présidente', 'Chargée du Leadership féminin et de l''Égalité des chances', 'VICE_PRESIDENCE', NULL, 3),
  ('Eden Gloria Nantho Diomandé', '3e Vice-Présidente', 'Chargée du Bien-être, de l''Inclusion et de la Vie associative', 'VICE_PRESIDENCE', NULL, 4),
  ('Assetou Noura Touré', '4e Vice-Présidente', 'Chargée de la Diaspora et de l''Engagement bénévole', 'VICE_PRESIDENCE', NULL, 5),
  ('Sidick Koné', 'Directeur', 'Directeur financier', 'DIRECTION', NULL, 6),
  ('Djoman Andrea Bally', 'Directrice', 'Directrice du département Projet et Innovation diplomatique', 'DIRECTION', NULL, 7),
  ('Bryan Womblegnon', 'Directeur', 'Directeur général du Protocole', 'DIRECTION', NULL, 8),
  ('Ange Mondezir Pehi Guelassemon', 'Directeur', 'Directeur des Relations internationales et de l''Expansion', 'DIRECTION', NULL, 9),
  ('Jason Yao', 'Directeur', 'Directeur du département Communication et Informatique', 'DIRECTION', NULL, 10),
  ('Tyrcianne Samira Touré', 'Directrice', 'Directrice des Partenariats', 'DIRECTION', NULL, 11),
  ('Ange Marie Christelle Kouassi Ahouamlan', 'Directrice', 'Directrice des Ressources humaines', 'DIRECTION', NULL, 12);
