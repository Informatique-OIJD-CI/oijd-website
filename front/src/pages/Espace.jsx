import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { api } from '../lib/api.js';
import { useSession } from '../lib/session.jsx';
import { messageErreur } from '../hooks/useCharger.js';
import { PageHeader, PageCorps, Champ, champClasse, Bouton, Erreur, Succes } from '../components/Page.jsx';

/** Espace membre : profil (PUT /api/membre/profil) et mot de passe (PUT /api/membre/mot-de-passe). */
export default function Espace() {
  const { session, deconnecter, majProfil } = useSession();
  const u = session?.utilisateur;
  const [profil, setProfil] = useState({ nom: u?.nom ?? '', prenoms: u?.prenoms ?? '', telephone: u?.telephone ?? '' });
  const [mdp, setMdp] = useState({ ancien: '', nouveau: '' });
  const [etat, setEtat] = useState({});

  if (!session) return <Navigate to="/connexion" replace state={{ depuis: '/espace' }} />;

  const traiter = async (cle, action, succes) => {
    setEtat({ [cle]: { charge: true } });
    try {
      await action();
      setEtat({ [cle]: { ok: succes } });
    } catch (err) {
      if (err.status === 401) deconnecter();
      setEtat({ [cle]: { erreur: messageErreur(err) } });
    }
  };

  return (
    <>
      <PageHeader surtitre="Espace membre" titre={`Bonjour ${u.prenoms ?? ''}`.trim()} intro={u.email}>
        <div className="mt-2 flex flex-wrap gap-3">
          {u.role === 'ADMIN' && <Link to="/admin" className="rounded-[10px] bg-white px-4 py-2.5 text-[13px] font-bold text-foret">Administration</Link>}
          <button type="button" onClick={deconnecter} className="rounded-[10px] border border-white/40 px-4 py-2.5 text-[13px] font-bold text-white">Se déconnecter</button>
        </div>
      </PageHeader>
      <PageCorps etroit>
        <form className="flex flex-col gap-5 rounded-[20px] bg-white p-6 sm:p-8"
          onSubmit={(e) => { e.preventDefault(); traiter('profil', async () => majProfil(await api.modifierProfil(session.token, profil)), 'Profil enregistré.'); }}>
          <h2 className="font-display text-[20px] font-bold">Mon profil</h2>
          <Erreur message={etat.profil?.erreur} />
          {etat.profil?.ok && <Succes>{etat.profil.ok}</Succes>}
          <div className="grid gap-5 sm:grid-cols-2">
            <Champ label="Nom" nom="p-nom" requis><input id="p-nom" required value={profil.nom} onChange={(e) => setProfil({ ...profil, nom: e.target.value })} className={champClasse} /></Champ>
            <Champ label="Prénoms" nom="p-prenoms" requis><input id="p-prenoms" required value={profil.prenoms} onChange={(e) => setProfil({ ...profil, prenoms: e.target.value })} className={champClasse} /></Champ>
            <Champ label="Téléphone" nom="p-tel"><input id="p-tel" type="tel" value={profil.telephone} onChange={(e) => setProfil({ ...profil, telephone: e.target.value })} className={champClasse} /></Champ>
          </div>
          <Bouton type="submit" charge={etat.profil?.charge} variante="sombre" className="self-start">Enregistrer</Bouton>
        </form>

        <form className="flex flex-col gap-5 rounded-[20px] bg-white p-6 sm:p-8"
          onSubmit={(e) => { e.preventDefault(); traiter('mdp', async () => { await api.changerMotDePasse(session.token, mdp.ancien, mdp.nouveau); setMdp({ ancien: '', nouveau: '' }); }, 'Mot de passe modifié.'); }}>
          <h2 className="font-display text-[20px] font-bold">Mot de passe</h2>
          <Erreur message={etat.mdp?.erreur} />
          {etat.mdp?.ok && <Succes>{etat.mdp.ok}</Succes>}
          <div className="grid gap-5 sm:grid-cols-2">
            <Champ label="Mot de passe actuel" nom="m-ancien" requis><input id="m-ancien" type="password" required autoComplete="current-password" value={mdp.ancien} onChange={(e) => setMdp({ ...mdp, ancien: e.target.value })} className={champClasse} /></Champ>
            <Champ label="Nouveau mot de passe" nom="m-nouveau" requis aide="8 caractères minimum."><input id="m-nouveau" type="password" required minLength={8} autoComplete="new-password" value={mdp.nouveau} onChange={(e) => setMdp({ ...mdp, nouveau: e.target.value })} className={champClasse} /></Champ>
          </div>
          <Bouton type="submit" charge={etat.mdp?.charge} variante="sombre" className="self-start">Changer le mot de passe</Bouton>
        </form>
      </PageCorps>
    </>
  );
}
