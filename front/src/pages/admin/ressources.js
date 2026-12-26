/**
 * Description des contenus gérables dans l'administration : champs du formulaire,
 * passage de la réponse de l'API au formulaire, et colonnes affichées dans la liste.
 */

// Image renvoyée par l'API (adresse complète) -> chemin à renvoyer à l'API
export const cheminMedia = (url) => {
  if (!url) return '';
  const i = url.indexOf('/api/medias/');
  return i >= 0 ? url.slice(i + 5) : url;
};

const themes = ['clair', 'papier', 'flamme', 'foret', 'feuille'];

export const ressources = {
  actualites: {
    titre: 'Actualités',
    libelle: (x) => x.titre,
    detail: (x) => `${x.categorie} · ${x.date ?? x.datePublication}${x.publiee === false ? ' · non publiée' : ''}`,
    champs: [
      { nom: 'titre', label: 'Titre', requis: true },
      { nom: 'categorie', label: 'Catégorie', requis: true, aide: 'Vie institutionnelle, Événement, Partenariat…' },
      { nom: 'datePublication', label: 'Date de publication', type: 'date', requis: true },
      { nom: 'dateLibelle', label: 'Date affichée', aide: 'Facultatif, par exemple « 9 et 10 septembre 2026 ».' },
      { nom: 'resume', label: 'Résumé', type: 'textarea', requis: true },
      { nom: 'contenu', label: 'Texte complet', type: 'textarea', lignes: 8, aide: 'Séparez les paragraphes par une ligne vide.' },
      { nom: 'image', label: 'Image', type: 'image', dossier: 'actualites' },
      { nom: 'theme', label: 'Couleur de la carte', type: 'select', options: themes.map((t) => [t, t]) },
      { nom: 'publiee', label: 'Publiée sur le site', type: 'checkbox' },
    ],
    vide: { titre: '', categorie: '', datePublication: '', dateLibelle: '', resume: '', contenu: '', image: '', theme: 'clair', publiee: true },
    versFormulaire: (x) => ({ titre: x.titre, categorie: x.categorie, datePublication: x.datePublication ?? '', dateLibelle: x.date ?? '',
      resume: x.resume ?? '', contenu: x.contenu ?? '', image: cheminMedia(x.image), theme: x.theme ?? 'clair', publiee: x.publiee ?? true }),
  },
  appels: {
    titre: 'Appels',
    libelle: (x) => x.titre,
    detail: (x) => `${x.type} · ${x.statut}${x.dateLimite ? ` · jusqu'au ${x.dateLimite}` : ''}`,
    champs: [
      { nom: 'titre', label: 'Titre', requis: true },
      { nom: 'type', label: 'Type', type: 'select', requis: true, options: [['PROJET', 'Appel à projets'], ['CANDIDATURE', 'Appel à candidatures'], ['OFFRE', 'Offre'], ['OPPORTUNITE', 'Opportunité']] },
      { nom: 'description', label: 'Description', type: 'textarea', lignes: 8, requis: true },
      { nom: 'dateLimite', label: 'Date limite', type: 'date' },
      { nom: 'statut', label: 'Statut', type: 'select', requis: true, options: [['OUVERT', 'Ouvert'], ['FERME', 'Clôturé']] },
      { nom: 'lien', label: 'Lien pour participer', aide: "Facultatif. Pour un appel à candidatures (recrutement), le formulaire du site est utilisé : laissez vide." },
    ],
    vide: { titre: '', type: 'CANDIDATURE', description: '', dateLimite: '', statut: 'OUVERT', lien: '' },
    versFormulaire: (x) => ({ titre: x.titre, type: x.type, description: x.description ?? '', dateLimite: x.dateLimite ?? '', statut: x.statut, lien: x.lien ?? '' }),
  },
  departements: {
    titre: 'Départements',
    libelle: (x) => x.nom,
    detail: (x) => x.responsable ?? 'Responsable à définir',
    champs: [
      { nom: 'nom', label: 'Nom', requis: true },
      { nom: 'slug', label: 'Slug (adresse)', requis: true, aide: 'Minuscules et tirets, par exemple ressources-humaines.' },
      { nom: 'description', label: 'Description', type: 'textarea' },
      { nom: 'responsable', label: 'Responsable' },
      { nom: 'responsableFonction', label: 'Fonction du responsable' },
      { nom: 'responsablePhoto', label: 'Photo du responsable', type: 'image', dossier: 'bureau' },
      { nom: 'responsableBio', label: 'Biographie du responsable', type: 'textarea', lignes: 6, aide: 'Texte validé par la personne. Paragraphes séparés par une ligne vide.' },
      { nom: 'responsableLinkedin', label: 'Profil LinkedIn du responsable', aide: 'https://www.linkedin.com/in/…' },
      { nom: 'missions', label: 'Missions', type: 'lignes', aide: 'Une mission par ligne.' },
      { nom: 'ordre', label: "Ordre d'affichage", type: 'number' },
    ],
    vide: { nom: '', slug: '', description: '', responsable: '', responsableFonction: '', responsablePhoto: '', responsableBio: '', responsableLinkedin: '', missions: [], ordre: 0 },
    versFormulaire: (x, i) => ({ nom: x.nom, slug: x.slug, description: x.texte ?? '', responsable: x.responsable ?? '',
      responsableFonction: x.responsableFonction ?? '', responsablePhoto: cheminMedia(x.responsablePhoto), responsableBio: x.responsableBio ?? '', responsableLinkedin: x.responsableLinkedin ?? '', missions: x.missions ?? [], ordre: i + 1 }),
  },
  partenaires: {
    titre: 'Partenaires',
    libelle: (x) => x.nom,
    detail: (x) => x.type ?? '',
    champs: [
      { nom: 'nom', label: 'Nom', requis: true },
      { nom: 'type', label: 'Type', aide: 'Institution publique, Organisation internationale…' },
      { nom: 'groupe', label: 'Groupe', type: 'select', options: [['institutions', 'Institutions'], ['societe-civile', 'Société civile']] },
      { nom: 'logo', label: 'Logo', type: 'image', dossier: 'partenaires' },
      { nom: 'siteWeb', label: 'Site web', aide: 'https://…' },
      { nom: 'ordre', label: "Ordre d'affichage", type: 'number' },
    ],
    vide: { nom: '', type: '', groupe: 'institutions', logo: '', siteWeb: '', ordre: 0 },
    versFormulaire: (x, i) => ({ nom: x.nom, type: x.type ?? '', groupe: x.groupe ?? 'institutions', logo: cheminMedia(x.logo), siteWeb: x.siteWeb ?? '', ordre: i + 1 }),
  },
  bureau: {
    titre: 'Bureau',
    libelle: (x) => x.nom,
    detail: (x) => x.titre,
    champs: [
      { nom: 'nom', label: 'Nom', requis: true },
      { nom: 'titre', label: 'Titre', requis: true, aide: 'Président, 2e Vice-Présidente, Directeur…' },
      { nom: 'attributions', label: 'Attributions' },
      { nom: 'categorie', label: 'Catégorie', type: 'select', requis: true, options: [['PRESIDENCE', 'Présidence'], ['VICE_PRESIDENCE', 'Vice-présidence'], ['DIRECTION', 'Direction']] },
      { nom: 'photo', label: 'Photo', type: 'image', dossier: 'bureau' },
      { nom: 'ordre', label: 'Ordre protocolaire', type: 'number' },
    ],
    vide: { nom: '', titre: '', attributions: '', categorie: 'DIRECTION', photo: '', ordre: 0 },
    versFormulaire: (x, i) => ({ nom: x.nom, titre: x.titre, attributions: x.attributions ?? '', categorie: x.categorie, photo: cheminMedia(x.photo), ordre: i + 1 }),
  },
  sections: {
    titre: 'Lieux du globe',
    libelle: (x) => x.nom,
    detail: (x) => `${x.section ? 'Section OIJD' : "Lieu d'action"} · ${x.lat}, ${x.lon}`,
    champs: [
      { nom: 'pays', label: 'Pays', requis: true },
      { nom: 'detail', label: 'Détail', aide: 'Ville, événement…' },
      { nom: 'latitude', label: 'Latitude', type: 'number', pas: 'any', requis: true },
      { nom: 'longitude', label: 'Longitude', type: 'number', pas: 'any', requis: true },
      { nom: 'estSection', label: "Section de l'OIJD (sinon lieu d'action)", type: 'checkbox' },
    ],
    vide: { pays: '', detail: '', latitude: 0, longitude: 0, estSection: true },
    versFormulaire: (x) => ({ pays: x.nom, detail: x.detail ?? '', latitude: x.lat, longitude: x.lon, estSection: x.section }),
  },
};
