// Contenus du site OIJD. À remplacer par les données de l'API quand le backend sera prêt.

export const navLinks = [
  { id: 'accueil', label: 'Accueil', to: '/', hash: 'top' },
  { id: 'organisation', label: "L'organisation", to: '/', hash: 'organisation', menu: true },
  { id: 'actualites', label: 'Actualités & activités', to: '/', hash: 'actualites', menu: true },
  { id: 'appels', label: 'Appels & opportunités', to: '/appels' },
  { id: 'contact', label: 'Contact', to: '/', hash: 'contact' },
];

// Logos : copier les fichiers de l'ancien site dans public/images/partenaires/ avec ces noms.
// Menus déroulants de la barre de navigation
export const navMenus = {
  organisation: {
    items: [
      { icon: 'info', titre: 'À propos', texte: 'Histoire, vision, missions et valeurs', to: '/organisation' },
      { icon: 'reseau', titre: 'Gouvernance', texte: 'Présidents, vice-présidents et directeurs', to: '/organisation#bureau' },
      { icon: 'batiment', titre: 'Départements', texte: 'Les 14 départements et leurs responsables', to: '/organisation/departements' },
      { icon: 'globe', titre: "Zone d'action", texte: "Les pays où l'OIJD est présente", hash: 'zone' },
    ],
    vedette: { ton: 'feuille', icon: 'mains', titre: 'Devenir membre', texte: "Quatre étapes pour rejoindre la jeunesse diplomatique.", hash: 'adhesion' },
  },
  actualites: {
    items: [
      { icon: 'journal', titre: 'Actualités', texte: 'Communiqués et vie institutionnelle', to: '/actualites' },
      { icon: 'calendrier', titre: 'Suivre mon dossier', texte: 'Où en est ma candidature ?', to: '/suivi' },
      { icon: 'photo', titre: 'Galerie', texte: 'Retour en images sur nos activités', to: '/galerie' },
      { icon: 'question', titre: 'Questions fréquentes', texte: "Tout savoir sur l'adhésion et nos activités", hash: 'faq' },
    ],
    vedette: { ton: 'flamme', icon: 'megaphone', titre: 'Appels & opportunités', texte: 'Projets, candidatures et offres ouvertes aux jeunes.', to: '/appels' },
  },
};

export const partenaires = [
  { groupe: 'institutions', type: 'Institution publique', nom: "Ministère de la Promotion de la Jeunesse, de l'Emploi des jeunes et du Service civique", logo: '/images/partenaires/ministere-jeunesse.png' },
  { groupe: 'institutions', type: 'Organisation internationale', nom: 'PNUD', logo: '/images/partenaires/pnud.png' },
  { groupe: 'institutions', type: 'Organisation continentale', nom: 'Union panafricaine de la jeunesse', logo: '/images/partenaires/union-africaine-jeunesse.png' },
  { groupe: 'societe-civile', type: 'Société civile', nom: 'ONG-PAD, Paix Actions et Développement', logo: '/images/partenaires/ong-paix-developpement.png' },
];

export const missions = [
  { titre: 'Former la relève diplomatique', texte: 'Renforcer les capacités des jeunes en diplomatie, leadership et relations internationales.', fond: 'bg-flamme-profonde text-white', image: '/images/actualites/mun-abidjan.jpg', teinte: '224,92,0', alt: "Membres de l'OIJD réunis lors du Model United Nations d'Abidjan" },
  { titre: 'Promouvoir la paix et le dialogue', texte: 'Encourager la culture de la paix, la médiation et le vivre-ensemble.', fond: 'bg-foret text-white ring-1 ring-white/10', image: '/images/actualites/fabrique-diplomatie.jpg', teinte: '14,34,18', alt: "Délégation de l'OIJD à la Fabrique de la Diplomatie, à Paris" },
  { titre: 'Accompagner les initiatives jeunes', texte: 'Soutenir les projets, appels et programmes portés par la jeunesse engagée.', fond: 'bg-feuille-texte text-white', image: '/images/actualites/seance-travail-bureau.jpg', teinte: '0,110,18', alt: "Membres de l'OIJD lors d'une séance de travail" },
  { titre: 'Développer la coopération', texte: 'Tisser des partenariats avec les institutions, ONG et organisations internationales.', fond: 'bg-papier text-foret', image: '/images/actualites/partenariat-cdides.jpg', teinte: '243,246,239', alt: "Signature de la convention de partenariat entre l'OIJD et la CDIDES", haut: true },
];

