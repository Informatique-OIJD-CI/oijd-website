import { useState } from 'react';
import { api } from '../../lib/api.js';
import useCharger, { messageErreur } from '../../hooks/useCharger.js';
import { Bouton, Erreur, Chargement, champClasse, dateFr } from '../../components/Page.jsx';

const statuts = [['RECUE', 'Reçue'], ['EN_ETUDE', "En cours d'étude"], ['ACCEPTEE', 'Acceptée'], ['REFUSEE', 'Non retenue'], ['PAYEE', 'Adhésion réglée']];
const libelle = Object.fromEntries(statuts);

/** Candidatures : liste, détail, pièces, changement de statut (/api/admin/candidatures). */
export default function AdminCandidatures({ token, surExpiration }) {
  const [filtre, setFiltre] = useState('');
  const [page, setPage] = useState(0);
  const { donnees, chargement, erreur, recharger } = useCharger(() => api.admin.candidatures(token, filtre, page), [filtre, page, token]);
  const [ouverte, setOuverte] = useState(null);
  const [choix, setChoix] = useState({ statut: '', commentaire: '' });
  const [etat, setEtat] = useState({});

  const gerer = (err) => {
    if (err.status === 401 || err.status === 403) surExpiration();
    setEtat({ erreur: messageErreur(err) });
  };

  const ouvrir = (c) => {
    setOuverte(ouverte === c.id ? null : c.id);
    setChoix({ statut: c.statut, commentaire: c.commentaire ?? '' });
    setEtat({});
  };

  const changer = async (c) => {
    setEtat({ charge: true });
    try {
      const rep = await api.admin.changerStatut(token, c.id, choix.statut, choix.commentaire);
      setEtat({ activation: rep.activation });
      recharger();
    } catch (err) {
      gerer(err);
    }
  };

  const piece = async (c, type) => {
    try {
      const blob = await api.admin.piece(token, c.id, type);
      const url = URL.createObjectURL(blob);
      window.open(url, '_blank', 'noopener');
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    } catch (err) {
      gerer(err);
    }
  };

  const liste = donnees?.content ?? [];
  const infos = donnees?.page;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-[20px] font-bold">Candidatures</h2>
        <label className="flex items-center gap-2 text-[13px] font-semibold">
          Statut
          <select value={filtre} onChange={(e) => { setFiltre(e.target.value); setPage(0); }} className={`${champClasse} w-auto py-2`}>
            <option value="">Tous</option>
            {statuts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
      </div>
      <Erreur message={etat.erreur ?? messageErreur(erreur)} onReessayer={erreur ? recharger : undefined} />
      {chargement && <Chargement />}
      {donnees && (
        <ul className="m-0 flex list-none flex-col divide-y divide-trait overflow-hidden rounded-[16px] bg-white p-0">
          {liste.map((c) => (
            <li key={c.id} className="px-5 py-4">
              <button type="button" onClick={() => ouvrir(c)} aria-expanded={ouverte === c.id} className="flex w-full flex-wrap items-center gap-x-4 gap-y-1 text-left">
                <span className="min-w-0 flex-1 font-semibold">{c.prenoms} {c.nom}</span>
                <span className="text-[12.5px] text-mousse">{c.recrutement ? `${c.recrutement} · ` : ''}{c.numero} · {dateFr(c.deposeeLe)}</span>
                <span className="rounded-full bg-papier px-2.5 py-1 text-[12px] font-bold text-foret">{libelle[c.statut]}</span>
              </button>
              {ouverte === c.id && (
                <div className="mt-4 flex flex-col gap-4 border-t border-trait pt-4 text-[14px]">
                  <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                    <div><dt className="text-[12px] text-mousse">E-mail</dt><dd>{c.email}</dd></div>
                    <div><dt className="text-[12px] text-mousse">Téléphone</dt><dd>{c.telephone}</dd></div>
                    <div><dt className="text-[12px] text-mousse">Ville</dt><dd>{c.ville || '—'}</dd></div>
                    <div><dt className="text-[12px] text-mousse">Département souhaité</dt><dd>{c.departement || 'Pas de préférence'}</dd></div>
                  </dl>
                  {c.motivation && <p className="whitespace-pre-line rounded-[10px] bg-papier p-3 text-ecorce">{c.motivation}</p>}
                  <div className="flex flex-wrap gap-2">
                    {[['cv', 'CV'], ['lettre', 'Lettre'], ['piece-identite', "Pièce d'identité"]].map(([t, l]) => (
                      <button key={t} type="button" onClick={() => piece(c, t)} className="rounded-[8px] border border-brume px-3 py-1.5 text-[13px] font-semibold hover:bg-papier">{l}</button>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-end gap-3">
                    <label className="flex flex-col gap-1 text-[13px] font-semibold">Nouveau statut
                      <select value={choix.statut} onChange={(e) => setChoix({ ...choix, statut: e.target.value })} className={`${champClasse} w-auto`}>
                        {statuts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                      </select>
                    </label>
                    <label className="flex min-w-[220px] flex-1 flex-col gap-1 text-[13px] font-semibold">Commentaire interne
                      <input value={choix.commentaire} onChange={(e) => setChoix({ ...choix, commentaire: e.target.value })} className={champClasse} />
                    </label>
                    <Bouton type="button" variante="sombre" charge={etat.charge} onClick={() => changer(c)}>Enregistrer</Bouton>
                  </div>
                  {etat.activation && (
                    <div className="flex flex-col gap-2 rounded-[12px] border border-[#B9D9B0] bg-[#EEF7EA] p-4 text-feuille-texte">
                      <p className="font-semibold">Compte membre créé. Transmettez ce lien à {etat.activation.email} (valable jusqu'au {dateFr(etat.activation.expireLe)}) :</p>
                      <div className="flex flex-wrap gap-2">
                        <input readOnly value={etat.activation.lien} className={`${champClasse} flex-1 text-[12.5px]`} onFocus={(e) => e.target.select()} />
                        <button type="button" onClick={() => navigator.clipboard?.writeText(etat.activation.lien)} className="rounded-[8px] bg-feuille-texte px-3 py-2 text-[13px] font-bold text-white">Copier</button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </li>
          ))}
          {liste.length === 0 && <li className="px-5 py-6 text-[14px] text-mousse">Aucune candidature.</li>}
        </ul>
      )}
      {infos && infos.totalPages > 1 && (
        <div className="flex items-center gap-3 text-[13px]">
          <button type="button" disabled={page === 0} onClick={() => setPage(page - 1)} className="font-bold disabled:opacity-40">Précédente</button>
          <span>Page {page + 1} sur {infos.totalPages}</span>
          <button type="button" disabled={page + 1 >= infos.totalPages} onClick={() => setPage(page + 1)} className="font-bold disabled:opacity-40">Suivante</button>
        </div>
      )}
    </div>
  );
}
