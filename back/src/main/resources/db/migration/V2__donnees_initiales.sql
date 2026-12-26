-- Contenus de départ, repris du front (src/data/content.js)

INSERT INTO actualite (titre, categorie, date_libelle, date_publication, resume, image, theme) VALUES
  ('L''OIJD à la Fabrique de la Diplomatie, Paris 2026', 'Vie institutionnelle', '9 et 10 septembre 2026', DATE '2026-09-09', 'Deux jours d''échanges organisés par le ministère français de l''Europe et des Affaires étrangères, avec des présidents d''organisations de jeunesse, des diplomates et le corps diplomatique ivoirien.', '/images/actualites/fabrique-diplomatie.jpg', 'clair'),
  ('Séance de travail du bureau exécutif et du conseil de régulation', 'Vie institutionnelle', '1er août 2026', DATE '2026-08-01', 'Le bureau exécutif et le conseil de régulation de l''OIJD ont tenu une séance de travail de la plus haute importance.', '/images/actualites/seance-travail-bureau.jpg', 'papier'),
  ('1 an d''engagement : joyeux anniversaire à l''OIJD CIV', 'Anniversaire', '24 août 2026', DATE '2026-08-24', 'Retour sur une année marquée par la mobilisation et les actions de la Section Côte d''Ivoire.', '/images/actualites/un-an-engagement.jpg', 'flamme'),
  ('Partenariat stratégique entre l''OIJD-CI et la CDIDES', 'Partenariat', '23 juillet 2026', DATE '2026-07-23', 'Une convention de partenariat stratégique pour renforcer le leadership des jeunes, promouvoir la diplomatie et développer des initiatives à fort impact.', '/images/actualites/partenariat-cdides.jpg', 'foret'),
  ('Model United Nations au Swiss UMEF Campus d''Abidjan', 'Événement', '22 août 2026', DATE '2026-08-22', 'Retour en images sur le MUN qui a réuni de jeunes diplomates en herbe à Abidjan.', '/images/actualites/mun-abidjan.jpg', 'clair'),
  ('Picnic Color 2026', 'Vie associative', '8 août 2026', DATE '2026-08-08', 'Une journée de détente et de cohésion : chaque membre représente une couleur tirée au sort, à travers sa tenue et ses amuse-bouches.', '/images/actualites/picnic-color.jpg', 'feuille');

-- Les 10 autres départements restent à ajouter.
INSERT INTO departement (nom, description, ordre) VALUES
  ('Communication', 'Valoriser les actions de l''OIJD, animer les réseaux et donner une voix forte à la jeunesse diplomatique.', 1),
  ('Administration', 'Assurer le fonctionnement quotidien, la coordination interne et le suivi administratif des activités.', 2),
  ('Ressources humaines', 'Accompagner les membres, organiser le recrutement et veiller à la montée en compétences de chacun.', 3),
  ('Finances', 'Garantir une gestion rigoureuse et transparente des ressources, du budget et du financement des projets.', 4);

INSERT INTO partenaire (nom, type, groupe, logo, ordre) VALUES
  ('Ministère de la Promotion de la Jeunesse, de l''Emploi des jeunes et du Service civique', 'Institution publique', 'institutions', '/images/partenaires/ministere-jeunesse.png', 1),
  ('PNUD', 'Organisation internationale', 'institutions', '/images/partenaires/pnud.png', 2),
  ('Union panafricaine de la jeunesse', 'Organisation continentale', 'institutions', '/images/partenaires/union-africaine-jeunesse.png', 3),
  ('ONG-PAD, Paix Actions et Développement', 'Société civile', 'societe-civile', '/images/partenaires/ong-paix-developpement.png', 4);

INSERT INTO section (pays, detail, latitude, longitude, est_section) VALUES
  ('Côte d''Ivoire', 'Section OIJD · Abidjan', 5.35, -4.0, TRUE),
  ('France', 'Fabrique de la Diplomatie · Paris, septembre 2026', 48.86, 2.35, FALSE);