export const chiffres = [
  { valeur: '320+', libelle: 'membres engagés', couleur: 'text-flamme' },
  { valeur: '14', libelle: 'départements', couleur: 'text-white' },
  { valeur: '5', libelle: 'appels publiés', couleur: 'text-pousse' },
  { valeur: '3', libelle: 'activités menées', couleur: 'text-white' },
];

// Pays où l'OIJD a une section (orange) ou a agi (blanc). Compléter la liste.
export const lieux = [
  { nom: "Côte d'Ivoire", detail: 'Section OIJD · Abidjan', lat: 5.35, lon: -4.0, section: true },
  { nom: 'France', detail: 'Fabrique de la Diplomatie · Paris, septembre 2026', lat: 48.86, lon: 2.35, section: false },
];

export const actualites = [
  { categorie: 'Vie associative', date: '25 décembre 2026', titre: "Joyeux Noël de la part de l'OIJD", resume: "En cette journée de célébration, l'OIJD adresse ses meilleurs vœux de Noël à ses membres, partenaires et à toute la jeunesse : une fête de paix, de partage, de solidarité et d'amour.", image: '/images/actualites/noel-2026.jpg', theme: 'flamme' },
  { categorie: 'Coopération', date: '9 décembre 2026', titre: "Audience à l'Ambassade du Royaume des Pays-Bas", resume: "Reçue par S.E. M. Jeroen Kelderhuis, Ambassadeur des Pays-Bas en Côte d'Ivoire, l'OIJD-CI a présenté ses missions et exploré des pistes d'accompagnement institutionnel et d'activités conjointes.", image: '/images/actualites/ambassade-pays-bas.jpg', theme: 'clair' },
  { categorie: 'Vie institutionnelle', date: '4 décembre 2026', titre: "Motherson Fredy ABOLOU, nouveau Président de l'OIJD-CI", resume: "L'OIJD Section Côte d'Ivoire annonce la nomination de Motherson Fredy ABOLOU à sa présidence. Il succède à M. Abdoul-Amid Gnelbin, que l'organisation remercie pour son engagement.", image: '/images/actualites/nouvelle-presidence.jpg', theme: 'foret' },
  { categorie: 'Événement', date: '30 novembre 2026', titre: "L'OIJD-CIV à la première Semaine de la ZLECAf", resume: "Une délégation conduite par le Président Fredy ABOLOU a pris part à l'ouverture officielle de la première Semaine de la ZLECAf, au Sofitel Abidjan Hôtel Ivoire, pour sensibiliser la jeunesse à l'intégration économique africaine.", image: '/images/galerie/semaine-zlecaf.webp', theme: 'feuille' },
  { categorie: 'Coopération', date: 'Novembre 2026', titre: "L'OIJD-CIV reçue à l'Ambassade de l'Inde", resume: "Reçue en audience par S.E. Shri Ramesh Babu LAKSHMANAN, Ambassadeur de l'Inde en Côte d'Ivoire, l'OIJD-CIV a échangé sur des axes de coopération, de formation et d'ouverture internationale pour la jeunesse.", image: '/images/actualites/ambassade-inde.jpg', theme: 'papier' },
  { categorie: 'Vie institutionnelle', date: '9 et 10 septembre 2026', titre: "L'OIJD à la Fabrique de la Diplomatie, Paris 2026", resume: "Deux jours d'échanges organisés par le ministère français de l'Europe et des Affaires étrangères, avec des présidents d'organisations de jeunesse, des diplomates et le corps diplomatique ivoirien.", image: '/images/actualites/fabrique-diplomatie.jpg', theme: 'clair' },
  { categorie: 'Vie institutionnelle', date: '1er août 2026', titre: 'Séance de travail du bureau exécutif et du conseil de régulation', resume: "Le bureau exécutif et le conseil de régulation de l'OIJD ont tenu une séance de travail de la plus haute importance.", image: '/images/actualites/seance-travail-bureau.jpg', theme: 'papier' },
  { categorie: 'Anniversaire', date: '24 août 2026', titre: "1 an d'engagement : joyeux anniversaire à l'OIJD CIV", resume: "Retour sur une année marquée par la mobilisation et les actions de la Section Côte d'Ivoire.", image: '/images/actualites/un-an-engagement.jpg', theme: 'flamme' },
  { categorie: 'Partenariat', date: '23 juillet 2026', titre: "Partenariat stratégique entre l'OIJD-CI et la CDIDES", resume: 'Une convention de partenariat stratégique pour renforcer le leadership des jeunes, promouvoir la diplomatie et développer des initiatives à fort impact.', image: '/images/actualites/partenariat-cdides.jpg', theme: 'foret' },
  { categorie: 'Événement', date: '22 août 2026', titre: "Model United Nations au Swiss UMEF Campus d'Abidjan", resume: 'Retour en images sur le MUN qui a réuni de jeunes diplomates en herbe à Abidjan.', image: '/images/actualites/mun-abidjan.jpg', theme: 'clair' },
  { categorie: 'Vie associative', date: '8 août 2026', titre: 'Picnic Color 2026', resume: 'Une journée de détente et de cohésion : chaque membre représente une couleur tirée au sort, à travers sa tenue et ses amuse-bouches.', image: '/images/actualites/picnic-color.jpg', theme: 'feuille' },
];

