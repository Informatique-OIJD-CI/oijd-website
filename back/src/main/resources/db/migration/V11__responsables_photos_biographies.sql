-- Photos et biographies des responsables de département, reprises de la série « Biographie du bureau exécutif »
-- publiée sur la page LinkedIn de l'OIJD-CIV (accord des personnes donné à l'organisation).
-- Les photos sont servies par le site (front/public/images/bureau) ; elles peuvent être remplacées depuis /admin.

UPDATE departement SET responsable_photo = '/images/bureau/communication.jpg', responsable_bio = $$À l'ère du numérique, l'image d'une organisation traduit son identité et renforce son influence. À l'OIJD-CIV, cette mission est portée par M. Yao Jason, dont le parcours témoigne d'une véritable passion pour la création digitale et l'innovation.

Étudiant en Création digitale à l'Institut Français du Numérique (IFN), il développe des compétences en communication visuelle, design graphique, photographie et montage vidéo. Une expérience de Graphic Designer chez La Régie Cible est venue consolider son expertise.

Au sein de l'OIJD-CIV, il pilote la stratégie de communication de l'Organisation et contribue au développement de son identité visuelle et de sa présence institutionnelle. Pour lui, la communication est un véritable outil de transformation institutionnelle, au service de la diplomatie et de la jeunesse.$$
WHERE slug = 'communication';

UPDATE departement SET responsable_photo = '/images/bureau/administration.jpg', responsable_bio = $$L'engagement, le sens des responsabilités et la capacité à fédérer sont des qualités indispensables au développement de toute institution. À l'OIJD-CIV, ces valeurs sont incarnées par M. Abolou Motherson Fredy, Premier Vice-Président chargé de l'Administration et de la Coordination générale.

Étudiant ivoirien poursuivant un parcours pluridisciplinaire en Droit privé et en Communication digitale, il nourrit un intérêt marqué pour le droit, les relations et les négociations internationales, la communication stratégique et les métiers de la parole. Son ambition : mettre ses compétences au service de la jeunesse en contribuant à la formation de leaders responsables, compétents et profondément attachés aux valeurs du service.$$
WHERE slug = 'administration';

UPDATE departement SET responsable_photo = '/images/bureau/ressources-humaines.jpg', responsable_bio = $$Étudiante en Licence 3 Relations internationales et Diplomatie, Mlle Kouassi Ahouamlan Ange Marie Christelle a d'abord occupé le poste de Responsable Cohésion et Bien-être avant d'accéder, depuis février 2026, aux fonctions de Directrice des Ressources humaines de l'Organisation.

À travers ses missions, elle œuvre pour le développement des compétences, le renforcement du leadership et la promotion d'une culture organisationnelle fondée sur le professionnalisme, l'éthique et l'excellence. Un parcours qui incarne une conviction : la première richesse d'une organisation, ce sont les femmes et les hommes qui la font vivre.$$
WHERE slug = 'ressources-humaines';

UPDATE departement SET responsable_photo = '/images/bureau/protocole.jpg', responsable_bio = $$Le protocole n'est pas qu'un ensemble de règles de préséance : c'est l'expression du professionnalisme et de la discipline institutionnelle. À l'OIJD-CIV, cette mission est confiée à M. Bryan Womblegnon.

Étudiant en Relations internationales et Diplomatie à Swiss UMEF University Côte d'Ivoire, il veille à l'organisation des cérémonies officielles, à la coordination des activités protocolaires et au respect des standards institutionnels.

Son esprit entrepreneurial enrichit ce parcours : Second Président Fondateur de la marque Marass et Directeur général de la structure événementielle Babi Kulture, il met son expertise au service de la conception d'événements culturels et artistiques. Reconnu pour son sens de l'organisation et sa capacité à fédérer les équipes, il fait du protocole un levier de crédibilité et d'excellence institutionnelle.$$
WHERE slug = 'protocole';

UPDATE departement SET responsable_photo = '/images/bureau/partenariat-cooperation.jpg', responsable_bio = $$Étudiante en Relations internationales et Diplomatie à Swiss UMEF University Côte d'Ivoire, Mlle Touré Tyrcianne Samira allie passion pour la coopération internationale et engagement associatif de terrain.

Forte de son expérience en communication et en gestion de projets, ainsi que de son implication au sein de plusieurs structures (Saved Dreams, association Gōkon), elle œuvre depuis juin 2026 au renforcement du réseau et des collaborations de l'OIJD-CIV. Un parcours qui incarne une jeunesse diplomatique ouverte, collaborative et porteuse de changement.$$
WHERE slug = 'partenariat-cooperation';

UPDATE departement SET responsable_photo = '/images/bureau/projets-programmes.jpg', responsable_bio = $$Résiliente, engagée et visionnaire, Mlle Bally Djoman Andrea incarne une jeunesse qui fait de l'innovation un véritable levier de transformation sociale.

Étudiante en Master 1 Affaires internationales et Diplomatie (IUA), elle a un parcours professionnel riche en gestion opérationnelle et relation client, et un engagement associatif fort au sein d'AIESEC Abidjan Nord. Membre de l'OIJD-CIV depuis janvier 2026, elle en dirige le Département Projet et Innovation diplomatique depuis juillet 2026.

Son parcours illustre une conviction : les projets porteurs de sens naissent de la capacité à unir ambition, innovation et engagement.$$
WHERE slug = 'projets-programmes';

UPDATE departement SET responsable_photo = '/images/bureau/relations-exterieures.jpg', responsable_bio = $$Titulaire d'un Master en Diplomatie et Relations internationales, M. Guelassemon Ange Mondezir Pehi porte une vision engagée : faire de la jeunesse un véritable moteur de coopération et de transformation pour le continent africain.

Depuis son intégration en janvier 2026, il a gravi les échelons au sein de l'organisation, dont il porte aujourd'hui le développement des partenariats et le rayonnement international. Un parcours qui illustre une nouvelle génération de jeunes diplomates, engagés et ouverts sur le monde.$$
WHERE slug = 'relations-exterieures';

UPDATE departement SET responsable_photo = '/images/bureau/mobilisation-vie-associative.jpg', responsable_bio = $$Le leadership de demain se construit autour de valeurs essentielles : l'inclusion, la participation, l'écoute et la capacité à créer des espaces où chaque talent peut s'exprimer pleinement. À l'OIJD-CIV, cette vision est portée par Mlle Diomandé Eden Gloria Nantho, Troisième Vice-Présidente chargée du Bien-être, de l'Inclusion et de la Vie associative.

Passionnée par les sciences politiques, les relations internationales, la gouvernance et le développement institutionnel, elle est titulaire d'un Bachelor en Sciences politiques et Relations internationales obtenu avec la distinction Magna Cum Laude. Elle a développé une solide expertise autour des questions de gouvernance, de leadership, d'inclusion et des mécanismes institutionnels, avec la volonté constante de mettre la connaissance au service de l'action.$$
WHERE slug = 'mobilisation-vie-associative';
