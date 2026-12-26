-- Actualités publiées sur la page LinkedIn de l'OIJD-CIV (novembre et décembre 2026).
-- Le résumé sert aux cartes, le contenu (paragraphes séparés par une ligne vide) à la page de l'actualité.
-- Une actualité déjà saisie dans /admin avec le même titre n'est pas dupliquée.
INSERT INTO actualite (titre, categorie, date_libelle, date_publication, resume, contenu, image, theme)
SELECT v.titre, v.categorie, v.date_libelle, v.date_publication, v.resume, v.contenu, v.image, v.theme
FROM (VALUES
  ($$Joyeux Noël de la part de l'OIJD$$, $$Vie associative$$, $$25 décembre 2026$$, DATE '2026-12-25',
   $$En cette journée de célébration, l'OIJD adresse ses meilleurs vœux de Noël à ses membres, partenaires et à toute la jeunesse : une fête de paix, de partage, de solidarité et d'amour.$$,
   $$En cette journée de célébration, l'Organisation Internationale de la Jeunesse Diplomatique (OIJD) vous adresse ses meilleurs vœux de Noël !

Que cette fête soit synonyme de paix, de partage, de solidarité et d'amour. Puisse cette période illuminer vos cœurs et vous offrir de précieux moments auprès de ceux qui vous sont chers.

Joyeux Noël à toutes et à tous !$$,
   '/images/actualites/noel-2026.jpg', 'flamme'),

  ($$Audience à l'Ambassade du Royaume des Pays-Bas$$, $$Coopération$$, $$9 décembre 2026$$, DATE '2026-12-09',
   $$Reçue par S.E. M. Jeroen Kelderhuis, Ambassadeur des Pays-Bas en Côte d'Ivoire, l'OIJD-CI a présenté ses missions et exploré des pistes d'accompagnement institutionnel et d'activités conjointes.$$,
   $$Dans le cadre de ses démarches de coopération institutionnelle, l'OIJD-CI a eu l'opportunité d'être reçue en audience par Son Excellence Monsieur Jeroen Kelderhuis, Ambassadeur du Royaume des Pays-Bas en Côte d'Ivoire. La délégation était conduite par le Premier Vice-Président de l'organisation, aux côtés de la Directrice des Ressources humaines et du Secrétaire administratif du Cabinet de la Présidence.

Cette audience a permis de présenter l'organisation, ses missions et son engagement en faveur de la promotion de la culture diplomatique auprès de la jeunesse ivoirienne.

Les échanges ont notamment porté sur les perspectives d'accompagnement institutionnel et les possibilités de collaboration avec l'Ambassade. Son Excellence Monsieur l'Ambassadeur a manifesté un réel intérêt pour les initiatives de l'OIJD-CIV et exprimé sa disponibilité à accompagner son développement. Il a également évoqué des perspectives d'activités conjointes ainsi que des opportunités de participation à certaines initiatives organisées par l'Ambassade en Côte d'Ivoire.

L'OIJD-CI lui exprime sa sincère gratitude pour son accueil, son écoute et ses encouragements à poursuivre son engagement auprès de la jeunesse ivoirienne.$$,
   '/images/actualites/ambassade-pays-bas.jpg', 'clair'),

  ($$Motherson Fredy ABOLOU, nouveau Président de l'OIJD-CI$$, $$Vie institutionnelle$$, $$4 décembre 2026$$, DATE '2026-12-04',
   $$L'OIJD Section Côte d'Ivoire annonce la nomination de Motherson Fredy ABOLOU à sa présidence. Il succède à M. Abdoul-Amid Gnelbin, que l'organisation remercie pour son engagement.$$,
   $$L'Organisation Internationale de la Jeunesse Diplomatique (OIJD), Section Côte d'Ivoire, a le plaisir d'annoncer la nomination de Motherson Fredy ABOLOU à la présidence de l'organisation.

Il succède ainsi à M. Abdoul-Amid Gnelbin, à qui nous exprimons notre reconnaissance pour son engagement et les actions menées à la tête de notre organisation.

Nous adressons nos chaleureuses félicitations à notre nouveau Président et lui souhaitons plein succès dans l'exercice de ses fonctions. Que ce nouveau mandat soit marqué par de belles perspectives, un engagement renouvelé et des avancées significatives pour la jeunesse diplomatique.

Ensemble, formons, connectons et engageons la jeunesse !$$,
   '/images/actualites/nouvelle-presidence.jpg', 'foret'),

  ($$L'OIJD-CIV à la première Semaine de la ZLECAf$$, $$Événement$$, $$30 novembre 2026$$, DATE '2026-11-30',
   $$Une délégation conduite par le Président Fredy ABOLOU a pris part à l'ouverture officielle de la première Semaine de la ZLECAf, au Sofitel Abidjan Hôtel Ivoire, pour sensibiliser la jeunesse à l'intégration économique africaine.$$,
   $$Ce lundi 30 novembre 2026, une délégation de l'Organisation Internationale de la Jeunesse Diplomatique, Section Côte d'Ivoire (OIJD-CIV), conduite par son Président, M. ABOLOU Fredy, et son Premier Vice-Président, M. Kevin Koutouan, avec à leurs côtés M. Pehi Mondezir, Directeur des Relations internationales, ainsi que M. Schadrac Bogue, Coordinateur général du Conseil de régulation de l'OIJD, a pris part à la cérémonie officielle d'ouverture de la première édition de la Semaine de la ZLECAf au Sofitel Abidjan Hôtel Ivoire.

Pour accompagner la jeunesse dans l'appropriation de ce levier d'intégration économique, l'OIJD-CIV a partagé l'essentiel à retenir : ce qu'est la Zone de libre-échange continentale africaine, qui sont ses acteurs et quelles sont ses missions.

Engagée pour la relève diplomatique, l'OIJD-CIV poursuit sa mission de sensibilisation aux enjeux de coopération économique continentale.$$,
   '/images/galerie/semaine-zlecaf.webp', 'feuille'),

  ($$L'OIJD-CIV reçue à l'Ambassade de l'Inde$$, $$Coopération$$, $$Novembre 2026$$, DATE '2026-11-26',
   $$Reçue en audience par S.E. Shri Ramesh Babu LAKSHMANAN, Ambassadeur de l'Inde en Côte d'Ivoire, l'OIJD-CIV a échangé sur des axes de coopération, de formation et d'ouverture internationale pour la jeunesse.$$,
   $$Dans le cadre de ses démarches visant à établir des relations de coopération avec les représentations diplomatiques accréditées en Côte d'Ivoire, l'Organisation Internationale de la Jeunesse Diplomatique, Section Côte d'Ivoire (OIJD-CIV), a été reçue en audience par Son Excellence Shri Ramesh Babu LAKSHMANAN, Ambassadeur de l'Inde près la République de Côte d'Ivoire.

La délégation était composée du Premier Vice-Président et du Directeur de Cabinet de l'organisation.

Les échanges ont porté sur plusieurs axes de coopération susceptibles de soutenir les initiatives de l'OIJD-CIV, avec une attention particulière aux perspectives de formation et d'ouverture internationale.

Cette audience a constitué une étape dans l'émergence d'opportunités concrètes au bénéfice de la jeunesse.$$,
   '/images/actualites/ambassade-inde.jpg', 'papier')
) AS v(titre, categorie, date_libelle, date_publication, resume, contenu, image, theme)
WHERE NOT EXISTS (SELECT 1 FROM actualite a WHERE a.titre = v.titre);
