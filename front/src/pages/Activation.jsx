import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../lib/api.js';
import { messageErreur } from '../hooks/useCharger.js';
import { PageHeader, PageCorps, Champ, champClasse, Bouton, Erreur, Succes } from '../components/Page.jsx';

/** Activation du compte membre : choix du mot de passe (POST /api/auth/activation). */
export default function Activation() {
  const [params] = useSearchParams();
  const jeton = params.get('jeton') ?? '';
  const [mdp, setMdp] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [erreur, setErreur] = useState(null);
  const [charge, setCharge] = useState(false);
  const [fait, setFait] = useState(false);

  const envoyer = async (e) => {
    e.preventDefault();
    setErreur(null);
    if (mdp.length < 8) return setErreur('Le mot de passe doit faire au moins 8 caractères.');
    if (mdp !== confirmation) return setErreur('Les deux mots de passe ne sont pas identiques.');
    setCharge(true);
    try {
      await api.activerCompte(jeton, mdp);
      setFait(true);
    } catch (err) {
      setErreur(messageErreur(err));
    } finally {
      setCharge(false);
    }
  };

  return (
    <>
      <PageHeader surtitre="Espace membre" titre="Activer mon compte" intro="Choisissez le mot de passe de votre espace membre." />
      <PageCorps etroit>
        {!jeton && <Erreur message="Lien incomplet : ouvrez le lien d'activation transmis par l'OIJD." />}
        {fait ? (
          <>
            <Succes>Votre compte est activé. Vous pouvez maintenant vous connecter.</Succes>
            <Link to="/connexion" className="self-start rounded-[10px] bg-flamme-texte px-5 py-3 text-[13px] font-bold text-white">Se connecter</Link>
          </>
        ) : jeton && (
          <form onSubmit={envoyer} className="flex flex-col gap-5 rounded-[20px] bg-white p-6 sm:p-8">
            <Erreur message={erreur} />
            <Champ label="Mot de passe" nom="mdp-a" requis aide="8 caractères minimum.">
              <input id="mdp-a" type="password" required minLength={8} autoComplete="new-password" value={mdp} onChange={(e) => setMdp(e.target.value)} className={champClasse} />
            </Champ>
            <Champ label="Confirmer le mot de passe" nom="mdp-c" requis>
              <input id="mdp-c" type="password" required autoComplete="new-password" value={confirmation} onChange={(e) => setConfirmation(e.target.value)} className={champClasse} />
            </Champ>
            <Bouton type="submit" charge={charge} className="self-start">Activer mon compte</Bouton>
          </form>
        )}
      </PageCorps>
    </>
  );
}
