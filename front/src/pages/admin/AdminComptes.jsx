import { useState } from 'react';
import { api } from '../../lib/api.js';
import useCharger, { messageErreur } from '../../hooks/useCharger.js';
import { Erreur, Chargement, champClasse, dateFr } from '../../components/Page.jsx';

const roles = [['MEMBRE', 'Membre'], ['RESPONSABLE', 'Responsable'], ['ADMIN', 'Administrateur']];

/** Comptes : rôle, activation, nouveau lien (/api/admin/utilisateurs). */
export default function AdminComptes({ token, surExpiration }) {
  const { donnees, chargement, erreur, recharger } = useCharger(() => api.admin.utilisateurs(token), [token]);
  const [etat, setEtat] = useState({});

  const gerer = (err) => {
    if (err.status === 401 || err.status === 403) surExpiration();
    setEtat({ erreur: messageErreur(err) });
  };

  const modifier = async (u, role, actif) => {
    try { await api.admin.modifierUtilisateur(token, u.id, role, actif); setEtat({}); recharger(); } catch (err) { gerer(err); }
  };

  const lien = async (u) => {
    try { setEtat({ lien: await api.admin.lienActivation(token, u.id) }); recharger(); } catch (err) { gerer(err); }
  };

  return (
    <div className="flex flex-col gap-4">
      <h2 className="font-display text-[20px] font-bold">Comptes</h2>
      <Erreur message={etat.erreur ?? messageErreur(erreur)} onReessayer={erreur ? recharger : undefined} />
      {etat.lien && (
        <div className="flex flex-wrap gap-2 rounded-[12px] border border-[#B9D9B0] bg-[#EEF7EA] p-4 text-[14px] text-feuille-texte">
          <p className="w-full font-semibold">Nouveau lien pour {etat.lien.email} :</p>
          <input readOnly value={etat.lien.lien} className={`${champClasse} flex-1 text-[12.5px]`} onFocus={(e) => e.target.select()} />
          <button type="button" onClick={() => navigator.clipboard?.writeText(etat.lien.lien)} className="rounded-[8px] bg-feuille-texte px-3 py-2 text-[13px] font-bold text-white">Copier</button>
        </div>
      )}
      {chargement && <Chargement />}
      {donnees && (
        <ul className="m-0 flex list-none flex-col divide-y divide-trait overflow-hidden rounded-[16px] bg-white p-0">
          {donnees.map((u) => (
            <li key={u.id} className="flex flex-wrap items-center gap-3 px-5 py-3.5 text-[14px]">
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{u.prenoms} {u.nom}</p>
                <p className="truncate text-[12.5px] text-mousse">{u.email} · créé le {dateFr(u.creeLe)}{u.activationEnAttente ? ' · activation en attente' : ''}</p>
              </div>
              <select aria-label={`Rôle de ${u.email}`} value={u.role} onChange={(e) => modifier(u, e.target.value, u.actif)} className={`${champClasse} w-auto py-1.5`}>
                {roles.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
              <label className="flex items-center gap-2 text-[13px] font-semibold">
                <input type="checkbox" checked={u.actif} onChange={(e) => modifier(u, u.role, e.target.checked)} className="size-4 accent-[#006E12]" /> Actif
              </label>
              {u.activationEnAttente && (
                <button type="button" onClick={() => lien(u)} className="rounded-[8px] px-3 py-1.5 text-[13px] font-bold text-feuille-texte hover:bg-papier">Nouveau lien</button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
