import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useSession } from '../lib/session.jsx';
import { messageErreur } from '../hooks/useCharger.js';
import { PageHeader, PageCorps, Champ, champClasse, Bouton, Erreur } from '../components/Page.jsx';

/** Connexion à l'espace membre (POST /api/auth/login). */
export default function Connexion() {
  const { session, connecter } = useSession();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [erreur, setErreur] = useState(null);
  const [charge, setCharge] = useState(false);

  if (session) return <Navigate to={session.utilisateur.role === 'ADMIN' ? '/admin' : '/espace'} replace />;

  const envoyer = async (e) => {
    e.preventDefault();
    setErreur(null);
    setCharge(true);
    try {
      const rep = await api.connexion(email.trim(), motDePasse);
      connecter(rep);
      navigate(location.state?.depuis ?? (rep.utilisateur.role === 'ADMIN' ? '/admin' : '/espace'), { replace: true });
    } catch (err) {
      setErreur(messageErreur(err));
      setCharge(false);
    }
  };

  return (
    <>
      <PageHeader surtitre="Espace membre" titre="Se connecter" />
      <PageCorps etroit>
        <form onSubmit={envoyer} className="flex flex-col gap-5 rounded-[20px] bg-white p-6 sm:p-8">
          <Erreur message={erreur} />
          <Champ label="E-mail" nom="email-cx" requis>
            <input id="email-cx" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={champClasse} />
          </Champ>
          <Champ label="Mot de passe" nom="mdp-cx" requis>
            <input id="mdp-cx" type="password" required autoComplete="current-password" value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} className={champClasse} />
          </Champ>
          <Bouton type="submit" charge={charge} className="self-start">Se connecter</Bouton>
        </form>
        <p className="text-[14px] text-ecorce">Pas encore membre ? <Link to="/candidature" className="font-bold text-flamme-texte underline">Déposer une candidature</Link></p>
      </PageCorps>
    </>
  );
}
