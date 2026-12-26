-- Appels à candidatures publiés sur la page LinkedIn de l'OIJD (décembre 2026).

INSERT INTO appel (titre, type, description, date_limite, statut, lien, cree_le)
SELECT 'Recrutement : Direction des Ressources humaines', 'CANDIDATURE', 'Tu es organisé(e), dynamique et passionné(e) par la gestion des ressources humaines ? L''OIJD Section Côte d''Ivoire renforce sa Direction des Ressources humaines.

4 postes sont à pourvoir.

Postule en ligne ou envoie ta candidature à oijdciv@gmail.com. Rejoins-nous et contribue à bâtir une jeunesse engagée !', NULL, 'OUVERT', 'https://www.linkedin.com/feed/update/urn:li:activity:7539079666578518017', TIMESTAMPTZ '2026-12-19T09:00:00Z'
WHERE NOT EXISTS (SELECT 1 FROM appel WHERE titre = 'Recrutement : Direction des Ressources humaines');

INSERT INTO appel (titre, type, description, date_limite, statut, lien, cree_le)
SELECT 'Recrutement : Direction des Finances', 'CANDIDATURE', 'Tu as le sens de la gestion, de l''organisation et des chiffres ? La Direction des Finances ouvre ses portes à de nouveaux talents pour renforcer ses équipes dans trois domaines : la mobilisation des ressources ; la comptabilité et le contrôle financier ; la trésorerie et le budget.

Rejoins une équipe dynamique et contribue au développement de l''OIJD.

Postule en ligne ou par e-mail à oijdciv@gmail.com.', NULL, 'OUVERT', 'https://www.linkedin.com/feed/update/urn:li:activity:7536520049730162688', TIMESTAMPTZ '2026-12-12T10:00:00Z'
WHERE NOT EXISTS (SELECT 1 FROM appel WHERE titre = 'Recrutement : Direction des Finances');

INSERT INTO appel (titre, type, description, date_limite, statut, lien, cree_le)
SELECT 'Recrutement : conseiller et assistante du 1er Vice-président', 'CANDIDATURE', 'L''OIJD recherche deux personnes motivées pour accompagner le 1er Vice-président dans ses activités : un conseiller et une assistante.

Tu es organisé(e), rigoureux(se), discret(ète) et doté(e) d''un bon sens de l''écoute ? Ces fonctions demandent de la disponibilité, un bon esprit d''analyse, de la communication et la capacité d''assurer un suivi efficace des activités.

Postule en ligne ou par e-mail à oijdciv@gmail.com.', NULL, 'OUVERT', 'https://www.linkedin.com/feed/update/urn:li:activity:7536459767070859266', TIMESTAMPTZ '2026-12-12T09:00:00Z'
WHERE NOT EXISTS (SELECT 1 FROM appel WHERE titre = 'Recrutement : conseiller et assistante du 1er Vice-président');
