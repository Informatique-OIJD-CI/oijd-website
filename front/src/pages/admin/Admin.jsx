import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useSession } from '../../lib/session.jsx';
import { PageHeader, PageCorps } from '../../components/Page.jsx';
import AdminCandidatures from './AdminCandidatures.jsx';
import AdminComptes from './AdminComptes.jsx';
import AdminRessource from './AdminRessource.jsx';
import { ressources } from './ressources.js';

const onglets = [
  ['candidatures', 'Candidatures'],
  ['comptes', 'Comptes'],
  ...Object.entries(ressources).map(([cle, r]) => [cle, r.titre]),
];

/** Administration (rôle ADMIN) : candidatures, comptes et contenus du site. */
export default function Admin() {
  const { session, deconnecter } = useSession();
  const [onglet, setOnglet] = useState('candidatures');

  if (!session) return <Navigate to="/connexion" replace state={{ depuis: '/admin' }} />;
  if (session.utilisateur.role !== 'ADMIN') return <Navigate to="/espace" replace />;

  const props = { token: session.token, surExpiration: deconnecter };

  return (
    <>
      <PageHeader surtitre="Administration" titre="Gestion de la plateforme">
        <nav aria-label="Rubriques de l'administration" className="mt-2 flex flex-wrap gap-2">
          {onglets.map(([cle, l]) => (
            <button key={cle} type="button" aria-current={onglet === cle ? 'page' : undefined} onClick={() => setOnglet(cle)}
              className={`rounded-full px-4 py-2 text-[13px] font-bold ${onglet === cle ? 'bg-white text-foret' : 'border border-white/30 text-white hover:bg-white/10'}`}>{l}</button>
          ))}
        </nav>
      </PageHeader>
      <PageCorps>
        {onglet === 'candidatures' && <AdminCandidatures {...props} />}
        {onglet === 'comptes' && <AdminComptes {...props} />}
        {ressources[onglet] && <AdminRessource key={onglet} cle={onglet} {...props} />}
      </PageCorps>
    </>
  );
}