export const departements = [
  { slug: 'communication', nom: 'Communication', texte: "Valoriser les actions de l'OIJD, animer les réseaux et donner une voix forte à la jeunesse diplomatique.", responsable: "Jason Yao", responsableFonction: "Directeur du département Communication et Informatique", responsablePhoto: '/images/bureau/communication.jpg' },
  { slug: 'administration', nom: 'Administration', texte: 'Assurer le fonctionnement quotidien, la coordination interne et le suivi administratif des activités.', responsable: "Motherson Fredy Abolou", responsableFonction: "1er Vice-Président, chargé de l'Administration et de la Coordination générale", responsablePhoto: '/images/bureau/administration.jpg' },
  { slug: 'ressources-humaines', nom: 'Ressources humaines', texte: 'Accompagner les membres, organiser le recrutement et veiller à la montée en compétences de chacun.', responsable: "Ange Marie Christelle Kouassi Ahouamlan", responsableFonction: "Directrice des Ressources humaines", responsablePhoto: '/images/bureau/ressources-humaines.jpg' },
  { slug: 'finances', nom: 'Finances', texte: 'Garantir une gestion rigoureuse et transparente des ressources, du budget et du financement des projets.', responsable: "Sidick Koné", responsableFonction: "Directeur financier" },
  // Descriptions à compléter pour les départements suivants
  { slug: 'relations-exterieures', nom: 'Relations extérieures', texte: "Représenter l'OIJD auprès des acteurs internationaux et porter son expansion au-delà des frontières nationales.", responsable: "Ange Mondezir Pehi Guelassemon", responsableFonction: "Directeur des Relations internationales et de l'Expansion", responsablePhoto: '/images/bureau/relations-exterieures.jpg' },
  { slug: 'projets-programmes', nom: 'Projets et programmes', texte: "Concevoir, piloter et innover dans les projets et programmes portés par l'OIJD au service de la jeunesse diplomatique.", responsable: "Djoman Andrea Bally", responsableFonction: "Directrice du département Projet et Innovation diplomatique", responsablePhoto: '/images/bureau/projets-programmes.jpg' },
  { slug: 'formation', nom: 'Formation et renforcement des capacités', texte: null },
  { slug: 'juridique', nom: 'Juridique', texte: null },
  { slug: 'protocole', nom: 'Protocole', texte: "Veiller au bon déroulement protocolaire des événements de l'OIJD et représenter l'organisation avec rigueur lors des rencontres officielles.", responsable: "Bryan Womblegnon", responsableFonction: "Directeur général du Protocole", responsablePhoto: '/images/bureau/protocole.jpg' },
  { slug: 'suivi-evaluation', nom: 'Suivi-évaluation', texte: null },
  { slug: 'partenariat-cooperation', nom: 'Partenariat et coopération', texte: "Développer et entretenir des partenariats stratégiques avec les institutions, ONG et organisations partenaires de l'OIJD.", responsable: "Tyrcianne Samira Touré", responsableFonction: "Directrice des Partenariats", responsablePhoto: '/images/bureau/partenariat-cooperation.jpg' },
  { slug: 'logistique', nom: 'Logistique', texte: null },
  { slug: 'mobilisation-vie-associative', nom: 'Mobilisation et vie associative', texte: "Renforcer le bien-être, l'inclusion et la cohésion de la vie associative au sein de l'OIJD.", responsable: "Eden Gloria Nantho Diomandé", responsableFonction: "3e Vice-Présidente, chargée du Bien-être, de l'Inclusion et de la Vie associative", responsablePhoto: '/images/bureau/mobilisation-vie-associative.jpg' },
  { slug: 'relations-institutionnelles', nom: 'Relations institutionnelles', texte: null },
];

