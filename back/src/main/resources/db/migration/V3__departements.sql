-- Les 14 départements : ajout du slug (adresse de la page du département) et des 10 départements manquants.

ALTER TABLE departement ADD COLUMN slug VARCHAR(255);

UPDATE departement SET slug = 'communication' WHERE nom = 'Communication';
UPDATE departement SET slug = 'administration' WHERE nom = 'Administration';
UPDATE departement SET slug = 'ressources-humaines' WHERE nom = 'Ressources humaines';
UPDATE departement SET slug = 'finances' WHERE nom = 'Finances';

-- Descriptions à compléter dans un prochain script (UPDATE departement SET description = '...' WHERE slug = '...').
INSERT INTO departement (slug, nom, ordre) VALUES
  ('relations-exterieures', 'Relations extérieures', 5),
  ('projets-programmes', 'Projets et programmes', 6),
  ('formation', 'Formation et renforcement des capacités', 7),
  ('juridique', 'Juridique', 8),
  ('protocole', 'Protocole', 9),
  ('suivi-evaluation', 'Suivi-évaluation', 10),
  ('partenariat-cooperation', 'Partenariat et coopération', 11),
  ('logistique', 'Logistique', 12),
  ('mobilisation-vie-associative', 'Mobilisation et vie associative', 13),
  ('relations-institutionnelles', 'Relations institutionnelles', 14);

ALTER TABLE departement ALTER COLUMN slug SET NOT NULL;
ALTER TABLE departement ADD CONSTRAINT uk_departement_slug UNIQUE (slug);
