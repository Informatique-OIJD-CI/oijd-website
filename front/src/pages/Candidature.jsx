import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api.js';
import useCharger from '../hooks/useCharger.js';
import { messageErreur } from '../hooks/useCharger.js';
import { PageHeader, PageCorps, Champ, champClasse, Bouton, Erreur } from '../components/Page.jsx';

const MAX = 5 * 1024 * 1024;
const FORMATS = ['application/pdf', 'image/jpeg', 'image/png'];
const vide = { nom: '', prenoms: '', email: '', telephone: '', ville: '', departementId: '', motivation: '' };
const pieces = [
  ['cv', 'CV'],
  ['lettre', 'Lettre de motivation'],
  ['pieceIdentite', "Pièce d'identité"],
];

/** Dépôt de candidature (POST /api/candidatures, multipart). */
export default function Candidature() {
  const { donnees: departements } = useCharger(() => api.departements());
  const [champs, setChamps] = useState(vide);
  const [fichiers, setFichiers] = useState({});
  const [erreurs, setErreurs] = useState({});
  const [erreur, setErreur] = useState(null);
  const [envoi, setEnvoi] = useState(false);
  const [depot, setDepot] = useState(null);

  const maj = (e) => setChamps({ ...champs, [e.target.name]: e.target.value });

  const choisirFichier = (cle, f) => {
    let msg = null;
    if (f && !FORMATS.includes(f.type)) msg = 'Format accepté : PDF, JPG ou PNG.';
    else if (f && f.size > MAX) msg = 'Le fichier dépasse 5 Mo.';
    setErreurs((x) => ({ ...x, [cle]: msg }));
    setFichiers((x) => ({ ...x, [cle]: msg ? null : f }));
  };

  const envoyer = async (e) => {
    e.preventDefault();
    setErreur(null);
    const manquants = {};
    pieces.forEach(([cle, label]) => { if (!fichiers[cle]) manquants[cle] = `${label} : fichier obligatoire.`; });
    if (Object.keys(manquants).length) { setErreurs((x) => ({ ...x, ...manquants })); return; }
    setEnvoi(true);
    try {
      setDepot(await api.deposerCandidature(champs, fichiers));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setErreurs(err.champs ?? {});
      setErreur(messageErreur(err));
    } finally {
      setEnvoi(false);
    }
  };

  if (depot) {
    return (
      <>
        <PageHeader surtitre="Candidature envoyée" titre="Votre dossier a bien été reçu" intro={depot.message} />
        <PageCorps etroit>
          <div className="flex flex-col gap-2 rounded-[18px] bg-white p-6">
            <p className="text-[13px] font-semibold text-ecorce">Votre numéro de dossier</p>
            <p className="font-display text-[34px] font-bold tracking-[-0.02em] text-flamme-texte">{depot.numero}</p>
            <p className="text-[14px] text-ecorce">Notez-le : avec votre e-mail, il vous permet de suivre votre candidature.</p>
          </div>
          <Link to={`/suivi?numero=${encodeURIComponent(depot.numero)}`} className="self-start rounded-[10px] bg-foret px-5 py-3 text-[13px] font-bold text-white">Suivre mon dossier</Link>
        </PageCorps>
      </>
    );
  }

  return (
    <>
      <PageHeader surtitre="Devenir membre" titre="Déposer ma candidature"
        intro="Remplissez le formulaire et joignez votre CV, votre lettre de motivation et votre pièce d'identité (PDF, JPG ou PNG, 5 Mo maximum chacun)." />
      <PageCorps etroit>
        <form onSubmit={envoyer} noValidate className="flex flex-col gap-6 rounded-[20px] bg-white p-6 sm:p-8">
          <Erreur message={erreur} />
          <div className="grid gap-5 sm:grid-cols-2">
            <Champ label="Nom" nom="nom" requis erreur={erreurs.nom}>
              <input id="nom" name="nom" required autoComplete="family-name" value={champs.nom} onChange={maj} className={champClasse} />
            </Champ>
            <Champ label="Prénoms" nom="prenoms" requis erreur={erreurs.prenoms}>
              <input id="prenoms" name="prenoms" required autoComplete="given-name" value={champs.prenoms} onChange={maj} className={champClasse} />
            </Champ>
            <Champ label="E-mail" nom="email" requis erreur={erreurs.email}>
              <input id="email" name="email" type="email" required autoComplete="email" value={champs.email} onChange={maj} className={champClasse} />
            </Champ>
            <Champ label="Téléphone" nom="telephone" requis erreur={erreurs.telephone} aide="Exemple : +225 07 00 00 00 00">
              <input id="telephone" name="telephone" type="tel" required autoComplete="tel" value={champs.telephone} onChange={maj} className={champClasse} />
            </Champ>
            <Champ label="Ville" nom="ville" erreur={erreurs.ville}>
              <input id="ville" name="ville" autoComplete="address-level2" value={champs.ville} onChange={maj} className={champClasse} />
            </Champ>
            <Champ label="Département souhaité" nom="departementId" erreur={erreurs.departementId}>
              <select id="departementId" name="departementId" value={champs.departementId} onChange={maj} className={champClasse}>
                <option value="">Pas de préférence</option>
                {departements?.map((d) => <option key={d.id} value={d.id}>{d.nom}</option>)}
              </select>
            </Champ>
          </div>
          <Champ label="Motivation" nom="motivation" erreur={erreurs.motivation} aide="Quelques lignes sur votre parcours et ce que vous souhaitez apporter (2000 caractères maximum).">
            <textarea id="motivation" name="motivation" rows={5} maxLength={2000} value={champs.motivation} onChange={maj} className={champClasse} />
          </Champ>
          <fieldset className="flex flex-col gap-4 border-t border-trait pt-6">
            <legend className="mb-2 font-display text-[17px] font-bold">Pièces jointes</legend>
            {pieces.map(([cle, label]) => (
              <Champ key={cle} label={label} nom={cle} requis erreur={erreurs[cle]}>
                <input id={cle} type="file" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                  onChange={(e) => choisirFichier(cle, e.target.files?.[0])}
                  className="text-[13px] text-ecorce file:mr-3 file:rounded-[8px] file:border-0 file:bg-papier file:px-3 file:py-2 file:font-semibold file:text-foret" />
              </Champ>
            ))}
          </fieldset>
          <Bouton type="submit" charge={envoi} className="self-start">Envoyer ma candidature</Bouton>
        </form>
      </PageCorps>
    </>
  );
}