export const etapesAdhesion = [
  { titre: 'Postuler à un recrutement', texte: "L'OIJD recrute par campagnes. Pendant un recrutement ouvert, envoyez CV, lettre de motivation et pièce d'identité." },
  { titre: 'Étude du dossier', texte: 'Suivi en ligne grâce au numéro de dossier affiché après le dépôt.' },
  { titre: "Régler l'adhésion", texte: '15 000 FCFA en espèces, mobile money, virement ou chèque.' },
  { titre: 'Accéder à son espace', texte: "Après le paiement, un lien d'activation vous permet de choisir votre mot de passe." },
];

export const faq = [
  { q: "Qui peut rejoindre l'OIJD ?", r: "Tout jeune intéressé par la diplomatie, la coopération internationale et l'engagement citoyen. L'entrée se fait uniquement lors des recrutements : quand une campagne est ouverte, elle apparaît dans « Appels & opportunités » et vous postulez en ligne." },
  { q: 'Et si aucun recrutement n’est ouvert ?', r: "Il faut attendre la prochaine campagne. Suivez l'OIJD sur LinkedIn et consultez régulièrement « Appels & opportunités »." },
  { q: 'Faut-il créer un compte pour candidater ?', r: "Non. Vous remplissez le formulaire du recrutement et joignez vos pièces. Un numéro de dossier s'affiche alors : avec votre e-mail, il permet de suivre votre candidature." },
  { q: "Combien coûte l'adhésion ?", r: "Les frais d'adhésion sont de 15 000 FCFA, puis la cotisation est de 2 000 FCFA par mois. Vous pouvez régler plusieurs mois d'avance." },
  { q: 'Comment payer ?', r: "Auprès du Trésorier, en espèces, par mobile money (Wave, Orange Money, MTN MoMo, Moov Money), par virement ou par chèque. Chaque paiement donne lieu à un reçu." },
  { q: 'Quand mon espace membre est-il activé ?', r: "Dès que le paiement de l'adhésion est enregistré. Vous recevez alors un lien d'activation pour choisir votre mot de passe." },
  { q: 'Puis-je changer de département ?', r: "Adressez votre demande au bureau exécutif de l'OIJD : la décision lui revient." },
];

// Appels publiés sur LinkedIn : affichés quand l'API ne répond pas (les vrais identifiants viennent de l'API).
export const appelsSecours = [
  {
    "id": "recrutement-ressources-humaines",
    "titre": "Recrutement : Direction des Ressources humaines",
    "type": "CANDIDATURE",
    "description": "Tu es organisé(e), dynamique et passionné(e) par la gestion des ressources humaines ? L'OIJD Section Côte d'Ivoire renforce sa Direction des Ressources humaines.\n\n4 postes sont à pourvoir.\n\nPostule en ligne ou envoie ta candidature à oijdciv@gmail.com. Rejoins-nous et contribue à bâtir une jeunesse engagée !",
    "dateLimite": null,
    "statut": "OUVERT",
    "lien": "https://www.linkedin.com/feed/update/urn:li:activity:7539079666578518017",
    "creeLe": "2026-12-19T09:00:00Z"
  },
  {
    "id": "recrutement-finances",
    "titre": "Recrutement : Direction des Finances",
    "type": "CANDIDATURE",
    "description": "Tu as le sens de la gestion, de l'organisation et des chiffres ? La Direction des Finances ouvre ses portes à de nouveaux talents pour renforcer ses équipes dans trois domaines : la mobilisation des ressources ; la comptabilité et le contrôle financier ; la trésorerie et le budget.\n\nRejoins une équipe dynamique et contribue au développement de l'OIJD.\n\nPostule en ligne ou par e-mail à oijdciv@gmail.com.",
    "dateLimite": null,
    "statut": "OUVERT",
    "lien": "https://www.linkedin.com/feed/update/urn:li:activity:7536520049730162688",
    "creeLe": "2026-12-12T10:00:00Z"
  },
  {
    "id": "recrutement-cabinet-premier-vice-president",
    "titre": "Recrutement : conseiller et assistante du 1er Vice-président",
    "type": "CANDIDATURE",
    "description": "L'OIJD recherche deux personnes motivées pour accompagner le 1er Vice-président dans ses activités : un conseiller et une assistante.\n\nTu es organisé(e), rigoureux(se), discret(ète) et doté(e) d'un bon sens de l'écoute ? Ces fonctions demandent de la disponibilité, un bon esprit d'analyse, de la communication et la capacité d'assurer un suivi efficace des activités.\n\nPostule en ligne ou par e-mail à oijdciv@gmail.com.",
    "dateLimite": null,
    "statut": "OUVERT",
    "lien": "https://www.linkedin.com/feed/update/urn:li:activity:7536459767070859266",
    "creeLe": "2026-12-12T09:00:00Z"
  }
];
